/* 여행 매니저 2안: 여권·항공권·숙소 확인 단계를 보여준다. */
(() => {
  const steps = [
    ['passport', '여권 유효기간'],
    ['flight', '항공권'],
    ['stay', '숙소'],
    ['entry', '온라인 입국신고'],
    ['sim', '휴대폰 인터넷'],
    ['packing', '필수 준비물']
  ];

  function stepStatus(trip, id) {
    if (id === 'stay' && trip.bookings?.stay === 'pending') return 'later';
    if (id === 'flight' && trip.flightConfirmation?.flightNumber) return 'done';
    if (id === 'stay' && trip.stayConfirmation?.name) return 'done';
    if (id === 'flight' && trip.bookings?.flight === 'pending') return 'later';
    return trip.v2Preparation?.[id] || 'todo';
  }

  function mount(content, actions, label) {
    main.innerHTML = '<section class="manager-v2 manager-v2--quest" aria-label="출국 전 준비">' +
      '<div id="manager-v2-screen" role="region" aria-label="' + label + '">' + content + '</div>' +
      '<footer class="manager-v2__actions">' + actions + '<p class="manager-v2__status" role="alert"></p></footer></section>';
  }

  function savePassport(trip, status) {
    const key = tripKeyPrefix + trip.id;
    try {
      const stored = JSON.parse(appStorage.getItem(key));
      if (stored?.countryId !== trip.country.id || stored.managerVersion !== 2) throw new Error('Trip unavailable');
      appStorage.setItem(key, JSON.stringify({
        ...stored,
        v2Preparation: { ...stored.v2Preparation, passport: status }
      }));
      location.replace(tripHash(trip.id) + '/flight-booking');
    } catch {
      main.querySelector('.manager-v2__status').textContent = '변경 내용을 저장하지 못했어요. 다시 눌러 주세요.';
    }
  }

  function renderCover(trip) {
    const passport = stepStatus(trip, 'passport');
    const list = steps.map(([id, name], index) => {
      const savedStatus = stepStatus(trip, id);
      const status = savedStatus;
      const state = status === 'done' ? '완료' : status === 'later' ? '나중에' : '예정';
      return '<li class="manager-v2__outline-item' + (index === 0 ? ' is-first' : '') +
        ' is-' + status + '"><span class="manager-v2__outline-icon" aria-hidden="true">' +
        '<img src="assets/manager-v2-task-icons/' + id + '.png?v=blue-simple" alt="" width="52" height="52"></span>' +
        '<span class="manager-v2__outline-name">' + name + '</span>' +
        (status === 'done' || status === 'later' ? '<span class="manager-v2__outline-state">' + state + '</span>' : '') + '</li>';
    }).join('');
    const note = passport === 'done' ? '여권 확인을 마쳤어요. 준비한 내용을 다시 볼 수 있어요.' :
      passport === 'later' ? '여권 확인은 나중에 할 일로 남겨뒀어요.' :
        '걱정 마세요. 차근차근 도와드릴게요.';
    const button = passport === 'done' ? '여권 확인 내용 다시 보기' :
      passport === 'later' ? '여권 확인 이어하기' : '여권 확인부터 시작하기';
    mount('<div class="manager-v2__content manager-v2__cover"><p class="manager-v2__eyebrow">' +
      trip.country.name + ' 여행 · 출국 전 준비</p>' +
      '<h1 class="manager-v2__title">좋아요! 이제 여행을 준비해봐요</h1>' +
      '<p class="manager-v2__hint">' + note + '</p>' +
      '<ol class="manager-v2__outline" aria-label="출국 전 준비할 일 미리보기">' + list + '</ol></div>',
      '<a class="manager-v2__primary" href="' + tripHash(trip.id) + '/passport">' + button + '</a>',
      '출국 전 준비 소개');
  }

  function renderPassport(trip) {
    mount('<div class="manager-v2__content manager-v2__passport">' +
      '<div class="manager-v2__step-line"><p class="manager-v2__eyebrow">출국 전 준비</p><span>1 / 6</span></div>' +
      '<h1 class="manager-v2__title">여권 유효기간을 확인해요</h1>' +
      '<div class="manager-v2__passport-card"><p class="manager-v2__passport-instruction">만료일로부터 <strong>6개월 이상</strong> 남았는지 확인해주세요</p>' +
      '<img class="manager-v2__passport-image" src="assets/passport-expiry-example.png" width="385" height="257" alt="대한민국 여권의 기간 만료일 위치를 파란색으로 표시한 예시">' +
      '<p class="manager-v2__passport-note">내 여권이 훼손되지 않고 깨끗한지도 확인해주세요. 일부라도 훼손된 경우 입국이 거부될 수 있어요.</p></div></div>',
      '<button class="manager-v2__primary" type="button" data-passport="done">여권 유효기간 확인했어요</button>' +
      '<button class="manager-v2__secondary" type="button" data-passport="later">나중에 확인할게요</button>',
      '여권 유효기간 확인');
    main.querySelectorAll('[data-passport]').forEach(button => button.addEventListener('click', () => {
      savePassport(trip, button.dataset.passport);
    }));
  }

  function renderEntry(trip) {
    mount('<div class="manager-v2__content manager-v2__entry">' +
      '<div class="manager-v2__step-line"><p class="manager-v2__eyebrow">출국 전 준비</p><span>4 / 6</span></div>' +
      '<h1 class="manager-v2__title">다음은 온라인 입국신고예요</h1>' +
      '<p class="manager-v2__hint">준비할 내용을 목록에서 이어서 볼 수 있어요.</p></div>',
      '<a class="manager-v2__primary" href="' + tripHash(trip.id) + '">준비 목록으로 돌아가기</a>',
      '온라인 입국신고');
  }

  window.renderManagerV2Quest = function renderManagerV2Quest(trip, subpage) {
    if (subpage === '/passport') renderPassport(trip);
    else if (subpage === '/entry') renderEntry(trip);
    else renderCover(trip);
  };
})();
