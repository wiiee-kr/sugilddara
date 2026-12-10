/* 여행 매니저 2안: 한 화면에 질문 또는 준비 행동 하나만 보여 주는 독립 프로토타입. */
(() => {
  const key = 'sugilddara.manager.v2.prototype';
  const screen = document.getElementById('manager-v2-screen');
  const actions = document.getElementById('manager-v2-actions');
  const back = document.querySelector('.manager-v2__back');
  const countries = ['일본', '대만', '베트남', '라오스'];
  const questions = [
    { id: 'country', title: '어느 나라로 떠나세요?', hint: '여행지를 알면 필요한 준비부터 골라 드릴게요.' },
    { id: 'date', title: '언제 떠나세요?', hint: '정확한 날짜를 몰라도 괜찮아요.' },
    { id: 'priority', title: '어떤 여행을 원하세요?', hint: '좋아하는 여행 방식에 맞춰 준비 순서를 알려 드릴게요.' },
    { id: 'flight', title: '항공권은 예매하셨나요?', hint: '현재 준비 상태를 알려 주시면 다음 할 일을 고를게요.' },
    { id: 'stay', title: '숙소는 예약하셨나요?', hint: '마지막으로 숙소 준비 상태를 확인할게요.' }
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
  const choice = (name, value, label) => '<label class="manager-v2__choice"><input type="radio" name="' + name + '" value="' + value + '"' + selected(name, value) + '><span>' + label + '</span></label>';
  const progress = (value, total) => '<div class="manager-v2__progress"><progress max="' + total + '" value="' + value + '" aria-label="진행 상태"></progress><span>' + value + ' / ' + total + '</span></div>';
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
      slow: '쉬는 시간을 넉넉히 쓰도록 이동이 편한 숙소를 살펴봐요.',
      sights: '대표 명소로 이동하기 편한 숙소를 살펴봐요.',
      food: '먹거리를 즐길 지역에서 이동하기 편한 숙소를 살펴봐요.'
    }[state.answers.priority];
    const bookings = [
      {
        id: 'flight',
        title: state.answers.flight === 'booked' ? '항공권 예약 내용을 확인해요' : '항공권을 비교해 봐요',
        why: state.answers.flight === 'booked' ? '이미 예매하셨으니 날짜와 공항을 확인하면 돼요.' :
          state.answers.date === 'unknown' ? '날짜가 미정이라면 여러 출발일의 항공편을 살펴봐요.' : '정한 출발 날짜에 맞는 항공편을 살펴봐요.',
        items: state.answers.flight === 'booked' ? ['예약한 이름이 여권 이름과 같은지 보기', '출발 날짜와 공항 확인하기'] : ['가격과 이동 시간을 함께 비교하기', '선택한 항공편의 출발 공항 확인하기'],
        url: state.answers.flight === 'booked' ? '' : 'https://flight.naver.com/',
        openLabel: '네이버 항공권 비교 열기 (새 탭)',
        doneLabel: state.answers.flight === 'booked' ? '항공권 내용을 확인했어요' : '항공권 비교를 마쳤어요'
      },
      {
        id: 'stay',
        title: state.answers.stay === 'booked' ? '숙소 예약 내용을 확인해요' : '숙소를 찾아봐요',
        why: state.answers.stay === 'booked' ? '이미 예약하셨으니 위치와 체크인 날짜를 확인해요.' : stayReason,
        items: state.answers.stay === 'booked' ? ['숙소 주소를 저장해 두기', '체크인 날짜 확인하기'] : ['방문할 곳에서 이동하기 편한지 보기', '취소 조건 확인하기'],
        url: state.answers.stay === 'booked' ? '' : 'https://hotels.naver.com/',
        openLabel: '네이버 숙소 비교 열기 (새 탭)',
        doneLabel: state.answers.stay === 'booked' ? '숙소 내용을 확인했어요' : '숙소 비교를 마쳤어요'
      }
    ];
    bookings.sort((a, b) => Number(state.answers[a.id] === 'booked') - Number(state.answers[b.id] === 'booked'));
    return [...bookings,
      {
        id: 'passport', title: '여권을 꺼내 확인해요',
        why: '예약할 때 사용한 이름과 여행에 쓸 여권을 미리 확인해요.',
        items: ['여권에 적힌 영문 이름 확인하기', '여권 만료일 확인하기'],
        doneLabel: '여권을 확인했어요'
      },
      {
        id: 'packing', title: '준비물을 살펴봐요',
        why: '출발 전에 필요한 물건을 하나씩 확인해요.',
        items: ['준비물 목록에서 필요한 항목 보기', '챙긴 물건 표시하기'],
        url: 'packing.html', openLabel: '준비물 목록 열기 (새 탭)', doneLabel: '준비물 목록을 살펴봤어요'
      }
    ];
  };

  function renderQuestion() {
    state.step = Math.max(0, Math.min(questions.length - 1, state.step));
    const q = questions[state.step];
    let fields = '';
    if (q.id === 'country') {
      fields = '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + countries.map(c => choice('country', c, c)).join('') + choice('country', 'other', '다른 나라') + '</fieldset>' +
        (state.answers.country === 'other' ? '<div class="manager-v2__field"><label for="v2-country-other">나라 이름</label><input id="v2-country-other" type="text" value="' + escapeHtml(state.answers.countryOther) + '" placeholder="나라 이름을 적어 주세요" autocomplete="country-name"></div>' : '');
    } else if (q.id === 'date') {
      fields = '<div class="manager-v2__field"><label for="v2-date">출발 날짜</label><input id="v2-date" type="date" min="' + today() + '" value="' + (state.answers.date === 'unknown' ? '' : escapeHtml(state.answers.date)) + '"></div>' +
        '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + choice('date', 'unknown', '아직 날짜를 정하지 않았어요') + '</fieldset>';
    } else if (q.id === 'priority') {
      fields = '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + [
        ['slow', '여유롭게 쉬며 둘러보고 싶어요'], ['sights', '대표 명소를 보고 싶어요'], ['food', '현지 음식을 즐기고 싶어요']
      ].map(([v, label]) => choice('priority', v, label)).join('') + '</fieldset>';
    } else {
      fields = '<fieldset class="manager-v2__choices"><legend>' + q.title + '</legend>' + choice(q.id, 'booked', q.id === 'flight' ? '네, 예매했어요' : '네, 예약했어요') + choice(q.id, 'pending', '아직 준비 중이에요') + '</fieldset>';
    }
    screen.innerHTML = content('여행 알아보기', q.title, q.hint, progress(state.step + 1, questions.length) + fields);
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
    const items = '<div class="manager-v2__card"><h2>이번에 할 일</h2><p>' + q.why + '</p><ul>' + q.items.map(item => '<li>' + item + '</li>').join('') + '</ul></div>';
    const dateLabel = state.answers.date === 'unknown' ? '날짜 미정' : escapeHtml(state.answers.date);
    const outboundNote = q.url === 'packing.html'
      ? '준비물 목록이 새 탭에서 열려요. 살펴본 뒤 이 화면으로 돌아오세요.'
      : '비교 사이트에서 예약하고 싶다면 결제 내용을 확인하세요. 이 화면에서는 결제가 진행되지 않아요.';
    screen.innerHTML = content(escapeHtml(country()) + ' 여행 · ' + dateLabel, q.title, '한 번에 한 가지만 준비해요.', progress(state.questIndex + 1, list.length) + items +
      (q.url && !opened ? '<p class="manager-v2__note">' + outboundNote + '</p>' : ''));
    actions.innerHTML = primary(q.url && !opened ? q.openLabel : q.doneLabel);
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
    screen.innerHTML = content('준비 퀘스트 완료', '한 가지 끝냈어요!', '잘하셨어요. 이제 다음 준비를 살펴볼게요.',
      '<div class="manager-v2__done-mark" aria-hidden="true">✓</div>' + progress(state.completed.length, list.length) +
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
    screen.innerHTML = content('여행 준비', '오늘의 준비를 모두 마쳤어요', '필요하면 아래에서 완료한 내용을 다시 확인하세요.',
      '<div class="manager-v2__done-mark" aria-hidden="true">✓</div>' + progress(list.length, list.length) +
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
})();
