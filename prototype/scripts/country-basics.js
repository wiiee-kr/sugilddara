const countryBasics = {
  jp: {
    source: ['네이버 여행에서 일본 정보 보기', 'https://travel.naver.com/overseas/JP294232/country/prepare/check'],
    items: [
      {
        label: '비자', icon: 'passport', value: '관광은 최대 90일 무비자',
        note: '대한민국 일반여권으로 단기 관광을 갈 때 적용돼요.'
      },
      {
        label: '환율', icon: 'currency-yen', template: 'country-yen-rate'
      },
      {
        label: '전압', icon: 'zap', value: '100V · A형 플러그',
        note: '동일본은 50Hz, 서일본은 60Hz예요.', template: 'country-japan-power'
      },
      {
        label: '날씨', icon: 'sun', value: '도쿄 12월 평균 최저 4.2℃ · 최고 12.8℃',
        note: '도쿄의 12월 평균 기온은 8.5℃예요. 아침저녁에는 따뜻한 겉옷을 챙기세요.',
        link: ['네이버 여행에서 도쿄 월별 날씨 보기', 'https://travel.naver.com/overseas/JPTYO298184/city/when']
      },
      {
        label: '언어', icon: 'translate-01', value: '일본어',
        note: '작은 가게에서 주문하거나 길을 물을 때는 번역 앱을 활용해 보세요.',
        link: ['파파고에서 일본어 번역하기', 'https://papago.naver.com/?sk=ko&tk=ja']
      },
      {
        label: '시차', icon: 'clock', value: '한국과 같은 시간',
        note: '서울이 오전 9시면 일본도 오전 9시예요.'
      },
      {
        label: '팁문화', icon: 'coins-hand', value: '보통 팁을 주지 않아요',
        note: '식당이나 택시에서는 청구된 금액만 내면 돼요.'
      },
      {
        label: '물가', icon: 'receipt', value: '택시비와 신선식품 가격이 높은 편이에요',
        note: '여행 예산을 잡을 때는 택시로 이동할 구간의 요금을 미리 확인해 보세요.'
      }
    ]
  }
};

function countryBasicsLink([label, href]) {
  const link = document.createElement('a');
  link.className = 'country-basics-external';
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  return link;
}

let lastYenQuote;
let pendingYenQuote;

async function fetchYenQuote() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch('https://api.frankfurter.dev/v2/rate/JPY/KRW?providers=ECB', {
      signal: controller.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error('환율 조회 실패');
    const quote = await response.json();
    if (quote.base !== 'JPY' || quote.quote !== 'KRW' || !Number.isFinite(quote.rate) || quote.rate <= 0 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(quote.date)) throw new Error('환율 응답 오류');
    return { rate: quote.rate, date: quote.date, checked: new Date() };
  } finally {
    clearTimeout(timeout);
  }
}

function setupYenQuote(card) {
  const value = card.querySelector('.rate-value');
  const status = card.querySelector('.rate-status');
  const button = card.querySelector('.rate-refresh');
  card.querySelector('dt').append(button);
  function show(quote) {
    const won = (quote.rate * 100).toLocaleString('ko-KR', { maximumFractionDigits: 2 });
    value.textContent = '100엔(JPY) ≈ ' + won + '원';
    status.textContent = quote.date.replaceAll('-', '.') + ' 기준';
  }
  async function refresh() {
    button.disabled = true;
    status.textContent = '최신 기준 환율을 확인하고 있어요.';
    try {
      pendingYenQuote ??= fetchYenQuote().finally(() => { pendingYenQuote = undefined; });
      lastYenQuote = await pendingYenQuote;
      show(lastYenQuote);
    } catch {
      status.textContent = lastYenQuote ? '갱신하지 못했어요. 마지막으로 받은 환율이에요.' :
        '환율을 불러오지 못했어요. 다시 눌러 주세요.';
    } finally {
      button.disabled = false;
    }
  }
  button.addEventListener('click', refresh);
  if (lastYenQuote) show(lastYenQuote);
  if (!lastYenQuote || Date.now() - lastYenQuote.checked.getTime() > 3600000) refresh();
}

function fillCountryBasics(sheet, country) {
  const guide = countryBasics[country.id];
  const items = guide?.items ?? [
    { label: '위치', icon: 'marker-pin-01', value: country.region },
    { label: '주요 여행지', icon: 'map-01', value: country.places }
  ];
  sheet.querySelector('h2').textContent = country.name + ' 기본 정보';
  const list = sheet.querySelector('.country-basics-list');
  list.replaceChildren();
  for (const item of items) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const badge = document.createElement('span');
    badge.className = 'country-basics-icon';
    badge.setAttribute('aria-hidden', 'true');
    const asset = new URL('assets/icons/untitled-ui/' + item.icon + '.svg', document.baseURI);
    badge.style.setProperty('--category-icon', 'url("' + asset.href + '")');
    term.append(badge, item.label);
    row.id = 'country-basics-' + item.icon;
    const definition = document.createElement('dd');
    if (item.value) {
      const value = document.createElement('strong');
      value.textContent = item.value;
      definition.append(value);
    }
    if (item.note) {
      const note = document.createElement('p');
      note.textContent = item.note;
      definition.append(note);
    }
    if (item.template) definition.append(document.getElementById(item.template).content.cloneNode(true));
    if (item.link) definition.append(countryBasicsLink(item.link));
    row.append(term, definition);
    if (item.template === 'country-yen-rate') setupYenQuote(row);
    list.append(row);
  }
  const source = guide?.source ?? [
    '네이버에서 ' + country.name + ' 여행 정보 보기',
    'https://search.naver.com/search.naver?query=' + encodeURIComponent(country.name + ' 여행 준비')
  ];
  sheet.querySelector('.country-basics-source').replaceChildren(countryBasicsLink(source));
  setupCountryChips(sheet, list);
}

function setupCountryChips(sheet, list) {
  const nav = sheet.querySelector('.country-basics-chips');
  const scrollArea = sheet.querySelector('.country-basics-scroll');
  const rows = Array.from(list.children);
  let active;
  let jumpPosition;
  function select(chip) {
    if (active === chip) return;
    active?.removeAttribute('aria-current');
    active = chip;
    chip.setAttribute('aria-current', 'location');
    const bounds = chip.getBoundingClientRect();
    const frame = nav.getBoundingClientRect();
    if (bounds.left < frame.left + 12) nav.scrollLeft += bounds.left - frame.left - 16;
    else if (bounds.right > frame.right - 12) nav.scrollLeft += bounds.right - frame.right + 16;
  }
  const chips = rows.map(row => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = row.querySelector('dt').textContent;
    chip.setAttribute('aria-controls', row.id);
    chip.onclick = () => {
      scrollArea.scrollTop += row.getBoundingClientRect().top - scrollArea.getBoundingClientRect().top - 12;
      jumpPosition = scrollArea.scrollTop;
      select(chip);
    };
    return chip;
  });
  nav.replaceChildren(...chips);
  select(chips[0]);
  scrollArea.onscroll = () => {
    if (Math.abs(scrollArea.scrollTop - jumpPosition) < 1) return;
    jumpPosition = undefined;
    const top = scrollArea.getBoundingClientRect().top + 16;
    const atEnd = scrollArea.scrollTop > 0 && scrollArea.scrollTop + scrollArea.clientHeight >= scrollArea.scrollHeight - 1;
    const index = atEnd ? rows.length - 1 : rows.findLastIndex(row => row.getBoundingClientRect().top <= top);
    select(chips[Math.max(0, index)]);
  };
}
