// Register names and reproducible states here. The product owns markup and styling.
const components = [
  {
    id: 'trip-basics',
    name: '기본준비섹션 디폴트',
    context: '해외여행 · 출국 전 미리보기',
    pages: [{ name: '가이드 › 내 여행 상세', route: 'index.html#guide/trip/{여행 ID}' }],
    template: 'trip-detail-page',
    selector: '.guide-trip-detail .trip-preparation .trip-basics',
    states: [
      { key: 'flight', label: '항공권', initial: '' },
      { key: 'stay', label: '숙소', initial: '' },
    ],
  },
];

const get = id => document.getElementById(id);
const list = get('catalog-list');
const preview = get('catalog-preview');
const controls = get('catalog-states');
const feedback = get('catalog-feedback');
const manualCopy = get('catalog-copy');
const managerOne = new URL('index.html', location.href);
const sharedCode = new URLSearchParams(location.search).get('shared');
if (sharedCode) managerOne.searchParams.set('shared', sharedCode);
managerOne.hash = 'guide';
get('catalog-manager-one').href = managerOne.href;
const managerTwo = new URL('manager-v2.html', location.href);
if (sharedCode) managerTwo.searchParams.set('shared', sharedCode);
get('catalog-manager-two').href = managerTwo.href;
if (sharedCode) {
  for (const link of get('catalog-map').querySelectorAll('a[href$=".html"], a[href*=".html#"]')) {
    const url = new URL(link.href);
    url.searchParams.set('shared', sharedCode);
    link.href = url.href;
  }
}

function showMap() {
  const visible = location.hash === '#map' || location.hash.startsWith('#map-');
  document.body.classList.toggle('catalog--map', visible);
  get('catalog-map').hidden = !visible;
  get('catalog-detail').hidden = visible;
  get('catalog-load').hidden = visible;
  const link = document.querySelector('.catalog-map-link');
  if (visible) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
  return visible;
}

function showList() {
  const query = get('catalog-search').value.trim().toLowerCase();
  const id = location.hash.startsWith('#map') ? null :
    new URLSearchParams(location.hash.slice(1)).get('ui') || components[0].id;
  const links = components.filter(component =>
    [component.name, component.context, component.id, ...component.pages.flatMap(page => [page.name, page.route])]
      .some(value => value.toLowerCase().includes(query))
  ).map(component => {
    const link = document.createElement('a');
    link.href = '#' + new URLSearchParams({ ui: component.id });
    link.textContent = component.name;
    if (component.id === id) link.setAttribute('aria-current', 'true');
    return link;
  });
  list.replaceChildren(...(links.length ? links : ['검색 결과가 없어요.']));
}

function mountPreview(source) {
  if (showMap()) { showList(); return; }
  showList();
  const params = new URLSearchParams(location.hash.slice(1));
  const component = components.find(entry => entry.id === params.get('ui')) ?? components[0];
  const section = source.getElementById(component.template)?.content.querySelector(component.selector);
  if (!section) throw new Error('제품 템플릿에서 컴포넌트를 찾을 수 없어요.');

  const clone = document.importNode(section, true);
  const frame = document.createElement('div');
  frame.className = 'journey-app guide-trip-detail';
  const preparation = document.createElement('div');
  preparation.className = 'trip-preparation';
  preparation.append(clone);
  frame.append(preparation);

  function updateLink() {
    const current = new URLSearchParams({ ui: component.id });
    for (const select of controls.querySelectorAll('select')) current.set(select.name, select.value);
    if (clone.matches('details')) current.set('open', String(clone.open));
    history.replaceState(null, '', '#' + current);
    showList();
  }

  controls.replaceChildren(...component.states.map(({ key, label, initial }) => {
    const radios = Array.from(clone.querySelectorAll('input[type="radio"]')).filter(radio => radio.name === key);
    if (!radios.length) throw new Error(label + ' 상태를 제품 템플릿에서 찾을 수 없어요.');
    const select = document.createElement('select');
    select.name = key;
    select.add(new Option('미응답', ''));
    for (const radio of radios) select.add(new Option((radio.closest('label')?.textContent.trim() || radio.value), radio.value));
    const requested = params.get(key);
    if (!Array.from(select.options).some(option => option.value === initial)) {
      throw new Error(label + ' 기본 상태를 제품 템플릿에서 찾을 수 없어요.');
    }
    select.value = Array.from(select.options).some(option => option.value === requested) ? requested : initial;

    function applyState() {
      for (const radio of radios) radio.checked = radio.value === select.value;
    }
    applyState();
    select.addEventListener('change', () => {
      applyState();
      updateLink();
    });
    for (const radio of radios) radio.addEventListener('change', () => {
      select.value = radio.value;
      updateLink();
    });
    const field = document.createElement('label');
    field.append(label, select);
    return field;
  }));

  if (clone.matches('details')) {
    if (params.has('open')) clone.open = params.get('open') !== 'false';
    clone.addEventListener('toggle', () => {
      if (clone.isConnected) updateLink();
    });
  }
  preview.replaceChildren(frame);
  get('catalog-title').textContent = component.name;
  get('catalog-context').textContent = component.context;
  get('catalog-pages').replaceChildren(...component.pages.map(({ name, route }) => {
    const item = document.createElement('li');
    const path = document.createElement('code');
    path.textContent = route;
    item.append(name, path);
    return item;
  }));
  get('reset-preview').onclick = () => {
    history.replaceState(null, '', '#' + new URLSearchParams({ ui: component.id }));
    mountPreview(source);
  };
  get('copy-name').onclick = () => copyText(component.name);
  get('copy-link').onclick = () => {
    updateLink();
    return copyText(location.href);
  };
  manualCopy.hidden = true;
  feedback.textContent = '';
  get('catalog-load').hidden = true;
  get('catalog-detail').hidden = false;
}

async function copyText(value) {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
    } else {
      // LAN preview uses HTTP, where the Clipboard API may be unavailable.
      manualCopy.hidden = false;
      manualCopy.value = value;
      manualCopy.select();
      if (!document.execCommand('copy')) throw new Error('Copy unavailable');
    }
    manualCopy.hidden = true;
    feedback.textContent = '복사했어요.';
  } catch {
    manualCopy.hidden = false;
    manualCopy.value = value;
    manualCopy.select();
    feedback.textContent = '선택된 텍스트를 복사해 주세요.';
  }
}

function showError(error) {
  if (showMap()) return;
  get('catalog-detail').hidden = true;
  get('catalog-load').hidden = false;
  get('catalog-load').textContent = '미리보기를 열 수 없어요. ' + error.message;
}

async function startCatalog() {
  // Parsing the source as an inert document keeps travel data and app scripts out of the preview.
  const response = await fetch('index.html', { cache: 'no-cache' });
  if (!response.ok) throw new Error('제품 페이지를 불러오지 못했어요.');
  const source = new DOMParser().parseFromString(await response.text(), 'text/html');
  const catalogStyle = document.querySelector('link[rel="stylesheet"]');
  for (const link of source.querySelectorAll('head link[rel="stylesheet"]')) {
    document.head.insertBefore(document.importNode(link, true), catalogStyle);
  }

  const render = () => {
    try {
      mountPreview(source);
    } catch (error) {
      showError(error);
    }
  };
  render();
  window.addEventListener('hashchange', render);
}

get('catalog-search').addEventListener('input', showList);
showMap();
showList();
startCatalog().catch(showError);
