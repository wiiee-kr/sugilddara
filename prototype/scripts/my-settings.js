'use strict';

const bookmarkChevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
const bookmarkEscape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const bookmarkTime = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
let bookmarkCountryFilter = 'all';

function renderBookmarks() {
  const content = document.querySelector('#bookmarks .bookmark-content');
  const countrySection = document.querySelector('#saved-countries');
  const countryList = countrySection.querySelector('.bookmarked-countries');
  const spotSection = document.querySelector('#saved-spots');
  const spotGroups = spotSection.querySelector('.bookmarked-spot-groups');
  const filters = spotSection.querySelector('.bookmark-country-filters');
  const search = spotSection.querySelector('input[type="search"]');
  const noResults = spotSection.querySelector('.bookmark-no-results');
  const empty = document.querySelector('.bookmark-empty');
  let message = '아직 저장한 나라나 스팟이 없어요';
  try {
    const savedSpots = { la: [], jp: [] };
    laosTravelGroups.forEach(group => group.episodes.forEach((video, index) =>
      (video.scenes || []).forEach(scene => {
        if (appStorage.getItem('sugilddara.bookmarks.scene.' + video.id + '.' + scene.id) === '1') {
          savedSpots.la.push({ group, video, index, scene });
        }
      })));
    japanTravelGroups.forEach(group => (group.video.scenes || []).forEach(scene => {
      if (appStorage.getItem('sugilddara.bookmarks.scene.' + group.video.id + '.' + scene.id) === '1') {
        savedSpots.jp.push({ group, video: group.video, scene });
      }
    }));
    const countries = travelCountries.filter(isCountryBookmarked);
    const spotCountries = travelCountries.filter(country => savedSpots[country.id]?.length);
    const spotCount = spotCountries.reduce((count, country) => count + savedSpots[country.id].length, 0);
    content.hidden = !countries.length && !spotCount;
    empty.hidden = !content.hidden;
    if (content.hidden) {
      empty.querySelector('span').textContent = message;
      return;
    }

    countrySection.hidden = !countries.length;
    countrySection.querySelector('.bookmark-country-count').textContent = countries.length + '곳';
    countryList.innerHTML = countries.map(country => '<li><a href="index.html#country/' + country.id + '?from=bookmarks">' +
      '<span class="bookmarked-country__flag" aria-hidden="true">' + countryFlag(country) + '</span>' +
      '<span class="bookmarked-country__name"><strong>' + bookmarkEscape(country.name) + '</strong><span>나라 여행지 보기</span></span>' +
      bookmarkChevron + '</a></li>').join('');

    spotSection.querySelector('.bookmark-spot-count').textContent = spotCount + '곳';
    spotSection.querySelector('.bookmark-spot-controls').hidden = !spotCount;
    if (bookmarkCountryFilter !== 'all' && !spotCountries.some(country => country.id === bookmarkCountryFilter)) {
      bookmarkCountryFilter = 'all';
    }
    filters.hidden = spotCountries.length < 2;
    filters.innerHTML = spotCountries.length < 2 ? '' :
      [{ id: 'all', name: '전체', count: spotCount }, ...spotCountries.map(country =>
        ({ id: country.id, name: country.name, count: savedSpots[country.id].length }))]
        .map(item => '<button type="button" data-country="' + item.id + '" aria-pressed="' +
          (bookmarkCountryFilter === item.id) + '">' + bookmarkEscape(item.name) + ' ' + item.count + '</button>').join('');

    const query = search.value.trim().toLocaleLowerCase('ko');
    const visibleCountries = spotCountries.filter(country => bookmarkCountryFilter === 'all' || country.id === bookmarkCountryFilter);
    spotGroups.innerHTML = visibleCountries.map(country => {
      const matches = savedSpots[country.id].filter(({ group, video, scene }) =>
        !query || [country.name, group.title, video.region, scene.title, scene.kind]
          .some(value => String(value || '').toLocaleLowerCase('ko').includes(query)));
      if (!matches.length) return '';
      const trips = [...new Set(matches.map(item => item.group))];
      return '<section class="bookmarked-spot-country" aria-label="' + bookmarkEscape(country.name) + ' 저장한 스팟">' +
        '<div class="bookmarked-spot-country__heading"><h3>' + countryFlag(country) + ' ' + bookmarkEscape(country.name) +
        '</h3><span>' + matches.length + '곳</span><a href="index.html#country/' + country.id + '?from=bookmarks">나라 보기</a></div>' +
        trips.map(group => '<div class="bookmarked-trip"><h4>' + bookmarkEscape(group.title) + '</h4><ul class="bookmarked-spots">' +
          matches.filter(item => item.group === group).map(({ video, index, scene }) => {
            const href = 'index.html#country/' + country.id + '/trip/' + group.id +
              (country.id === 'la' ? '/video/' + (index + 1) : '') + '?from=bookmarks&scene=' + encodeURIComponent(scene.id);
            const time = Number.isFinite(scene.seconds) ? '영상 ' + bookmarkTime(scene.seconds) + '부터 보기' : '영상에서 보기';
            const shortTime = Number.isFinite(scene.seconds) ? '영상 ' + bookmarkTime(scene.seconds) + ' 보기' : '영상 보기';
            return '<li><a href="' + href + '" aria-label="' + bookmarkEscape(scene.title) + ', ' +
              bookmarkEscape(group.title) + ', ' + time + '"><span class="bookmarked-spot__number" aria-hidden="true">' +
              bookmarkEscape(scene.number) + '</span><span class="bookmarked-spot__text"><strong>' +
              bookmarkEscape(scene.title) + '</strong><span>' + shortTime +
              '</span></span>' + bookmarkChevron + '</a></li>';
          }).join('') + '</ul></div>').join('') + '</section>';
    }).join('');
    noResults.hidden = Boolean(spotGroups.childElementCount);
    noResults.textContent = spotCount && query ? '찾는 스팟이 없어요. 다른 이름으로 검색해 보세요.' :
      spotCount ? '이 나라에 저장한 스팟이 없어요.' : '저장한 스팟이 없어요. 나라 여행지에서 가고 싶은 장소를 저장해 보세요.';
  } catch {
    content.hidden = true;
    message = '북마크한 여행지를 불러오지 못했어요.';
  }
  empty.querySelector('span').textContent = message;
}

document.querySelector('.bookmark-search input').addEventListener('input', renderBookmarks);
document.querySelector('.bookmark-country-filters').addEventListener('click', event => {
  const button = event.target.closest('button[data-country]');
  if (!button) return;
  bookmarkCountryFilter = button.dataset.country;
  renderBookmarks();
});

const notices = [
  {
    id: 'welcome', date: '2026-11-26', title: '수길따라에 오신 것을 환영해요',
    heading: '다음 여행에서 가고 싶은 곳을 찾아보세요',
    paragraphs: ['홈에서 나라를 고르면 수길따라 영상에 나온 장소와 여행 코스를 볼 수 있어요.',
      '가고 싶은 나라는 북마크해 두세요. 마이페이지의 ‘북마크한 여행지’에서 다시 볼 수 있어요.']
  },
  {
    id: 'update', date: '2026-11-25', title: '수길따라 미리보기 안내',
    heading: '출발 전에 이렇게 준비해 보세요',
    paragraphs: ['준비물 탭에서 여행 체크리스트를 만들고 짐을 챙길 때마다 표시해 보세요.',
      '인천공항을 이용한다면 항공편 탭에 편명을 입력해 보세요. 출발과 도착에 맞춰 공항 이용 순서를 살펴볼 수 있어요.']
  },
  {
    id: 'community', date: '2026-11-24', title: '함께 만드는 기분 좋은 커뮤니티',
    heading: '여행 경험을 나눠 주세요',
    paragraphs: ['처음 떠나는 분의 질문에 직접 다녀온 경험으로 답해 주세요. 짧은 한마디도 다음 여행자에게 도움이 돼요.',
      '여행 사진을 올릴 때는 여권 번호나 탑승권 바코드가 보이는지 확인해 주세요. 불편한 게시글이나 댓글은 신고할 수 있어요.']
  }
];

const noticeList = document.querySelector('.notice-list');
const noticeDetail = document.querySelector('.notice-detail');
const noticeDate = date => `<time datetime="${date}">${date.replaceAll('-', '.')}</time>`;
noticeList.innerHTML = notices.map(item => `
  <li><a href="#notices/${item.id}">
    <span><strong>${item.title}</strong>${noticeDate(item.date)}</span>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
  </a></li>`).join('');

function renderNotices(id) {
  noticeList.hidden = Boolean(id);
  noticeDetail.hidden = !id;
  if (!id) return;
  const item = notices.find(notice => notice.id === id);
  noticeDetail.innerHTML = item ? `
    <header><h2>${item.title}</h2>${noticeDate(item.date)}</header>
    <h3>${item.heading}</h3>${item.paragraphs.map(copy => `<p>${copy}</p>`).join('')}
    <p class="example-note">디자인 확인을 위한 예시 공지입니다.</p>` : '<p>공지사항을 찾을 수 없어요.</p>';
}

const dialog = document.querySelector('#settings-dialog');
const confirmButton = dialog.querySelector('#confirm-action');
const cancelButton = dialog.querySelector('#confirm-cancel');
cancelButton.addEventListener('click', () => dialog.close());

function showDialog(title, message, actionLabel, onConfirm) {
  dialog.querySelector('#confirm-title').textContent = title;
  dialog.querySelector('#confirm-copy').textContent = message;
  dialog.dataset.risky = String(Boolean(onConfirm));
  confirmButton.hidden = !onConfirm;
  confirmButton.textContent = actionLabel || '';
  confirmButton.onclick = onConfirm || null;
  cancelButton.textContent = onConfirm ? '취소' : '닫기';
  window.prepareDialogActions(dialog);
  if (!dialog.open) dialog.showModal();
  cancelButton.focus();
}

const preferenceKey = 'sugilddara.notification-settings.v1';
const switches = [...document.querySelectorAll('.notification-toggle input')];
function renderPreferences() {
  let saved;
  try { saved = JSON.parse(appStorage.getItem(preferenceKey)); } catch { /* Use defaults. */ }
  switches.forEach(input => { input.checked = saved?.[input.name] !== false; });
}
document.querySelector('#notifications').addEventListener('change', event => {
  const input = event.target;
  try {
    const preferences = Object.fromEntries(switches.map(item => [item.name, item.checked]));
    appStorage.setItem(preferenceKey, JSON.stringify(preferences));
  } catch {
    input.checked = !input.checked;
    showDialog('알림 설정', '설정을 저장하지 못했어요. 다시 시도해 주세요.');
  }
});
document.querySelector('#notification-help').onclick = () => showDialog('휴대폰 알림 설정 방법',
  '수길따라 앱을 설치한 휴대폰에서 설정을 열고, 앱 목록에서 수길따라를 찾아 알림을 허용해 주세요.');
document.querySelector('#logout').onclick = () => showDialog('로그아웃할까요?',
  '현재는 로그아웃 절차를 미리 볼 수 있어요.', '로그아웃', () => showDialog('로그아웃 미리보기 완료', '실제 계정과 저장된 여행지는 그대로예요.'));
const consent = document.querySelector('#withdraw-consent');
const withdraw = document.querySelector('#withdraw-confirm');
consent.onchange = () => { withdraw.disabled = !consent.checked; };
withdraw.onclick = () => showDialog('정말 탈퇴할까요?', '미리보기에서는 계정과 여행지가 그대로 유지돼요.', '탈퇴 확인', () => {
  history.replaceState(null, '', '#account');
  showSection();
  showDialog('탈퇴 미리보기 완료', '회원탈퇴 절차를 모두 확인했어요.');
});

const sections = [...document.querySelectorAll('main > section')];
function showSection() {
  const [key, id] = (location.hash.slice(1) || 'bookmarks').split('/');
  const current = sections.find(section => section.id === key) || document.querySelector('#settings');
  sections.forEach(section => { section.hidden = section !== current; });
  const title = current.dataset.title;
  document.querySelector('#title').textContent = title;
  document.title = '수길따라 · ' + title;
  let parent = '#settings';
  switch (current.id) {
    case 'bookmarks':
      renderBookmarks();
      parent = 'mypage.html';
      break;
    case 'settings':
      parent = 'mypage.html';
      break;
    case 'notices':
      renderNotices(id);
      if (id) parent = '#notices';
      break;
    case 'notifications':
      renderPreferences();
      break;
    case 'withdraw':
      parent = '#account';
      consent.checked = false;
      withdraw.disabled = true;
      break;
  }
  document.querySelector('.page-bar a').href = parent;
}
window.addEventListener('hashchange', () => {
  if (dialog.open) dialog.close();
  showSection();
  document.querySelector('.settings-page').scrollTop = 0;
  document.querySelector('#title').focus({ preventScroll: true });
});
window.addEventListener('pageshow', showSection);
window.addEventListener('storage', () => {
  if (!document.querySelector('#bookmarks').hidden) renderBookmarks();
  if (!document.querySelector('#notifications').hidden) renderPreferences();
});
showSection();
