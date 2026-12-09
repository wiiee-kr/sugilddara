const tesseractUrl = 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';
const pdfBase = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';
const maxPdfPages = 6;
let tesseractReady;

function loadTesseract() {
  tesseractReady ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = tesseractUrl;
    script.onload = () => resolve(window.Tesseract);
    script.onerror = () => {
      tesseractReady = undefined;
      script.remove();
      reject(new Error('OCR library unavailable'));
    };
    document.head.append(script);
  });
  return tesseractReady;
}

export function findVoucherFlightNumber(text) {
  const normalized = text.normalize('NFKC').toUpperCase();
  const number = '(?=[A-Z0-9]{0,2}[A-Z])[A-Z0-9]{2,3}';
  const labeled = new RegExp(
    '(?:편명|항공편\\s*번호|便名|\\bFLIGHT(?:\\s+(?:NO\\.?|NUMBER))?)' +
    '\\s*[:#]?\\s*(' + number + '[ \\t-]*[0-9]{1,4}[A-Z]?)(?![A-Z0-9])', 'gu'
  );
  const compact = new RegExp('(?<![A-Z0-9])(' + number + '[0-9]{1,4}[A-Z]?)(?![A-Z0-9])', 'g');
  const candidates = matches => new Set(Array.from(matches, match => match[1].replace(/[ \t-]/g, '')));
  const matches = candidates(normalized.matchAll(labeled));
  if (!matches.size) {
    for (const line of normalized.split('\n')) {
      if (/예약번호|예약\s*번호|항공권\s*번호|BOOKING|REFERENCE|TICKET\s*(?:NO|NUMBER)|PNR/.test(line)) continue;
      for (const match of candidates(line.matchAll(compact))) matches.add(match);
    }
  }
  if (matches.size > 1) return { ambiguous: true };
  return { number: [...matches][0] };
}

async function imageCanvas(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 2800 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function readVoucherFlightNumber(file, isPdf, isCurrent) {
  let worker;
  let pdfTask;
  async function readImage(canvas) {
    if (!worker) {
      const tesseract = await loadTesseract();
      if (!isCurrent()) return '';
      worker = await tesseract.createWorker(['eng', 'kor'], 1);
    }
    if (!isCurrent()) return '';
    const { data } = await worker.recognize(canvas);
    return data.text;
  }

  try {
    if (!isPdf) return findVoucherFlightNumber(await readImage(await imageCanvas(file)));
    const pdfjs = await import(pdfBase + 'pdf.mjs');
    if (!isCurrent()) return {};
    pdfjs.GlobalWorkerOptions.workerSrc = pdfBase + 'pdf.worker.mjs';
    pdfTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
    const pdf = await pdfTask.promise;
    const pages = [];
    for (let index = 1; index <= Math.min(pdf.numPages, maxPdfPages); index++) {
      if (!isCurrent()) return {};
      const page = await pdf.getPage(index);
      const { items } = await page.getTextContent();
      const text = items.map(item => (item.str ?? '') + (item.hasEOL ? '\n' : ' ')).join('');
      pages.push({ page, text });
    }
    const text = pages.map(item => item.text).join('\n');
    const extracted = findVoucherFlightNumber(text);
    if (extracted.number || extracted.ambiguous) return extracted;
    const scans = [];
    for (const { page } of pages) {
      if (!isCurrent()) return {};
      const size = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: Math.min(2.5, 2400 / Math.max(size.width, size.height)) });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      scans.push(await readImage(canvas));
    }
    return findVoucherFlightNumber(scans.join('\n'));
  } finally {
    await Promise.all([worker?.terminate(), pdfTask?.destroy()]);
  }
}
