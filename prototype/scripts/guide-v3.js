/* Stitch 여행준비 3안의 오사카 예시를 수길따라 프로토타입으로 연결한다. */
(() => {
  const KEY = 'sugilddara.guide.v3';
  const order = ['passport', 'qr', 'connection', 'apps', 'packing', 'precomplete',
    'airport-money', 'airport-sim', 'transfer', 'city-money', 'food', 'maps', 'return', 'complete'];
  const pages = {
    passport: ['1단계 · 출국 전 준비', '여권과 항공권을 먼저 챙겨요', '여권 만료일을 확인하고 항공권 사진을 보관해 두세요.'],
    qr: ['1단계 · 출국 전 준비', '입국신고서 QR을 저장해요', '공식 사이트에서 작성한 뒤 마지막 QR 화면을 보관해 두세요.'],
    connection: ['1단계 · 출국 전 준비', '일본에서 쓸 인터넷을 골라요', '쓰던 번호를 그대로 쓰는 로밍이 가장 간단해요.'],
    apps: ['1단계 · 출국 전 준비', '길찾기와 번역 앱을 준비해요', '한국에서 미리 설치하고 로그인해 두세요.'],
    packing: ['1단계 · 출국 전 준비', '일본 여행 가방을 챙겨요', '챙긴 물건을 하나씩 눌러 확인하세요.'],
    precomplete: ['1단계 · 출국 전 준비', '출국 전 준비를 마쳤어요', '공항에서 필요한 사진과 QR을 바로 꺼내 볼 수 있어요.'],
    'airport-money': ['2단계 · 공항 도착 후', '공항에서 필요한 현금을 준비해요', '환전이 필요하다면 공항 환전소 위치를 확인하세요.'],
    'airport-sim': ['2단계 · 공항 도착 후', '인터넷이 안 되면 유심을 구입해요', '이미 로밍이나 eSIM을 쓰고 있다면 건너뛰세요.'],
    transfer: ['2단계 · 공항 도착 후', '오사카 시내로 이동해요', '목적지와 짐의 양에 맞는 방법을 골라 보세요.'],
    'city-money': ['2단계 · 공항 도착 후', '시내에서 환전 장소를 찾아요', '가까운 장소를 지도에서 확인한 뒤 이동하세요.'],
    food: ['3단계 · 여행 중', '오사카 음식을 골라 보세요', '음식을 누르면 주변 식당 검색을 구글 지도에서 열어요.'],
    maps: ['3단계 · 여행 중', '지도 길찾기와 회화를 확인해요', '길을 찾거나 말이 통하지 않을 때 이 화면을 꺼내 보세요.'],
    return: ['4단계 · 귀국 준비', '돌아올 때 짐을 다시 확인해요', '공항에 가기 전에 부치는 짐과 들고 타는 짐을 구분하세요.'],
    complete: ['4단계 · 귀국 준비', '오사카 여행 안내를 마쳤어요', '언제든 필요한 단계를 다시 열어 확인할 수 있어요.']
  };
  const groups = [
    { stage: 'pre', title: '출국 전 준비', count: '6개 화면', summary: '여권·항공권·입국 QR, 인터넷, 교통 앱, 준비물을 순서대로 확인해요.', first: 'passport', cta: '1단계 출국 전 준비 시작하기' },
    { stage: 'arrival', title: '공항 도착 후', count: '4개 화면', summary: '공항 환전, 유심 구입, 시내 이동, 시내 환전소를 안내해요.', first: 'airport-money', cta: '2단계 공항 도착 안내 보기' },
    { stage: 'during', title: '오사카 맛집 · 지도 길찾기', count: '2개 화면', summary: '음식 찾기, 지도 길찾기와 식당에서 보여줄 일본어를 확인해요.', first: 'food', cta: '3단계 오사카 여행 안내 보기' },
    { stage: 'return', title: '면세 · 귀국 짐 싸기', count: '2개 화면', summary: '수하물과 면세 물품을 확인하고 여행을 마무리해요.', first: 'return', cta: '4단계 귀국 준비 보기' }
  ];
  const main = document.querySelector('#gv3-main');
  const back = document.querySelector('.gv3-back');
  const dialog = document.createElement('dialog');
  dialog.className = 'gv3-modal';
  dialog.setAttribute('aria-label', '보관한 사진 크게 보기');
  document.body.append(dialog);
  const defaults = { depart: '', arrival: '', step1Done: false, showAll: false, preview: '', completed: [], passportChecked: false, packing: {}, connection: 'roaming', phone: '', transfer: 'rail' };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; }
  catch { state = { ...defaults }; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { status('이 기기에 준비 상태를 저장하지 못했어요. 저장 공간을 확인해 주세요.'); } };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const go = id => { location.hash = '#v3/' + id; };
  const card = (title, body, extra = '') => `<section class="gv3-card ${extra}"><h2>${title}</h2>${body}</section>`;
  const link = (url, label, note = '외부 사이트가 새 탭에서 열려요.') => `<p>${note}</p><a class="gv3-link" href="${url}" target="_blank" rel="noopener noreferrer">${label} · 새 탭 열기 ↗</a>`;
  const status = message => { const el = main.querySelector('.gv3-status'); if (el) el.textContent = message; };
  const photoCard = (kind, title) => card(title, `<div data-photo="${kind}"><p>사진은 이 기기에만 보관됩니다. 다른 기기와 자동으로 공유되지 않아요.</p><div class="gv3-photo-area"></div><label class="gv3-upload">${title} 사진 고르기<input type="file" accept="image/*" data-file="${kind}"></label></div>`);
  const checklist = (items, prop) => items.map(([title, help], i) => `<label class="gv3-check"><input type="checkbox" data-check="${prop}" data-index="${i}" ${state[prop]?.[i] ? 'checked' : ''}><span>${title}<small>${help}</small></span></label>`).join('');

  function stageNow() {
    if (!state.depart || !state.arrival) return 'setup';
    const depart = new Date(state.depart).getTime();
    const arrival = new Date(state.arrival).getTime();
    if (!Number.isFinite(depart) || !Number.isFinite(arrival) || arrival <= depart) return 'invalid';
    const now = Date.now();
    if (now >= arrival - 24 * 60 * 60 * 1000) return 'return';
    if (now < depart && !state.step1Done) return 'pre';
    return 'during';
  }
  const visibleStages = stage => stage === 'pre' ? ['pre'] : stage === 'during' ? ['arrival', 'during'] : stage === 'return' ? ['return'] : [];
  const stageMessage = stage => ({
    setup: ['여행 일정을 먼저 입력해 주세요', '출발과 귀국 일시를 넣으면 지금 필요한 단계가 나타나요.'],
    invalid: ['귀국 일시를 다시 확인해 주세요', '귀국 일시는 출발 일시보다 뒤여야 해요.'],
    pre: ['출발 전이에요 · 1단계부터 보세요', '여권·항공권·입국 QR·통신·준비물을 차근차근 확인하세요.'],
    during: ['공항과 여행 중 안내를 확인하세요', '공항 도착 후 할 일과 오사카에서 필요한 지도를 볼 수 있어요.'],
    return: ['귀국을 준비할 시간이에요', '귀국 24시간 전부터 짐과 면세 물품을 확인하세요.']
  })[stage];

  function renderHome() {
    const actual = stageNow();
    const shown = state.preview || actual;
    const visible = visibleStages(shown);
    const [message, explanation] = stageMessage(shown);
    const cards = groups.map((group, i) => `<section class="gv3-card gv3-stage-card" data-stage="${group.stage}" ${!state.showAll && !visible.includes(group.stage) ? 'hidden' : ''}>
      <span class="gv3-stage-label">${i + 1}단계 · ${group.count}</span><h2>${group.title}</h2><p>${group.summary}</p>
      <a class="gv3-primary" href="#v3/${group.first}">${group.cta} →</a></section>`).join('');
    main.innerHTML = `<header class="gv3-head"><p class="gv3-eyebrow">오사카 맞춤 가이드 · 3안</p><h1>지금 필요한 여행준비부터 보세요</h1><p>여행 일정에 따라 필요한 단계를 먼저 보여드려요.</p></header>
      ${card('내 여행 일정 입력', `<p>일본 오사카 여행 예시예요. 실제 여행 날짜를 넣어 보세요.</p>
        <label class="gv3-field">출발 일시<input id="gv3-depart" type="datetime-local" value="${esc(state.depart)}"></label>
        <label class="gv3-field">귀국 일시<input id="gv3-arrival" type="datetime-local" value="${esc(state.arrival)}"></label>
        <label class="gv3-check"><input id="gv3-step1" type="checkbox" ${state.step1Done ? 'checked' : ''}><span>출국 전 준비를 완료했어요<small>완료하면 출발 전에도 공항·현지 단계를 먼저 볼 수 있어요.</small></span></label>
        <p class="gv3-status" role="status"></p>`)}
      ${card('시점별 화면 미리보기', `<p>미리보기는 저장한 여행 일시를 바꾸지 않아요.</p><div class="gv3-chips" role="group" aria-label="시점별 화면 미리보기">
        <button class="gv3-chip" data-preview="pre" aria-pressed="${shown === 'pre'}">출발 전</button>
        <button class="gv3-chip" data-preview="during" aria-pressed="${shown === 'during'}">여행 중</button>
        <button class="gv3-chip" data-preview="return" aria-pressed="${shown === 'return'}">귀국 24시간 전</button>
        <button class="gv3-chip" data-preview="" aria-pressed="${!state.preview}">실제 일정 보기</button></div>`)}
      <div class="gv3-card gv3-card--tint" role="status"><h2>${message}</h2><p>${explanation}</p>${state.preview ? '<p>현재 미리보기 중이에요.</p>' : ''}</div>
      <div class="gv3-stage-grid" aria-label="여행준비 단계">${cards}</div>
      <div class="gv3-actions"><button class="gv3-secondary" id="gv3-show-all" aria-expanded="${state.showAll}">${state.showAll ? '다른 단계 접기' : '다른 단계도 모두 보기'}</button></div>`;
  }

  function passportBody() {
    return photoCard('ticket', '항공권 사진 보관') +
      card('여권 만료일 확인하기', `<p>여권 사진이 있는 면의 ‘기간만료일’을 확인하세요. 필요한 유효기간은 여행 조건에 따라 달라질 수 있으니 항공사와 일본 공식 안내도 함께 확인하세요.</p>
      <label class="gv3-check"><input type="checkbox" data-passport ${state.passportChecked ? 'checked' : ''}><span>여권 만료일을 확인했어요</span></label>`);
  }
  function qrBody() {
    return card('온라인 입국신고', `<p>Visit Japan Web 공식 사이트에서 필요한 항목을 작성하고, 발급된 QR을 저장하세요. 입국 조건과 작성 가능 시기는 공식 사이트에서 확인해 주세요.</p>${link('https://vjw-lp.digital.go.jp/ko/', 'Visit Japan Web 공식 사이트')}`) + photoCard('qr', '입국 QR 사진 보관');
  }
  function connectionBody() {
    const choices = [
      ['roaming', '통신사 로밍', '기존 번호를 그대로 사용하기 쉬워요. 이용 요금은 통신사에서 확인하세요.'],
      ['esim', 'eSIM', '칩을 교체하지 않고 개통해요. 휴대폰 지원 여부를 먼저 확인하세요.'],
      ['sim', '현지 유심', '칩을 교체해야 해요. 뺀 한국 유심을 잘 보관하세요.']
    ];
    const options = choices.map(([id, title, help]) => `<button class="gv3-option" data-connection="${id}" aria-pressed="${state.connection === id}"><strong>${title}</strong><br>${help}</button>`).join('');
    let detail = '';
    if (state.connection === 'roaming') detail = card('로밍 신청', link('https://www.tworld.co.kr/web/product/roaming/main', '통신사 로밍 요금제 보기', '요금이 발생할 수 있어요. 신청이 확정되는 시점은 통신사에서 확인하세요.'));
    if (state.connection === 'esim') detail = card('eSIM 지원 확인', `<p>휴대폰 전화 화면에서 *#06#을 입력해 EID가 표시되는지 확인할 수 있어요. 지원 여부는 제조사 안내를 다시 확인하세요.</p>
      <div class="gv3-chips"><button class="gv3-chip" data-phone="galaxy" aria-pressed="${state.phone === 'galaxy'}">삼성 갤럭시</button><button class="gv3-chip" data-phone="iphone" aria-pressed="${state.phone === 'iphone'}">애플 아이폰</button></div>
      ${state.phone ? `<p>${state.phone === 'galaxy' ? '갤럭시' : '아이폰'} 모델명과 eSIM 지원 여부를 제조사에서 확인해 주세요.</p>` : ''}
      ${link('https://www.dosirakesim.com/', 'eSIM 상품 보기', '구매 사이트가 새 탭에서 열려요. 상품을 선택하고 결제하기 전 요금을 확인하세요.')}`);
    if (state.connection === 'sim') detail = card('현지 유심 사용하기', '<p>유심을 교체할 때는 기존 칩을 작은 지퍼백에 넣어 보관하세요. 공항에서 구입할 수도 있어요.</p>');
    return card('나에게 맞는 인터넷 방법', `<div class="gv3-options">${options}</div>`) + detail;
  }
  function appsBody() {
    return card('구글 지도', `<p>대중교통 경로와 출구 번호를 확인할 수 있어요.</p>${link('https://maps.google.com/?q=Osaka', '구글 지도에서 오사카 보기')}`) +
      card('택시 앱', `<p>앱에서 목적지와 예상 요금을 확인한 뒤 호출하세요.</p>${link('https://www.uber.com/jp/ko/', '우버 택시 안내 보기')}${link('https://go.goinc.jp/', 'GO 택시 사이트 보기')}`) +
      card('파파고 번역', `<p>메뉴판이나 안내문을 이해할 때 사용해 보세요.</p>${link('https://papago.naver.com/', '파파고 번역 열기')}`);
  }
  function packingBody() {
    const items = [
      ['일본용 플러그 어댑터', '사용할 충전기의 전압 표시도 확인하세요.'],
      ['평소 먹는 약과 상비약', '필요한 약은 원래 포장과 함께 챙기세요.'],
      ['동전 지갑과 소액 현금', '작은 가게나 자판기에서 쓸 수 있어요.'],
      ['보조배터리', '항공사 기내 반입 규정을 확인하고 손가방에 넣으세요.'],
      ['편한 신발과 가벼운 겉옷', '많이 걷는 날을 대비하세요.']
    ];
    const done = Object.values(state.packing || {}).filter(Boolean).length;
    return card(`${done} / ${items.length}개 챙겼어요`, checklist(items, 'packing'));
  }
  function precompleteBody() {
    return card('출국 전에 확인한 내용', `<ul><li>여권과 항공권 사진</li><li>입국신고서 QR</li><li>일본에서 쓸 인터넷</li><li>지도·번역 앱과 준비물</li></ul>`, 'gv3-card--success') +
      card('공항에 도착하면', '<p>환전이 필요한지 확인하고, 인터넷 연결과 시내 이동 방법을 살펴보세요.</p>');
  }
  function airportMoneyBody() {
    return card('간사이 공항 환전소', `<p>입국장에 나온 뒤 환전소 표지판을 따라가세요. 실제 환율과 수수료를 확인한 뒤 환전하세요.</p>${link('https://maps.google.com/?q=Kansai+International+Airport+Currency+Exchange', '공항 환전소 지도 보기')}`) +
      card('창구에서 보여줄 말', `<p class="gv3-japanese" lang="ja">韓国ウォンを日本円に両替してください。</p><p>한국 원화를 일본 엔화로 환전해 주세요.</p>`);
  }
  function airportSimBody() {
    return card('유심 판매 위치', `<p>도착 출구의 SIM 또는 Wi-Fi 안내를 찾으세요. 판매 장소와 영업시간은 방문 전 확인해 주세요.</p>${link('https://maps.google.com/?q=Kansai+International+Airport+SIM+Card', '공항 유심 판매 장소 지도 보기')}`) +
      card('한국 유심 보관', '<p>빼낸 유심은 여권 케이스나 작은 지퍼백에 바로 넣어 두세요.</p>', 'gv3-card--tint');
  }
  function transferBody() {
    const options = [
      ['rail', '라피트 열차', '난바 방면 · 전철역으로 이동해야 해요.', 'https://www.howto-osaka.com/kr/access-kansai/rapit/', '라피트 공식 시간표·예매 보기'],
      ['bus', '공항 리무진 버스', '짐칸에 큰 짐을 싣기 쉬워요. 목적지 정류장을 확인하세요.', 'https://www.kate.co.jp/kr/', '공항버스 공식 노선·시간표 보기'],
      ['taxi', '택시', '짐이 많을 때 편하지만 요금이 높을 수 있어요.', 'https://www.uber.com/jp/ko/', '우버 택시 안내 보기']
    ];
    const selected = options.find(item => item[0] === state.transfer) || options[0];
    return card('이동 방법 선택', `<div class="gv3-chips" role="group" aria-label="공항에서 시내로 이동하는 방법">${options.map(([id, title]) => `<button class="gv3-chip" data-transfer="${id}" aria-pressed="${state.transfer === id}">${title}</button>`).join('')}</div>`) +
      card(selected[1], `<p>${selected[2]}</p><p>소요시간과 요금은 날짜·목적지에 따라 달라져요. 공식 페이지에서 확인한 뒤 예약하세요.</p>${link(selected[3], selected[4], '공식 안내 또는 호출 서비스가 새 탭에서 열려요. 결제 전에 요금을 확인하세요.')}`);
  }
  function cityMoneyBody() {
    return card('난바 주변 환전소', `<p>가까운 곳을 지도에서 찾고 영업시간·환율·수수료를 확인하세요.</p>${link('https://maps.google.com/?q=Namba+Station+Currency+Exchange+Osaka', '난바 주변 환전소 지도 보기')}`) +
      card('현금 인출', `<p>해외 사용이 가능한 카드가 있다면 ATM 위치를 확인하세요. 카드 종류에 따라 수수료가 다를 수 있어요.</p>${link('https://maps.google.com/?q=7-Eleven+ATM+Osaka', '주변 ATM 지도 보기')}`);
  }
  function foodBody() {
    return [
      ['우동 · 소바', '따뜻한 국물 음식이에요. 식당마다 간이 다르니 메뉴 사진을 확인하세요.', 'https://maps.google.com/?q=Osaka+Udon+Soba'],
      ['오코노미야키', '양배추와 여러 재료를 철판에 구워 먹는 오사카 음식이에요.', 'https://maps.google.com/?q=Osaka+Okonomiyaki'],
      ['초밥', '일부 매장은 사진 메뉴나 다국어 주문 화면을 제공해요.', 'https://maps.google.com/?q=Osaka+Sushi']
    ].map(([title, desc, url]) => card(title, `<p>${desc}</p>${link(url, `구글 지도에서 ${title} 식당 찾기`)}`)).join('');
  }
  function mapsBody() {
    return card('구글 지도로 길찾기', `<p>목적지를 검색하고 ‘경로’를 누른 뒤 대중교통을 선택하세요. 출구 번호와 환승 위치를 확인하세요.</p>${link('https://maps.google.com/?q=Osaka', '구글 지도 열기')}`) +
      card('식당에서 보여줄 말', `<p>한국어 메뉴가 있나요?</p><p class="gv3-japanese" lang="ja">韓国語のメニューはありますか？</p><p>계산해 주세요.</p><p class="gv3-japanese" lang="ja">お会計をお願いします。</p>`);
  }
  function returnBody() {
    return card('부치는 짐과 들고 타는 짐', `<ul><li>액체·젤·크림은 항공사 규정을 확인해 용량에 맞게 나눠 담으세요.</li><li>보조배터리와 전자담배는 항공사 기내 반입 규정을 확인하세요.</li><li>면세 물품의 포장과 반출 조건은 구매 시 받은 안내를 확인하세요.</li><li>현지 유심을 사용했다면 한국 유심을 다시 끼울 준비를 하세요.</li></ul>`) +
      card('출발 전 다시 확인', '<p>항공편의 수하물 규정은 항공사마다 다를 수 있어요. 예매확인서 또는 항공사 공식 안내를 확인하세요.</p>', 'gv3-card--tint');
  }
  function completeBody() {
    return card('전체 여정 한눈에 보기', `<ol><li>출국 전 준비 · 여권, 항공권, QR, 인터넷, 준비물</li><li>공항 도착 후 · 환전, 유심, 시내 이동</li><li>오사카 여행 중 · 음식, 지도, 회화</li><li>귀국 준비 · 짐과 면세 물품</li></ol>`, 'gv3-card--success') +
      `<div class="gv3-actions"><a class="gv3-primary" href="#v3/home">여행준비 처음 화면으로 돌아가기</a></div>`;
  }
  const bodies = { passport: passportBody, qr: qrBody, connection: connectionBody, apps: appsBody, packing: packingBody,
    precomplete: precompleteBody, 'airport-money': airportMoneyBody, 'airport-sim': airportSimBody, transfer: transferBody,
    'city-money': cityMoneyBody, food: foodBody, maps: mapsBody, return: returnBody, complete: completeBody };
  const stages = { passport: 1, qr: 1, connection: 1, apps: 1, packing: 1, precomplete: 1, 'airport-money': 2,
    'airport-sim': 2, transfer: 2, 'city-money': 2, food: 3, maps: 3, return: 4, complete: 4 };
  const stageSteps = { 1: ['passport', 'qr', 'connection', 'apps', 'packing', 'precomplete'],
    2: ['airport-money', 'airport-sim', 'transfer', 'city-money'], 3: ['food', 'maps'], 4: ['return', 'complete'] };
  function renderPage(id) {
    const [eyebrow, title, intro] = pages[id];
    const stage = stages[id];
    const steps = stageSteps[stage];
    const index = order.indexOf(id);
    const progress = steps.map((step, i) => `<span ${step === id ? 'aria-current="step"' : ''} class="${state.completed.includes(step) ? 'is-done' : ''}">${i + 1}. ${stage === 1 ? ['여권', 'QR', '통신', '앱', '준비물', '완료'][i] : stage === 2 ? ['환전', '유심', '시내 이동', '시내 환전'][i] : stage === 3 ? ['맛집', '지도·회화'][i] : ['짐·면세', '완료'][i]}</span>`).join('');
    main.innerHTML = `<header class="gv3-head"><p class="gv3-eyebrow">${eyebrow} · ${steps.indexOf(id) + 1} / ${steps.length}</p><h1>${title}</h1><p>${intro}</p></header>
      <div class="gv3-progress" aria-label="현재 단계 순서">${progress}</div>${bodies[id]()}<p class="gv3-status" role="status"></p>
      ${id === 'complete' ? '' : `<div class="gv3-actions"><button class="gv3-secondary" data-go="${index === 0 ? 'home' : order[index - 1]}">이전 화면</button>
      <button class="gv3-primary" data-next="${id}">${id === 'precomplete' ? '2단계 공항 안내 보기' : id === 'maps' ? '4단계 귀국 준비 보기' : id === 'return' ? '여행 안내 마치기' : '확인했어요, 다음 화면 보기'} →</button></div>`}`;
    refreshPhotos();
  }
  function render() {
    const id = location.hash.replace(/^#v3\//, '') || 'home';
    const valid = id === 'home' || Object.hasOwn(pages, id) ? id : 'home';
    back.hidden = valid === 'home';
    document.title = (valid === 'home' ? '여행준비 3안' : pages[valid][1]) + ' · 수길따라';
    if (valid === 'home') renderHome(); else renderPage(valid);
    main.scrollTop = 0;
  }

  function db() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('sugilddara-guide-v3', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('photos');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function photo(kind, value) {
    const database = await db();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction('photos', value === undefined ? 'readonly' : 'readwrite');
      const request = value === undefined ? transaction.objectStore('photos').get(kind) :
        value === null ? transaction.objectStore('photos').delete(kind) : transaction.objectStore('photos').put(value, kind);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      transaction.oncomplete = () => database.close();
    });
  }
  async function refreshPhotos() {
    for (const wrapper of main.querySelectorAll('[data-photo]')) {
      const kind = wrapper.dataset.photo;
      const area = wrapper.querySelector('.gv3-photo-area');
      try {
        const blob = await photo(kind);
        if (!wrapper.isConnected) continue;
        if (!blob) { area.innerHTML = '<p>아직 보관한 사진이 없어요.</p>'; continue; }
        const url = URL.createObjectURL(blob);
        area.innerHTML = `<img class="gv3-photo" alt="보관한 ${kind === 'qr' ? '입국 QR' : '항공권'} 사진"><div class="gv3-actions"><button class="gv3-secondary" data-view="${kind}">사진 크게 보기</button><button class="gv3-secondary" data-delete="${kind}">사진 삭제하기</button></div>`;
        area.querySelector('img').src = url;
      } catch { if (wrapper.isConnected) area.innerHTML = '<p>사진을 불러오지 못했어요. 브라우저 저장 설정을 확인하세요.</p>'; }
    }
  }
  main.addEventListener('change', async event => {
    const target = event.target;
    if (target.id === 'gv3-depart' || target.id === 'gv3-arrival') {
      state[target.id === 'gv3-depart' ? 'depart' : 'arrival'] = target.value;
      state.preview = ''; save(); render();
    } else if (target.id === 'gv3-step1') { state.step1Done = target.checked; save(); render(); }
    else if (target.matches('[data-passport]')) { state.passportChecked = target.checked; save(); }
    else if (target.matches('[data-check]')) { state[target.dataset.check][target.dataset.index] = target.checked; save(); renderPage('packing'); }
    else if (target.matches('[data-file]')) {
      const file = target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) return status('사진 파일을 골라 주세요.');
      try { await photo(target.dataset.file, file); status('사진을 이 기기에 보관했어요.'); refreshPhotos(); }
      catch { status('사진을 보관하지 못했어요. 저장 공간을 확인해 주세요.'); }
    }
  });
  main.addEventListener('click', async event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.dataset.preview !== undefined) { state.preview = target.dataset.preview; save(); renderHome(); }
    else if (target.id === 'gv3-show-all') { state.showAll = !state.showAll; save(); renderHome(); }
    else if (target.dataset.connection) { state.connection = target.dataset.connection; save(); renderPage('connection'); }
    else if (target.dataset.phone) { state.phone = target.dataset.phone; save(); renderPage('connection'); }
    else if (target.dataset.transfer) { state.transfer = target.dataset.transfer; save(); renderPage('transfer'); }
    else if (target.dataset.go) go(target.dataset.go);
    else if (target.dataset.next) {
      const id = target.dataset.next;
      if (!state.completed.includes(id)) state.completed.push(id);
      if (id === 'precomplete') state.step1Done = true;
      save(); go(order[order.indexOf(id) + 1]);
    } else if (target.dataset.view) {
      try {
        const blob = await photo(target.dataset.view);
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        dialog.innerHTML = `<h2>${target.dataset.view === 'qr' ? '입국 QR' : '항공권'} 사진</h2><img class="gv3-photo gv3-photo--large" alt="보관한 사진"><div class="gv3-actions"><button class="gv3-primary" type="button">사진 닫기</button></div>`;
        dialog.querySelector('img').src = url;
        dialog.querySelector('button').onclick = () => { dialog.close(); URL.revokeObjectURL(url); };
        dialog.showModal();
      } catch { status('사진을 열지 못했어요.'); }
    } else if (target.dataset.delete) {
      try { await photo(target.dataset.delete, null); status('사진을 삭제했어요.'); refreshPhotos(); }
      catch { status('사진을 삭제하지 못했어요.'); }
    }
  });
  window.addEventListener('hashchange', render);
  render();
})();
