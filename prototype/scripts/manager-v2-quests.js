/* 여행 매니저 2안: 출국 전 준비를 한 화면에 한 가지씩 안내한다. */
(() => {
  const quests = [
    { id: 'passport', scene: 'passport', title: '여권 유효기간을 확인해요', hint: '여권 만료일과 여행할 나라의 여권 조건을 확인해 주세요.', fact: '여권 만료일', done: '여권 유효기간 확인했어요', later: '나중에 확인할게요' },
    { id: 'flight', scene: 'flight', title: '항공권을 준비해요', hint: '예매했다면 항공편을 등록해 주세요.', fact: '항공편 · 출발 날짜', later: '아직 예매 전이에요' },
    { id: 'stay', scene: 'stay', title: '숙소를 준비해요', hint: '예약했다면 숙소를 등록해 주세요.', fact: '숙소 이름 · 주소', later: '아직 예약 전이에요' },
    { id: 'sim', scene: 'sim', title: '휴대폰 인터넷을 정해요', hint: '유심·이심·로밍 중 사용할 방법을 정해 주세요.', fact: '유심 · 이심 · 로밍', done: '휴대폰 인터넷 준비했어요', later: '나중에 정할게요' },
    { id: 'packing', scene: 'packing', title: '필수 준비물을 확인해요', hint: '환전과 어댑터 등 필요한 물건을 살펴봐요.', fact: '환전 · 어댑터 · 상비약', done: '필수 준비물 확인했어요', later: '나중에 확인할게요' },
    { id: 'entry', scene: 'entry', title: '온라인 입국신고를 확인해요', hint: '필요한 여행 정보가 준비되었을 때 진행해요.', fact: '입국신고 · 예약 정보', done: '온라인 입국신고 마쳤어요', later: '아직 준비 중이에요' }
  ];
  const total = quests.length;

  function status(trip, quest) {
    if (quest.id === 'flight' && trip.flightConfirmation?.flightNumber) return 'done';
    if (quest.id === 'stay' && trip.stayConfirmation?.name) return 'done';
    return trip.v2Preparation?.[quest.id] || 'todo';
  }

  function nextIndex(trip) {
    const cursor = Number.isInteger(trip.v2QuestCursor) ? Math.max(0, Math.min(total - 1, trip.v2QuestCursor)) : 0;
    for (const wanted of ['todo', 'later']) {
      for (let offset = 0; offset < total; offset++) {
        const index = (cursor + offset) % total;
        if (status(trip, quests[index]) === wanted) return index;
      }
    }
    return -1;
  }

  function save(trip, changes) {
    const key = tripKeyPrefix + trip.id;
    try {
      const stored = JSON.parse(appStorage.getItem(key));
      if (stored?.countryId !== trip.country.id || stored.managerVersion !== 2) throw new Error('Trip unavailable');
      appStorage.setItem(key, JSON.stringify({ ...stored, ...changes }));
      tripDetail(trip.id);
    } catch {
      main.querySelector('.manager-v2__status').textContent = '변경 내용을 저장하지 못했어요. 다시 눌러 주세요.';
    }
  }

  function mount(content, actions) {
    main.innerHTML = '<section class="manager-v2 manager-v2--quest" aria-label="출국 전 준비">' +
      '<div id="manager-v2-screen" role="region" aria-label="지금 할 준비">' + content + '</div>' +
      '<footer class="manager-v2__actions">' + actions + '<p class="manager-v2__status" role="alert"></p></footer></section>';
  }

  window.renderManagerV2Quest = function renderManagerV2Quest(trip) {
    const complete = quests.filter(quest => status(trip, quest) === 'done').length;
    const review = trip.v2Review === true;
    const index = review ? Math.max(0, Math.min(total - 1, trip.v2QuestCursor || 0)) : nextIndex(trip);
    if (index < 0) {
      mount('<div class="manager-v2__content"><p class="manager-v2__eyebrow">' + trip.country.name + ' 여행 · 출국 전 준비</p>' +
        '<h1 class="manager-v2__title">출국 전 준비를 마쳤어요</h1>' +
        '<p class="manager-v2__hint">필요할 때 준비한 내용을 다시 살펴볼 수 있어요.</p>' +
        '<div class="manager-v2__progress"><progress max="' + total + '" value="' + total + '" aria-label="준비 완료"></progress><span>' + total + ' / ' + total + '</span></div>' +
        '<div class="manager-v2__scene" aria-hidden="true"><svg viewBox="0 0 180 130"><use href="assets/manager-v2-scenes.svg?preparation-v2#celebrate"></use></svg></div></div>',
        '<button class="manager-v2__primary" type="button" data-review>완료한 준비 다시 보기</button>' +
        '<a class="manager-v2__secondary" href="#guide">내 여행 목록으로 돌아가기</a>');
      main.querySelector('[data-review]').addEventListener('click', () => save(trip, { v2Review: true, v2QuestCursor: 0 }));
      return;
    }

    const quest = quests[index];
    const isDone = status(trip, quest) === 'done';
    const entryHint = quest.id === 'entry' && trip.country.id !== 'jp'
      ? '이 나라의 공식 안내에서 온라인 입국신고가 필요한지 확인해 주세요.' : quest.hint;
    const fact = '<div class="manager-v2__card"><h2>확인할 것</h2><p>' + quest.fact + '</p></div>';
    let links = '';
    if (quest.id === 'flight') links = '<a class="manager-v2__primary" href="' + tripHash(trip.id) + '/flight-confirmation">예매한 항공편 등록하기</a>' +
      '<a class="manager-v2__text-link" href="' + tripHash(trip.id) + '/flight-estimate">아직 예매 전이라면 항공권 시세 보기</a>';
    else if (quest.id === 'stay') links = '<a class="manager-v2__primary" href="' + tripHash(trip.id) + '/stay-confirmation">예약한 숙소 등록하기</a>' +
      '<a class="manager-v2__text-link" href="' + tripHash(trip.id) + '/stay-estimate">아직 예약 전이라면 숙소 시세 보기</a>';
    else links = '<button class="manager-v2__primary" type="button" data-done>' +
      (quest.id === 'entry' && trip.country.id !== 'jp' ? '입국신고 필요 여부 확인했어요' : quest.done) + '</button>';
    if (quest.id === 'entry' && trip.country.id === 'jp') links =
      '<a class="manager-v2__text-link" href="https://www.vjw.digital.go.jp/" target="_blank" rel="noopener noreferrer">Visit Japan Web 공식 사이트 열기 (새 탭)</a>' + links;
    if (quest.id === 'packing') links = '<a class="manager-v2__text-link" href="packing.html?trip=' + trip.id + '">준비물 목록 보기</a>' + links;
    const actions = isDone
      ? '<button class="manager-v2__primary" type="button" data-next>다음 준비 보기</button>'
      : links + '<button class="manager-v2__secondary" type="button" data-later>' + quest.later + '</button>';
    mount('<div class="manager-v2__content"><p class="manager-v2__eyebrow">' + trip.country.name +
      (status(trip, quest) === 'later' ? ' 여행 · 나중에 남겨둔 준비' : ' 여행 · 출국 전 준비') + '</p>' +
      '<h1 class="manager-v2__title">' + quest.title + '</h1>' +
      '<p class="manager-v2__hint">' + entryHint + '</p>' +
      '<div class="manager-v2__progress"><progress max="' + total + '" value="' + complete + '" aria-label="완료한 준비 ' + complete + '개"></progress><span>완료 ' + complete + ' / ' + total + '</span></div>' +
      '<div class="manager-v2__scene" aria-hidden="true"><svg viewBox="0 0 180 130"><use href="assets/manager-v2-scenes.svg?preparation-v2#' + quest.scene + '"></use></svg></div>' + fact + '</div>', actions);
    const following = (index + 1) % total;
    main.querySelector('[data-done]')?.addEventListener('click', () => save(trip, {
      v2Preparation: { ...trip.v2Preparation, [quest.id]: 'done' }, v2QuestCursor: following, v2Review: false
    }));
    main.querySelector('[data-later]')?.addEventListener('click', () => save(trip, {
      v2Preparation: { ...trip.v2Preparation, [quest.id]: 'later' }, v2QuestCursor: following, v2Review: false
    }));
    main.querySelector('[data-next]')?.addEventListener('click', () => save(trip, {
      v2QuestCursor: following, v2Review: following !== 0
    }));
  };
})();
