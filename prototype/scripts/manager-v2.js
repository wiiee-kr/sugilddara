/* 여행 매니저 2안: 독립 미리보기와 가이드 탭에서 같은 질문·퀘스트를 사용한다. */
(() => {
  function mountManagerV2(root) {
  const key = 'sugilddara.manager.v2.prototype';
  const screen = root.querySelector('#manager-v2-screen');
  const actions = root.querySelector('#manager-v2-actions');
  const back = root.querySelector('.manager-v2__back');
  const countries = ['일본', '대만', '베트남', '라오스'];
  const questions = [
    { id: 'country', title: '어느 나라로 떠나세요?', hint: '나라에 맞는 준비를 알려 드릴게요.' },
    { id: 'date', title: '언제 떠나세요?', hint: '날짜가 미정이어도 시작할 수 있어요.' },
    { id: 'priority', title: '어떤 여행을 원하세요?', hint: '가장 가까운 하나를 골라 주세요.' },
    { id: 'flight', title: '항공권은 예매하셨나요?', hint: '지금 상태에 맞춰 안내할게요.' },
    { id: 'stay', title: '숙소는 예약하셨나요?', hint: '이제 준비 퀘스트를 만들게요.' }
  ];
  const blank = () => ({ step: 0, phase: 'onboarding', answers: { country: '', countryOther: '', date: '', priority: '', flight: '', stay: '' }, questIndex: 0, completed: [], opened: [] });
  let state = blank();
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && saved.answers && ['onboarding', 'quest', 'celebrate', 'finished'].includes(saved.phase)) {
      state = { ...blank(), ...saved, answers: { ...blank().answers, ...saved.answers } };
    }
  } catch { /* The prototype still works for this visit when storage is unavailable. */ }

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const today = () => {
    const date = new Date();
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  };
  const country = () => state.answers.country === 'other' ? state.answers.countryOther.trim() : state.answers.country;
  const selected = (name, value) => state.answers[name] === value ? ' checked' : '';
  const choice = (name, value, label, icon = '') => '<label class="manager-v2__choice"><input type="radio" name="' + name + '" value="' + value + '"' + selected(name, value) + '><span>' + (icon ? '<span class="manager-v2__choice-icon" aria-hidden="true">' + icon + '</span>' : '') + label + '</span></label>';
  const progress = (value, total) => '<div class="manager-v2__progress"><progress max="' + total + '" value="' + value + '" aria-label="진행 상태"></progress><span>' + value + ' / ' + total + '</span></div>';
  const scene = name => '<div class="manager-v2__scene" aria-hidden="true"><svg viewBox="0 0 180 130"><use href="assets/manager-v2-scenes.svg#' + name + '"></use></svg></div>';
  const content = (eyebrow, title, hint, rest) => '<div class="manager-v2__content"><p class="manager-v2__eyebrow">' + eyebrow + '</p><h1 class="manager-v2__title" tabindex="-1">' + title + '</h1>' + (hint ? '<p class="manager-v2__hint">' + hint + '</p>' : '') + rest + '</div>';
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); return true; }
    catch { return false; }
  };
  const valid = () => {
    const answer = state.answers[questions[state.step].id];
    return state.step === 0 ? Boolean(country()) : Boolean(answer);
  };
  const primary = (label, disabled = false) => '<button class="manager-v2__primary" type="button"' + (disabled ? ' disabled' : '') + '>' + label + '</button><p class="manager-v2__status" role="status"></p>';
  const quests = () => {
    const stayReason = {
      slow: '쉬기 편하고 이동이 수월한 곳을 찾아봐요.',
      sights: '대표 명소에 가기 편한 곳을 찾아봐요.',
      food: '먹거리 지역에 가기 편한 곳을 찾아봐요.'
    }[state.answers.priority];
    const bookings = [
      {
        id: 'flight',
        title: state.answers.flight === 'booked' ? '항공권 예약 내용을 확인해요' : '항공권을 비교해 봐요',
        why: state.answers.flight === 'booked' ? '예약 내역에서 이름과 출발 정보를 확인해요.' :
          state.answers.date === 'unknown' ? '여러 출발일의 항공편을 살펴봐요.' : '정한 날짜의 항공편을 살펴봐요.',
        items: state.answers.flight === 'booked' ? ['영문 이름', '날짜와 공항'] : ['가격과 시간', '출발 공항'],
        url: state.answers.flight === 'booked' ? '' : 'https://flight.naver.com/',
        openLabel: '네이버 항공권 비교 열기 (새 탭)',
        doneLabel: state.answers.flight === 'booked' ? '항공권 내용을 확인했어요' : '항공권 비교를 마쳤어요'
      },
      {
        id: 'stay',
        title: state.answers.stay === 'booked' ? '숙소 예약 내용을 확인해요' : '숙소를 찾아봐요',
        why: state.answers.stay === 'booked' ? '예약 내역에서 위치와 날짜를 확인해요.' : stayReason,
        items: state.answers.stay === 'booked' ? ['숙소 주소', '체크인 날짜'] : ['이동하기 편한 위치', '취소 조건'],
        url: state.answers.stay === 'booked' ? '' : 'https://hotels.naver.com/',
        openLabel: '네이버 숙소 비교 열기 (새 탭)',
        doneLabel: state.answers.stay === 'booked' ? '숙소 내용을 확인했어요' : '숙소 비교를 마쳤어요'
      }
    ];
    bookings.sort((a, b) => Number(state.answers[a.id] === 'booked') - Number(state.answers[b.id] === 'booked'));
    return [...bookings,
      {
        id: 'passport', title: '여권을 꺼내 확인해요',
        why: '여행에 쓸 여권을 꺼내 살펴봐요.',
        items: ['영문 이름', '만료일'],
        doneLabel: '여권을 확인했어요'
      },
      {
        id: 'packing', title: '준비물을 살펴봐요',
        why: '출발 전에 필요한 물건을 확인해요.',
        items: ['필요한 물건', '챙긴 물건 표시'],
        url: 'packing.html', openLabel: '준비물 목록 열기 (새 탭)', doneLabel: '준비물 목록을 살펴봤어요'
      }
    ];
  };

  function renderQuestion() {
    state.step = Math.max(0, Math.min(questions.length - 1, state.step));
    const q = questions[state.step];
    let fields = '';
    if (q.id === 'country') {
      const flags = { 일본: '🇯🇵', 대만: '🇹🇼', 베트남: '🇻🇳', 라오스: '🇱🇦' };
      fields = '<fieldset class="manager-v2__choices manager-v2__choices--country"><legend>' + q.title + '</legend>' + countries.map(c => choice('country', c, c, flags[c])).join('') + choice('country', 'other', '다른 나라', '🌐') + '</fieldset>' +
        (state.answers.country === 'other' ? '<div class="manager-v2__field"><label for="v2-country-other">나라 이름</label><input id="v2-country-other" type="text" value="' + escapeHtml(state.answers.countryOther) + '" placeholder="나라 이름을 적어 주세요" autocomplete="country-name"></div>' : '');
    } else if (q.id === 'date') {
      fields = '<div class="manager-v2__field"><label for="v2-date">출발 날짜</label><input id="v2-date" type="date" min="' + today() + '" value="' + (state.answers.date === 'unknown' ? '' : escapeHtml(state.answers.date)) + '"></div>' +
        '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + choice('date', 'unknown', '아직 날짜를 정하지 않았어요') + '</fieldset>';
    } else if (q.id === 'priority') {
      fields = '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + [
        ['slow', '느긋하게 쉬고 싶어요', '🌿'], ['sights', '대표 명소를 보고 싶어요', '🏛️'], ['food', '현지 음식을 즐기고 싶어요', '🍜']
      ].map(([v, label, icon]) => choice('priority', v, label, icon)).join('') + '</fieldset>';
    } else {
      fields = '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + choice(q.id, 'booked', q.id === 'flight' ? '네, 예매했어요' : '네, 예약했어요') + choice(q.id, 'pending', '아직 준비 중이에요') + '</fieldset>';
    }
    screen.innerHTML = content('여행 알아보기', q.title, q.hint, progress(state.step + 1, questions.length) + scene(q.id) + fields);
    actions.innerHTML = primary(state.step === questions.length - 1 ? '내 준비 퀘스트 보기' : '다음 질문 보기', !valid());
    back.hidden = state.step === 0;
    screen.querySelectorAll('input[type="radio"]').forEach(input => input.addEventListener('change', () => {
      state.answers[input.name] = input.value;
      save();
      render();
    }));
    const other = screen.querySelector('#v2-country-other');
    other?.addEventListener('input', () => { state.answers.countryOther = other.value; save(); actions.querySelector('.manager-v2__primary').disabled = !valid(); });
    const date = screen.querySelector('#v2-date');
    date?.addEventListener('change', () => { state.answers.date = date.value; save(); render(); });
    actions.querySelector('.manager-v2__primary').addEventListener('click', () => {
      if (!valid()) return;
      if (state.step < questions.length - 1) state.step++;
      else state.phase = 'quest';
      save(); render(true);
    });
  }

  function renderQuest() {
    const list = quests();
    state.questIndex = Math.max(0, Math.min(list.length - 1, state.questIndex));
    const q = list[state.questIndex];
    const opened = state.opened.includes(q.id);
    const items = '<div class="manager-v2__card"><h2>확인할 것</h2><div class="manager-v2__facts">' + q.items.map(item => '<span>' + item + '</span>').join('') + '</div></div>';
    const dateLabel = state.answers.date === 'unknown' ? '날짜 미정' : escapeHtml(state.answers.date);
    const outboundNote = q.url === 'packing.html'
      ? '준비물 목록이 새 탭에서 열려요.'
      : '네이버에서 열려요. 결제는 네이버에서 직접 진행돼요.';
    screen.innerHTML = content(escapeHtml(country()) + ' 여행 · ' + dateLabel, q.title, q.why, progress(state.questIndex + 1, list.length) + scene(q.id) + items);
    actions.innerHTML = (q.url && !opened ? '<p class="manager-v2__action-note"><span aria-hidden="true">ⓘ</span>' + outboundNote + '</p>' : '') +
      primary(q.url && !opened ? q.openLabel : q.doneLabel);
    back.hidden = true;
    actions.querySelector('.manager-v2__primary').addEventListener('click', () => {
      if (q.url && !opened) {
        state.opened.push(q.id); save();
        window.open(q.url, '_blank', 'noopener,noreferrer');
        render();
        return;
      }
      if (!state.completed.includes(q.id)) state.completed.push(q.id);
      state.phase = 'celebrate'; save(); render(true);
    });
  }

  function renderCelebrate() {
    const list = quests();
    const last = state.questIndex === list.length - 1;
    screen.innerHTML = content('준비 퀘스트 완료', '한 가지 끝냈어요!', '다음 준비도 하나씩 해 볼게요.',
      progress(state.completed.length, list.length) + scene('celebrate') +
      '<div class="manager-v2__summary"><p><strong>완료:</strong> ' + list[state.questIndex].title + '</p><p><strong>다음:</strong> ' + (last ? '오늘의 준비가 모두 끝났어요.' : list[state.questIndex + 1].title) + '</p></div>');
    actions.innerHTML = primary(last ? '완료한 준비 보기' : '다음 준비 시작하기');
    back.hidden = true;
    actions.querySelector('.manager-v2__primary').addEventListener('click', () => {
      if (last) state.phase = 'finished';
      else { state.questIndex++; state.phase = 'quest'; }
      save(); render(true);
    });
  }

  function renderFinished() {
    const list = quests();
    screen.innerHTML = content('여행 준비', '오늘의 준비를 모두 마쳤어요', '완료한 준비를 확인해 보세요.',
      progress(list.length, list.length) + scene('celebrate') +
      '<div class="manager-v2__card"><h2>확인한 준비</h2><ul>' + list.map(q => '<li>' + q.title + '</li>').join('') + '</ul></div>');
    actions.innerHTML = primary('답변부터 다시 시작하기');
    back.hidden = true;
    actions.querySelector('.manager-v2__primary').addEventListener('click', () => { state = blank(); save(); render(true); });
  }

  function render(focus = false) {
    if (state.phase === 'onboarding') renderQuestion();
    else if (state.phase === 'quest') renderQuest();
    else if (state.phase === 'celebrate') renderCelebrate();
    else renderFinished();
    screen.scrollTop = 0;
    if (focus) screen.querySelector('h1')?.focus();
  }
  back.addEventListener('click', () => { if (state.phase === 'onboarding' && state.step > 0) { state.step--; save(); render(true); } });
  render();
  }
  window.mountManagerV2 = mountManagerV2;
  const standalone = document.querySelector('body > .manager-v2');
  if (standalone) mountManagerV2(standalone);
})();
