// Include common destinations alongside the places in the filmed courses.
const tripCitySuggestions = {
  jp: ['오사카', '도쿄', '후쿠오카', '삿포로', '교토', '나고야', '고베', '나하'],
  tw: ['타이베이', '가오슝', '타이중'], kr: ['서울', '부산', '제주'],
  la: ['비엔티안', '루앙프라방', '방비엥'], mn: ['울란바토르', '에르데네트'],
  mm: ['양곤', '만달레이'], bd: ['다카', '치타공'], vn: ['하노이', '다낭', '호찌민'],
  ae: ['두바이', '아부다비'], uz: ['타슈켄트', '사마르칸트'], in: ['델리', '뭄바이', '자이푸르'],
  id: ['자카르타', '덴파사르'], cn: ['베이징', '상하이'], kz: ['알마티', '아스타나'],
  qa: ['도하', '루사일'], tj: ['두샨베', '후잔트'], th: ['방콕', '치앙마이', '푸껫'],
  tm: ['아쉬가바트', '마리'], ph: ['마닐라', '세부'], me: ['포드고리차', '코토르'],
  es: ['마드리드', '바르셀로나', '세비야'], al: ['티라나', '베라트'],
  ma: ['카사블랑카', '마라케시'], tn: ['튀니스', '수스']
};

function setupTripCalendar(section, trip) {
  const calendar = section.querySelector('.trip-calendar');
  const grid = calendar.querySelector('.trip-calendar-days');
  const heading = calendar.querySelector('.trip-month-label');
  const hint = section.querySelector('.schedule-hint');
  const toggle = section.querySelector('.schedule-undecided');
  const hasDates = trip && formatDateRange(trip.departure, trip.returnDate) && trip.departure <= trip.returnDate;
  let departure = hasDates ? trip.departure : '';
  let returnDate = hasDates ? trip.returnDate : '';
  let undecided = Boolean(trip && !hasDates);
  const firstMonth = hasDates ? new Date(departure + 'T00:00:00') : new Date();
  const month = new Date(firstMonth.getFullYear(), firstMonth.getMonth(), 1);

  function updateSelection() {
    const today = localToday();
    const earliestMonth = (hasDates && trip.departure < today ? trip.departure : today).slice(0, 7);
    if (departure && departure < today && !(hasDates && departure === trip.departure)) {
      departure = '';
      returnDate = '';
    }
    const displayedMonth = grid.firstElementChild.dataset.date.slice(0, 7);
    calendar.querySelector('[data-month="-1"]').disabled = displayedMonth <= earliestMonth;
    toggle.setAttribute('aria-pressed', String(undecided));
    calendar.classList.toggle('is-undecided', undecided);
    if (undecided) hint.textContent = '날짜를 누르면 일정을 다시 정할 수 있어요.';
    else if (!departure) hint.textContent = '출발일을 선택해 주세요.';
    else if (!returnDate) hint.textContent = formatCalendarDate(departure) + ' 출발 · 귀국일을 선택해 주세요.';
    else hint.textContent = formatDateRange(departure, returnDate);

    for (const button of grid.children) {
      const date = button.dataset.date;
      button.disabled = date < today;
      if (date === today) button.setAttribute('aria-current', 'date');
      else button.removeAttribute('aria-current');
      const start = !undecided && date === departure;
      const end = !undecided && date === returnDate;
      const inside = !undecided && date > departure && date < returnDate;
      button.classList.toggle('range-start', start);
      button.classList.toggle('range-end', end);
      button.classList.toggle('in-range', inside);
      button.setAttribute('aria-pressed', String(start || end || inside));
      const labels = [heading.textContent + ' ' + button.textContent + '일'];
      if (start) labels.push('출발일');
      if (end) labels.push('귀국일');
      button.setAttribute('aria-label', labels.join(', '));
    }
  }

  function renderMonth() {
    const year = month.getFullYear();
    const index = month.getMonth();
    heading.textContent = year + '년 ' + (index + 1) + '월';
    const prefix = year + '-' + String(index + 1).padStart(2, '0') + '-';
    const lastDay = new Date(year, index + 1, 0).getDate();
    const days = document.createDocumentFragment();
    for (let day = 1; day <= lastDay; day++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = day;
      button.dataset.date = prefix + String(day).padStart(2, '0');
      if (day === 1) button.style.gridColumnStart = month.getDay() + 1;
      days.append(button);
    }
    grid.replaceChildren(days);
    updateSelection();
  }

  toggle.addEventListener('click', () => {
    undecided = !undecided;
    updateSelection();
  });
  calendar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.disabled || (button?.dataset.date && button.dataset.date < localToday())) {
      updateSelection();
      return;
    }
    const wasUndecided = undecided;
    undecided = false;
    if (button?.dataset.month) {
      month.setMonth(month.getMonth() + Number(button.dataset.month));
      renderMonth();
      return;
    }
    const date = button?.dataset.date;
    if (date) {
      if (wasUndecided || departure < localToday() || returnDate || date < departure) {
        departure = date;
        returnDate = '';
      } else {
        returnDate = date;
      }
    }
    updateSelection();
  });
  renderMonth();

  return function readSchedule() {
    updateSelection();
    if (undecided) return { departure: '', returnDate: '' };
    if (departure && returnDate) return { departure, returnDate };
    hint.textContent = (departure ? '귀국일' : '출발일') + '을 선택하거나 ‘아직 미정’을 눌러 주세요.';
    calendar.focus();
    return null;
  };
}

function tripSetupPage(country, backLink, trip = null) {
  header(trip ? '여행 수정' : '내 ' + country.name + ' 여행 준비', backLink, '이전 화면으로 돌아가기', { pageHeading: true });
  main.replaceChildren(document.getElementById('trip-setup-page').content.cloneNode(true));
  const form = main.querySelector('.trip-setup');
  const suggestions = country.id === 'jp' ? tripCitySuggestions.jp :
    [...(tripCitySuggestions[country.id] || []), ...country.places.split(' · ')];
  const selectedCities = [...(trip?.cities || [])];
  const choices = new Set([...suggestions, ...selectedCities]);
  const cityList = form.querySelector('#trip-cities');
  const readSchedule = setupTripCalendar(form.querySelector('.trip-schedule'), trip);
  const submit = form.querySelector('[type="submit"]');
  if (trip) submit.textContent = '수정 내용 저장';

  for (const city of choices) {
    const label = document.createElement('label');
    label.className = 'trip-chip';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'cities';
    checkbox.value = city;
    checkbox.checked = selectedCities.includes(city);
    const text = document.createElement('span');
    text.textContent = city;
    label.append(checkbox, text);
    cityList.append(label);
  }

  function validateCities() {
    cityList.querySelector('input').setCustomValidity(
      cityList.querySelector(':checked') ? '' : '여행할 도시를 한 곳 이상 골라 주세요.'
    );
  }
  validateCities();
  cityList.addEventListener('change', event => {
    const chip = event.target;
    if (chip.checked) selectedCities.push(chip.value);
    else selectedCities.splice(selectedCities.indexOf(chip.value), 1);
    validateCities();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (submit.disabled) return;
    const schedule = readSchedule();
    if (!schedule) return;
    const cities = selectedCities;
    let tripId = trip?.id;
    try {
      if (trip) {
        const key = tripKeyPrefix + tripId;
        const saved = JSON.parse(appStorage.getItem(key));
        if (saved?.countryId !== country.id) {
          form.querySelector('.trip-save-status').textContent = '이 여행을 찾을 수 없어요. 여행 목록에서 다시 확인해 주세요.';
          return;
        }
        appStorage.setItem(key, JSON.stringify({ ...saved, cities, ...schedule }));
      } else {
        const suffix = Array.from(crypto.getRandomValues(new Uint8Array(12)), n => n.toString(16).padStart(2, '0')).join('');
        tripId = country.id + '-' + suffix;
        const record = { countryId: country.id, cities, ...schedule, createdAt: Date.now() };
        appStorage.setItem(tripKeyPrefix + tripId, JSON.stringify(record));
      }
    } catch {
      form.querySelector('.trip-save-status').textContent = '여행을 저장하지 못했어요. 다시 시도해 주세요.';
      return;
    }
    submit.disabled = true;
    location.replace(tripHash(tripId));
  });
}

// 2안은 1안의 도시 선택·달력·여행 저장을 한 질문씩 나눠 사용한다.
const v2CityDrafts = new Map();

function readV2CityDraft(countryId) {
  if (v2CityDrafts.has(countryId)) return v2CityDrafts.get(countryId);
  try {
    const cities = JSON.parse(sessionStorage.getItem('sugilddara.manager.v2.cities.' + countryId));
    if (Array.isArray(cities)) return cities.filter(city => typeof city === 'string');
  } catch { /* Keep the in-memory draft when session storage is unavailable. */ }
  return [];
}

function writeV2CityDraft(countryId, cities) {
  v2CityDrafts.set(countryId, [...cities]);
  try { sessionStorage.setItem('sugilddara.manager.v2.cities.' + countryId, JSON.stringify(cities)); }
  catch { /* The current visit can still continue. */ }
}

function clearV2CityDraft(countryId) {
  v2CityDrafts.delete(countryId);
  try { sessionStorage.removeItem('sugilddara.manager.v2.cities.' + countryId); }
  catch { /* The saved trip is already complete. */ }
}

function tripSetupV2Page(country, step, backLink, origin) {
  const cityStep = step === 'cities';
  const cityRoute = '#guide/new/' + country.id;
  const originSuffix = origin ? '?from=' + encodeURIComponent(origin) : '';
  const cities = readV2CityDraft(country.id);
  if (!cityStep && !cities.length) {
    location.replace(cityRoute + originSuffix);
    return;
  }
  header('내 ' + country.name + ' 여행 준비', cityStep ? backLink : cityRoute + originSuffix,
    cityStep ? '나라 선택으로 돌아가기' : '도시 선택으로 돌아가기');
  main.replaceChildren(document.getElementById('trip-setup-page').content.cloneNode(true));
  const form = main.querySelector('.trip-setup');
  form.classList.add('trip-setup-v2');
  const section = form.querySelector(cityStep ? '.trip-schedule' : 'section:first-child');
  section.remove();
  const activeSection = form.querySelector(cityStep ? 'section:first-child' : '.trip-schedule');
  const heading = form.querySelector('h2');
  heading.textContent = cityStep ? '어느 도시를 여행하세요?' : '언제 떠나세요?';
  if (!cityStep) form.querySelector('.schedule-hint').textContent = '출발일과 귀국일을 골라 주세요. 아직 미정이어도 괜찮아요.';
  const progress = document.createElement('div');
  progress.className = 'manager-v2__progress';
  progress.innerHTML = '<progress max="3" value="' + (cityStep ? 2 : 3) + '" aria-label="여행 만들기 3단계 중 ' + (cityStep ? 2 : 3) + '단계"></progress><span>' + (cityStep ? '2' : '3') + ' / 3</span>';
  const scene = document.createElement('div');
  scene.className = 'manager-v2__scene';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = '<svg viewBox="0 0 180 130"><use href="assets/manager-v2-scenes.svg?guide-v2-steps#' + (cityStep ? 'city' : 'date') + '"></use></svg>';
  const eyebrow = document.createElement('p');
  eyebrow.className = 'manager-v2__eyebrow';
  eyebrow.textContent = '여행 알아보기';
  form.prepend(eyebrow);
  activeSection.insertBefore(progress, activeSection.children[1]);
  activeSection.insertBefore(scene, progress.nextSibling);
  const submit = form.querySelector('[type="submit"]');
  submit.textContent = cityStep ? '여행 일정 정하기' : '내 여행 만들기';

  if (cityStep) {
    const suggestions = country.id === 'jp' ? tripCitySuggestions.jp :
      [...(tripCitySuggestions[country.id] || []), ...country.places.split(' · ')];
    const cityList = form.querySelector('#trip-cities');
    for (const city of new Set([...suggestions, ...cities])) {
      const label = document.createElement('label');
      label.className = 'trip-chip';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'cities';
      input.value = city;
      input.checked = cities.includes(city);
      const text = document.createElement('span');
      text.textContent = city;
      label.append(input, text);
      cityList.append(label);
    }
    submit.disabled = !cities.length;
    cityList.addEventListener('change', () => {
      const selected = [...cityList.querySelectorAll(':checked')].map(input => input.value);
      writeV2CityDraft(country.id, selected);
      submit.disabled = !selected.length;
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (submit.disabled) return;
      location.hash = cityRoute + '/schedule' + originSuffix;
    });
    return;
  }

  const readSchedule = setupTripCalendar(form.querySelector('.trip-schedule'));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (submit.disabled) return;
    const schedule = readSchedule();
    if (!schedule) return;
    let tripId;
    try {
      const suffix = Array.from(crypto.getRandomValues(new Uint8Array(12)), n => n.toString(16).padStart(2, '0')).join('');
      tripId = country.id + '-' + suffix;
      const record = { countryId: country.id, cities, ...schedule, createdAt: Date.now(), managerVersion: 2 };
      appStorage.setItem(tripKeyPrefix + tripId, JSON.stringify(record));
    } catch {
      form.querySelector('.trip-save-status').textContent = '여행을 저장하지 못했어요. 다시 시도해 주세요.';
      return;
    }
    clearV2CityDraft(country.id);
    submit.disabled = true;
    location.replace(tripHash(tripId));
  });
}
