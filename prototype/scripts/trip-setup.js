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

function setupTripCalendar(section) {
  const calendar = section.querySelector('.trip-calendar');
  const grid = calendar.querySelector('.trip-calendar-days');
  const heading = calendar.querySelector('.trip-month-label');
  const hint = section.querySelector('.schedule-hint');
  const toggle = section.querySelector('.schedule-undecided');
  const today = new Date();
  const month = new Date(today.getFullYear(), today.getMonth(), 1);
  let departure = '';
  let returnDate = '';
  let undecided = false;

  function localToday() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  }

  function updateSelection() {
    const earliest = localToday();
    if (departure && departure < earliest) {
      departure = '';
      returnDate = '';
    }
    const displayedMonth = grid.firstElementChild.dataset.date.slice(0, 7);
    calendar.querySelector('[data-month="-1"]').disabled = displayedMonth <= earliest.slice(0, 7);
    toggle.setAttribute('aria-pressed', String(undecided));
    calendar.classList.toggle('is-undecided', undecided);
    if (undecided) hint.textContent = '날짜를 누르면 일정을 다시 정할 수 있어요.';
    else if (!departure) hint.textContent = '출발일을 선택해 주세요.';
    else if (!returnDate) hint.textContent = formatCalendarDate(departure) + ' 출발 · 귀국일을 선택해 주세요.';
    else hint.textContent = formatDateRange(departure, returnDate);

    for (const button of grid.children) {
      const date = button.dataset.date;
      button.disabled = date < earliest;
      if (date === earliest) button.setAttribute('aria-current', 'date');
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

function tripSetupPage(country, backLink) {
  header('내 ' + country.name + ' 여행 준비', backLink, '이전 화면으로 돌아가기', { pageHeading: true });
  main.replaceChildren(document.getElementById('trip-setup-page').content.cloneNode(true));
  const form = main.querySelector('.trip-setup');
  const choices = country.id === 'jp' ? tripCitySuggestions.jp :
    [...new Set([...(tripCitySuggestions[country.id] || []), ...country.places.split(' · ')])];
  const cityList = form.querySelector('#trip-cities');
  const readSchedule = setupTripCalendar(form.querySelector('.trip-schedule'));

  for (const city of choices) {
    const label = document.createElement('label');
    label.className = 'trip-chip';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'cities';
    checkbox.value = city;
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
  cityList.addEventListener('change', validateCities);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const submit = form.querySelector('[type="submit"]');
    if (submit.disabled) return;
    const schedule = readSchedule();
    if (!schedule) return;
    const cities = new FormData(form).getAll('cities');
    const suffix = Array.from(crypto.getRandomValues(new Uint8Array(12)), n => n.toString(16).padStart(2, '0')).join('');
    const id = country.id + '-' + suffix;
    const trip = {
      countryId: country.id, cities, ...schedule, createdAt: Date.now()
    };
    try {
      localStorage.setItem(tripKeyPrefix + id, JSON.stringify(trip));
    } catch {
      form.querySelector('.trip-save-status').textContent = '여행을 저장하지 못했어요. 다시 시도해 주세요.';
      return;
    }
    submit.disabled = true;
    location.replace('#guide');
  });
}
