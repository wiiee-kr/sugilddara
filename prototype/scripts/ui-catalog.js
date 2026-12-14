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
  {
    id: 'travel-video-card',
    name: '수길코스 여행 영상 카드',
    context: '수길코스 · 여행지 탐색',
    pages: [{ name: '라오스 › 여행 선택', route: 'index.html#country/la' }],
    template: 'laos-video-card-preview',
    selector: '.laos-group-card',
    frameClass: 'journey-app laos-country',
    wrapperClass: 'laos-groups',
    rules: [
      '한 여행의 본편 영상이 여러 편이면 썸네일 아래에 겹친 카드 2장을 표시합니다. 앞쪽은 썸네일 너비의 70%, 뒤쪽은 42%로 점점 좁아집니다.',
      '영상이 한 편이면 겹친 카드를 표시하지 않습니다.',
      '영상 한 편은 썸네일 아래부터, 여러 편은 회색 겹침 카드의 맨 아래부터 여행 제목까지 12px을 띄웁니다.',
      '여행 순서 라벨은 위아래 패딩 3px, 최소 높이 40px로 표시합니다.',
      '‘자세히 보기’를 누르면 그 여행의 영상과 방문 지역을 볼 수 있습니다.',
    ],
    states: [{
      key: 'videos', label: '영상 구성', initial: 'multiple',
      options: [
        { value: 'multiple', label: '본편 여러 편' },
        { value: 'single', label: '영상 한 편' },
      ],
      apply(card, value) {
        const multiple = value === 'multiple';
        card.querySelector('.laos-group-cover').classList.toggle('is-multi-video', multiple);
        card.querySelector('.laos-group-cover__stack').hidden = !multiple;
        card.querySelector('.laos-group-meta').textContent = multiple
          ? '본편 7편 · 몰아보기 1편 · 영상 공개 2024년' : '영상 1편 · 영상 공개 2024년';
        card.querySelector('.laos-group-cover__count').textContent = multiple ? '영상 8편' : '영상 1편';
      },
    }],
  },
];

const get = id => document.getElementById(id);
const list = get('catalog-list');
const preview = get('catalog-preview');
const controls = get('catalog-states');
const feedback = get('catalog-feedback');
const manualCopy = get('catalog-copy');

function showList() {
  const query = get('catalog-search').value.trim().toLowerCase();
  const id = new URLSearchParams(location.hash.slice(1)).get('ui') || components[0].id;
  const links = components.filter(component =>
    [component.name, component.context, component.id, ...(component.rules || []),
      ...component.pages.flatMap(page => [page.name, page.route])]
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
  showList();
  const params = new URLSearchParams(location.hash.slice(1));
  const component = components.find(entry => entry.id === params.get('ui')) ?? components[0];
  const section = source.getElementById(component.template)?.content.querySelector(component.selector);
  if (!section) throw new Error('제품 템플릿에서 컴포넌트를 찾을 수 없어요.');

  const clone = document.importNode(section, true);
  const frame = document.createElement('div');
  frame.className = component.frameClass || 'journey-app guide-trip-detail';
  const wrapper = document.createElement('div');
  wrapper.className = component.wrapperClass || 'trip-preparation';
  wrapper.append(clone);
  frame.append(wrapper);

  function updateLink() {
    const current = new URLSearchParams({ ui: component.id });
    for (const select of controls.querySelectorAll('select')) current.set(select.name, select.value);
    if (clone.matches('details')) current.set('open', String(clone.open));
    history.replaceState(null, '', '#' + current);
    showList();
  }

  controls.replaceChildren(...component.states.map(({ key, label, initial, options, apply }) => {
    if (options) {
      const select = document.createElement('select');
      select.name = key;
      for (const option of options) select.add(new Option(option.label, option.value));
      const requested = params.get(key);
      select.value = options.some(option => option.value === requested) ? requested : initial;
      apply(clone, select.value);
      select.addEventListener('change', () => {
        apply(clone, select.value);
        updateLink();
      });
      const field = document.createElement('label');
      field.append(label, select);
      return field;
    }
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
  const rules = (component.rules || []).map(rule => {
    const item = document.createElement('li');
    item.textContent = rule;
    return item;
  });
  get('catalog-rules').replaceChildren(...rules);
  get('catalog-rules-section').hidden = !rules.length;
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
showList();
startCatalog().catch(showError);
