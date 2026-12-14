/* The sequence and place names follow the visible stops in the November 16 recording. */
const travelCourses = [{
  id: 'ashgabat', countryId: 'tm', series: 'central-asia', thumbnail: 'assets/ashgabat-video.jpg',
  mapArea: 'Ashgabat, Turkmenistan', keywords: ['아시가바트', 'Ashgabat', 'Turkmenistan', '중앙아시아'],
  city: '아쉬가바트',
  country: '투르크메니스탄',
  sourceVideoId: 'wj7rudH_PGs',
  videos: [
    { id: 'wj7rudH_PGs', episode: 1, duration: '56:10', title: '허락 없이 아무 데나 갈 수 없습니다.', thumbnail: 'assets/ashgabat-video.jpg' },
    { id: '2SStfE9mVcM', episode: 2, duration: '42:26', title: '여행하기 가장 어려운 나라! 미녀 통역사 사막여행' },
    { id: 'VqyhmguzqUk', episode: 3, duration: '53:54', title: '자유여행이 불가한 나라! 모든 걸 허가 받아야 한다. 그런데 떠나려니 아쉽다.' }
  ],
  sections: [
    { title: '시장과 기념탑', stops: [
      { id: 'karakum', name: '카라쿰 호텔', local: 'Karakum Hotel', kind: '숙소',
        summary: '첫날의 출발지', sceneSummary: '아쉬가바트 여행은 카라쿰 호텔에서 시작해요. 수길따라님이 숙소를 나서 처음 향한 곳은 굴리스탄 바자르예요.',
        keywords: ['첫날 숙소', '여행 출발지'], tip: '택시를 타거나 숙소로 돌아올 때 보여줄 수 있게 예약 내역의 호텔 이름과 주소를 함께 보관해 두세요.' },
      { id: 'gulistan', name: '굴리스탄 바자르', local: 'Gulistan Bazaar', kind: '시장',
        summary: '꿀과 캐비어, 김치를 맛본 시장', sceneSummary: '수길따라님은 굴리스탄 바자르에서 꿀과 캐비어, 김치를 맛봤어요. 영상에는 시장에서의 환전 이야기도 담겨 있어요.',
        keywords: ['캐비어', '환전', '전통모자'], seconds: 615,
        tip: '시식한 먹거리를 사고 싶다면, 맛본 양과 판매 단위가 다를 수 있으니 가격과 용량을 함께 물어보세요.',
        visitNote: '시장 영업시간과 상품 가격은 방문 전에 확인하세요.' },
      { id: 'carpet', name: '카펫 박물관', local: 'Turkmen Carpet Museum', kind: '박물관',
        summary: '투르크멘 카펫을 만나는 곳', sceneSummary: '시장을 둘러본 수길따라님이 다음으로 들른 곳은 카펫 박물관이에요. 영상에서는 박물관 안에서 촬영이 제한된다고 소개해요.',
        keywords: ['투르크멘 카펫', '내부 촬영'], tip: '사진을 찍기 전에 전시실의 촬영 안내를 확인하세요.' }
    ] },
    { title: '공원과 야경', stops: [
      { id: 'tashkent', name: '타슈켄트 공원', local: 'Tashkent Park', kind: '공원',
        summary: '둘째 날의 첫 방문지', sceneSummary: '수길따라님은 아쉬가바트의 타슈켄트 공원에서 둘째 날 일정을 시작했어요.',
        keywords: ['둘째 날 첫 코스'], tip: '지도에서 공원을 찾을 때 도시 이름 Ashgabat를 함께 확인하세요. 일정에 담긴 곳은 투르크메니스탄에 있어요.' },
      { id: 'ashgabat-park', name: '아시가바트 공원', local: 'Ashgabat Park', kind: '공원',
        summary: '버스로 이동해 들른 공원', sceneSummary: '수길따라님은 버스를 타고 아시가바트 공원으로 이동했어요. 공원을 둘러본 뒤에는 레닌 동상으로 향했어요.',
        keywords: ['버스 이동', '공원 산책'], tip: '다음 방문지인 레닌 동상도 지도에 함께 저장해 두면 이동할 때 찾기 편해요.' },
      { id: 'lenin', name: '레닌 동상', local: 'Lenin Monument', kind: '관광지',
        summary: '공원에 이어 방문한 기념물', sceneSummary: '아시가바트 공원을 둘러본 수길따라님은 이어서 레닌 동상을 찾았어요.',
        keywords: ['레닌 동상', '공원 주변'], tip: '지도에서는 영어 이름 Lenin Monument로 찾을 수 있어요. 앞서 들른 공원과 위치를 함께 살펴보세요.' }
    ] }
  ]
}, ...filmItineraries.map(itinerary => {
  const country = allTravelCountries.find(entry => entry.id === itinerary.countryId);
  const film = country.films.find(entry => entry.id === itinerary.sourceVideoId);
  return {
    ...itinerary, id: country.id + '-film', byRegion: true,
    series: { '코카서스': 'caucasus', '중앙아시아': 'central-asia', '동남아시아': 'laos' }[country.region],
    city: country.name, country: country.name, keywords: country.aliases,
    thumbnail: 'https://i.ytimg.com/vi/' + film.id + '/mqdefault.jpg',
    videos: [{ ...film, duration: timeLabel(itinerary.durationSeconds) }]
  };
})].filter(item => visibleCountryIds.has(item.countryId)).map(item => ({
  ...item,
  sourceVideo: item.videos.find(video => video.id === item.sourceVideoId),
  visits: item.sections.flatMap((section, index) => section.stops.map((stop, i) => ({ ...stop, day: index + 1, number: i + 1 })))
}));
const youtubeUrl = video => 'https://www.youtube.com/watch?v=' + video.id;
const iconPaths = {
  search: '<path d="M20 20l-4-4 M18 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0"/>',
  back: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  next: '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  days: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  video: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  youtube: '<path fill="#ff0033" stroke="none" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 32 32 0 0 0 0 12a32 32 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A32 32 0 0 0 24 12a32 32 0 0 0-.5-5.8Z"/><path fill="white" stroke="none" d="m9.6 15.6 6.2-3.6-6.2-3.6z"/>',
  bookmark: '<path d="M19 21V7.8Q19 3 14.2 3H9.8Q5 3 5 7.8V21l7-4 7 4Z"/>',
  external: '<path d="M13 4h7v7m0-7L10 14M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/>',
  tip: '<path d="M9 17h6m-5 3h4M8.4 12.5a6 6 0 1 1 7.2 0c-.8.6-1 1.2-1 2H9.4c0-.8-.2-1.4-1-2Z"/>'
};
const icon = (name) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' + iconPaths[name] + '</svg>';
const main = document.querySelector('#journey');
const bar = document.querySelector('#bar');
const videoSheet = document.querySelector('#trip-videos');
const tripInfoSheet = document.querySelector('#trip-info-sheet');
const bookmarkToast = document.querySelector('.bookmark-toast');
const appNav = document.querySelector('.app-nav');
const tripKeyPrefix = 'sugilddara.manager.trip.';
const guideCountries = [...allTravelCountries].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
let bookmarkToastTimer;
let fromBookmarks = false;
// A search-origin link carries its query through day changes, deep links and reloads.
const homeHash = continent => continent === 'all' ? '#home' : '#home?continent=' + continent;
const searchHash = term => '#search' + originSuffix(term || null);
function originSuffix(query, series, country) {
  const params = new URLSearchParams();
  if (fromBookmarks) params.set('from', 'bookmarks');
  if (selectedContinent !== 'all') params.set('continent', selectedContinent);
  if (series) params.set('series', series.id);
  if (country) params.set('country', country.id);
  if (query != null) params.set('q', query);
  return params.size ? '?' + params : '';
}
const seriesHash = (series, query = null) => '#series/' + series.id + originSuffix(query);
const countryHash = (country, query = null) => '#country/' + country.id + originSuffix(query);
const laosGroupHash = group => '#country/la/trip/' + group.id + originSuffix(searchOrigin);
const laosEpisodeHash = (group, index) => '#country/la/trip/' + group.id + '/video/' + (index + 1) + originSuffix(searchOrigin);
const japanGroupHash = group => '#country/jp/trip/' + group.id + originSuffix(searchOrigin);
const courseHash = (item, day, query, series, country) => '#course/' + item.id + '/' + day + originSuffix(query, series, country);
function countryItineraryHash(country, item, day, stop) {
  return '#country/' + country.id + '/' + item.id + '/' + day + (stop ? '/' + stop.id : '') + originSuffix(searchOrigin);
}
const routeHash = day => currentCountry ? countryItineraryHash(currentCountry, course, day) :
  courseHash(course, day, searchOrigin, seriesOrigin, countryOrigin);
function placeHash(stop, filter) {
  if (currentCountry) return countryItineraryHash(currentCountry, course, filter, stop);
  const suffix = originSuffix(searchOrigin, seriesOrigin, countryOrigin);
  return (directPlace ? '#visit/' + course.id + '/' + stop.id : '#course/' + course.id + '/' + filter + '/' + stop.id) + suffix;
}
function timeLabel(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return (hours ? hours + ':' + String(minutes).padStart(2, '0') : minutes) + ':' + String(seconds % 60).padStart(2, '0');
}
const videoLabel = video => video.episode ? video.episode + '편' : '몰아보기';
function compactViewCount(count) {
  if (count >= 100000) return Math.floor(count / 10000) + '만';
  if (count >= 10000) return (Math.floor(count / 1000) / 10) + '만';
  if (count >= 1000) return (Math.floor(count / 100) / 10) + '천';
  return count.toLocaleString('ko-KR');
}
function videoViewCount(id) {
  const count = videoViewCounts[id];
  if (!Number.isSafeInteger(count)) return '';
  return '<span class="video-view-count" aria-label="조회수 ' + count.toLocaleString('ko-KR') +
    '회, 2026년 12월 14일 확인" title="2026.12.14 확인 · 조회수 ' + count.toLocaleString('ko-KR') +
    '회">' + icon('play') + '<span>' + compactViewCount(count) + '</span></span>';
}
function inlineVideoViewCount(id) {
  const views = videoViewCount(id);
  return views ? '<span class="inline-video-views"><span aria-hidden="true">·</span>' + views + '</span>' : '';
}
const sectionLabel = (item, number) => item.byRegion ? item.sections[number - 1].title : number + '일차';
const external = (url, label, className, glyph) =>
  '<a class="' + className + '" target="_blank" rel="noopener noreferrer" href="' + url + '">' + icon(glyph) + label + '</a>';
let course;
let currentCountry;
let seriesOrigin;
let countryOrigin;
let selectedContinent = 'all';
let lastHomeScroll = { continent: 'all', top: 0 };
let previousCountry;
let searchOrigin = null;
let directPlace = false;
let itineraryPosition;
let returnPlace = '';
let previousView = '';

function header(title, backLink, backLabel, { showVideos = false, pageHeading = false, backOnly = false, bookmarkCountry = null } = {}) {
  bar.className = 'app-bar';
  bar.innerHTML = backLink
    ? '<div class="app-bar__leading"><a class="bar-back app-bar__icon" href="' + backLink + '" aria-label="' + backLabel + '">' +
      icon('back') + '</a>' + (backOnly ? '' : pageHeading ? '<h1>' + title + '</h1>' : '<span class="bar-label">' + title + '</span>') + '</div>'
    : '<h1 class="brand"><img src="assets/sugilddara-logo.png" alt="수길따라"></h1>' +
      '<div class="app-bar__actions"><a id="open-course-search" class="app-bar__icon" href="' + searchHash(null) + '" aria-label="여행 검색">' +
      icon('search') + '</a></div>';
  if (showVideos && course.videos.length) {
    bar.insertAdjacentHTML('beforeend', '<div class="app-bar__actions"><button type="button" id="open-trip-videos" class="app-bar__icon" ' +
      'aria-label="이 여행의 유튜브 영상 보기" aria-haspopup="dialog" aria-controls="trip-videos">' + icon('youtube') + '</button></div>');
  }
  if (bookmarkCountry) {
    let saved = false;
    try { saved = isCountryBookmarked(bookmarkCountry); } catch { /* Keep the country page available if storage fails. */ }
    bar.insertAdjacentHTML('beforeend', '<div class="app-bar__actions"><button type="button" class="app-bar__icon country-bookmark' +
      (saved ? ' is-saved' : '') + '" aria-label="' + bookmarkCountry.name + ' 나라 북마크 ' + (saved ? '해제' : '저장') +
      '" aria-pressed="' + saved + '">' + icon('bookmark') + '</button></div>');
  }
  document.title = title + ' · 수길따라';
}

function openVideoSheet() {
  videoSheet.querySelector('h2').textContent = course.country + ' 여행 영상';
  videoSheet.querySelector('.video-list').innerHTML = course.videos.map(video => {
    const thumbnail = video.thumbnail || 'https://i.ytimg.com/vi/' + video.id + '/mqdefault.jpg';
    return '<li><a class="video-list__row" href="' + youtubeUrl(video) + '">' +
      '<span class="video-list__thumbnail" style="background-image:url(\'' + thumbnail + '\')">' +
      '<small>' + video.duration + '</small></span><span class="video-list__info"><small>' + videoLabel(video) +
      '</small><strong>' + video.title + '</strong></span>' + icon('external') + '</a></li>';
  }).join('');
  videoSheet.showModal();
}

bar.addEventListener('click', event => {
  if (event.target.closest('#open-trip-videos')) openVideoSheet();
  const bookmark = event.target.closest('.country-bookmark');
  if (bookmark) toggleCountryBookmark(bookmark);
});
videoSheet.addEventListener('click', event => {
  if (event.target === videoSheet) videoSheet.close();
});

function courseFacts(videoCount = course.videos.length) {
  const dayCount = course && !course.byRegion ? '<span>' + icon('days') + course.sections.length + '일 일정</span>' : '';
  const itinerary = course ? dayCount + '<span>' + icon('pin') + (course.byRegion ? '여행 장면 ' + course.visits.length + '개' : '스팟 ' + course.visits.length + '곳') + '</span>' : '';
  return '<div class="facts">' + itinerary + '<span>' + icon('video') + '영상 ' + videoCount + '편</span></div>';
}

function coverArt(series) {
  return '<span class="series-art ds-example-image"><img src="' + series.cover + '" alt="">' +
    '<span class="ds-example-image__credit">AI생성 예시이미지</span></span>';
}

function filmRow(film) {
  return '<li><a class="film-row" href="' + youtubeUrl(film) + '" target="_blank" rel="noopener noreferrer">' +
    '<span class="film-play">' + icon('play') + '</span><span class="film-text"><strong>' + film.title +
    '</strong>' + (film.places ? '<span>' + film.places + '</span>' : '') + '</span>' + icon('external') + '</a></li>';
}

function home() {
  header('홈');
  const continents = Object.keys(continentNames).filter(id => countriesByContinent[id]?.length);
  const filters = ['all', ...continents].map(id => {
    const count = id === 'all' ? travelCountries.length : countriesByContinent[id].length;
    return '<a href="' + homeHash(id) + '"' + (id === selectedContinent ? ' aria-current="page"' : '') + '>' +
      (continentNames[id] || '전체') + ' <span>' + count + '</span></a>';
  }).join('');
  const countries = (selectedContinent === 'all' ? continents : [selectedContinent]).flatMap(id => countriesByContinent[id]);
  main.innerHTML = '<div class="home-content"><h2 class="destination-title">수길따라 여행따라 ✈️</h2>' +
    '<nav class="continent-chips" aria-label="대륙 선택">' + filters + '</nav>' +
    '<ul class="destination-list">' + countries.map(country => destinationRow(country, countryHash(country))).join('') + '</ul></div>';
  const chips = main.querySelector('.continent-chips');
  const selected = chips.querySelector('[aria-current]');
  chips.scrollLeft = Math.max(0, selected.offsetLeft + selected.offsetWidth + 16 - chips.clientWidth);
}

function updateHomeHeader() {
  const title = main.querySelector('.home-content > .destination-title');
  const chips = main.querySelector('.continent-chips');
  if (!title || !chips) {
    bar.classList.remove('home-scrolled');
    main.classList.remove('home-chips-docked');
    return;
  }
  const barBottom = bar.getBoundingClientRect().bottom;
  bar.classList.toggle('home-scrolled', title.getBoundingClientRect().top < barBottom + 4);
  main.classList.toggle('home-chips-docked', chips.getBoundingClientRect().top <= barBottom);
  bar.parentElement.style.setProperty('--home-chips-height', chips.offsetHeight + 'px');
}

main.addEventListener('scroll', updateHomeHeader, { passive: true });

function countryVideos(country, films) {
  if (!films.length) return '';
  const cards = films.map(film => {
    const thumb = film.thumbnail || 'https://i.ytimg.com/vi/' + film.id + '/mqdefault.jpg';
    const caption = '수길따라 · ' + country.name + (film.episode ? ' ' + film.episode + '편' : '');
    return '<li><a class="country-video" href="' + youtubeUrl(film) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="video-thumb"><img src="' + thumb + '" alt="">' + icon('play') + '</span>' +
      '<span class="country-video__text"><strong>' + film.title + '</strong><small>' + caption + '</small></span></a></li>';
  }).join('');
  return '<section class="country-videos"><h2>이 여행이 담긴 영상</h2><ul>' + cards + '</ul></section>';
}

function laosGroupCard(group) {
  const count = group.episodes.length;
  const firstYear = group.episodes[0].published.slice(0, 4);
  const lastYear = group.compilation.published.slice(0, 4);
  const publishedYears = firstYear === lastYear ? firstYear : firstYear + '~' + lastYear;
  const thumb = 'https://i.ytimg.com/vi/' + group.coverId + '/hqdefault.jpg';
  const hasMultipleVideos = count > 1;
  return '<li class="laos-group-card"><div class="laos-group-card__top"><span class="laos-group-tag">' + group.label + '</span></div>' +
    '<a class="laos-group-card__link" href="' + laosGroupHash(group) + '">' +
    '<p class="laos-group-meta">본편 ' + count + '편 · 몰아보기 1편 · 영상 공개 ' + publishedYears + '년</p>' +
    '<div class="laos-group-cover' + (hasMultipleVideos ? ' is-multi-video' : '') + '">' +
    (hasMultipleVideos ? '<span class="laos-group-cover__stack" aria-hidden="true"></span>' : '') + '<img src="' + thumb +
    '" alt="' + group.label + ' 몰아보기 영상 썸네일" loading="lazy" decoding="async"></div>' +
    '<h3>' + group.title + '</h3><p class="laos-group-route">' + group.route.join(' <span aria-hidden="true">→</span> ') + '</p></a></li>';
}

function laosCountryDetail(country) {
  const videoCount = laosTravelGroups.reduce((sum, group) => sum + group.episodes.length + 1, 0);
  main.innerHTML = '<article class="laos-country"><div class="laos-country-intro">' +
    '<h1>' + countryFlag(country) + ' 라오스</h1><p>여행 ' + laosTravelGroups.length + '회 <span>·</span> 영상 ' + videoCount + '편</p></div>' +
    '<section class="laos-groups"><h2>✈️ 어느 여행을 따라가볼까요?</h2>' +
    '<ul>' + laosTravelGroups.map(laosGroupCard).join('') + '</ul></section></article>';
}

function japanGroupCard(group) {
  const thumb = 'https://i.ytimg.com/vi/' + group.video.id + '/hqdefault.jpg';
  return '<li class="laos-group-card japan-group-card"><div class="laos-group-card__top"><span class="laos-group-tag">' + group.label + '</span></div>' +
    '<a class="japan-group-card__link" href="' + japanGroupHash(group) + '">' +
    '<p class="laos-group-meta">영상 1편 · 영상 공개 ' + group.video.published.slice(0, 4) + '년 ' +
    inlineVideoViewCount(group.video.id) + '</p>' +
    '<div class="laos-group-cover"><img src="' + thumb + '" alt="' + group.label + ' 영상 썸네일" loading="lazy" decoding="async"></div>' +
    '<h3>' + group.title + '</h3><p class="laos-group-route">' + group.route.join(' <span aria-hidden="true">→</span> ') + '</p></a></li>';
}

function japanCountryDetail(country) {
  main.innerHTML = '<article class="laos-country japan-country"><div class="laos-country-intro">' +
    '<h1>' + countryFlag(country) + ' 일본</h1><p>여행 ' + japanTravelGroups.length + '회 <span>·</span> 영상 ' +
    japanTravelGroups.length + '편</p></div>' +
    '<section class="laos-groups japan-groups"><h2>✈️ 어느 여행을 따라가볼까요?</h2>' +
    '<ul>' +
    japanTravelGroups.map(japanGroupCard).join('') + '</ul></section></article>';
}

const notionGroupHash = group => '#country/' + group.countryId + '/trip/' + group.id + originSuffix(searchOrigin);
const notionVideoHash = (group, index) => '#country/' + group.countryId + '/trip/' + group.id +
  '/video/' + (index + 1) + originSuffix(searchOrigin);
function notionCountryDetail(country) {
  const groups = notionTravelGroups.filter(group => group.countryId === country.id);
  const multipleTrips = groups.length > 1;
  const videoCount = groups.reduce((sum, group) => sum + group.videos.length, 0);
  main.innerHTML = '<article class="laos-country"><div class="laos-country-intro"><h1>' +
    countryFlag(country) + ' ' + country.name + '</h1><p>여행 ' + groups.length + '회 <span>·</span> 영상 ' +
    videoCount + '편</p></div><section class="laos-groups' + (multipleTrips ? '' : ' is-single-trip') +
    '"' + (multipleTrips ? '' : ' aria-label="' + country.name + ' 여행"') + '>' +
    '<h2>✈️ ' + (multipleTrips ? '어느 여행을' : '이 여행을') + ' 따라가볼까요?</h2>' +
    '<ul>' +
    groups.map((group, index) => {
      const thumb = 'https://i.ytimg.com/vi/' + group.videos[0].id + '/hqdefault.jpg';
      const years = [...new Set(group.videos.map(video => video.published.slice(0, 4)))];
      return '<li class="laos-group-card">' +
        (multipleTrips ? '<div class="laos-group-card__top"><span class="laos-group-tag">' +
          ['첫 번째', '두 번째', '세 번째'][index] + ' 여행</span></div>' : '') +
        '<a class="laos-group-card__link" href="' + notionGroupHash(group) +
        '"><p class="laos-group-meta">영상 ' + group.videos.length + '편 · 영상 공개 ' +
        (years.length > 1 ? years[0] + '~' + years.at(-1) : years[0]) +
        '년 ' + (group.videos.length === 1 ? inlineVideoViewCount(group.videos[0].id) : '') +
        '</p><div class="laos-group-cover' + (group.videos.length > 1 ? ' is-multi-video' : '') +
        '">' + (group.videos.length > 1 ? '<span class="laos-group-cover__stack" aria-hidden="true"></span>' : '') +
        '<img src="' + thumb + '" alt="' + group.title + ' 첫 영상 썸네일" loading="lazy"></div>' +
        '<h3>' +
        group.title + '</h3><p class="laos-group-route">' +
        group.route.join(' <span aria-hidden="true">→</span> ') + '</p></a></li>';
    }).join('') + '</ul></section></article>';
}
function syncNotionVideoSummaries() {
  main.querySelectorAll('.notion-video-summary').forEach(summary => {
    const copy = summary.querySelector('.notion-video-summary__text');
    const button = summary.querySelector('.notion-video-summary__more');
    const wasExpanded = summary.classList.contains('is-expanded');
    summary.classList.remove('is-expanded');
    const isLong = copy.scrollHeight > copy.clientHeight + 1;
    summary.classList.toggle('is-expandable', isLong);
    summary.classList.toggle('is-expanded', isLong && wasExpanded);
    button.hidden = !isLong;
    button.textContent = isLong && wasExpanded ? '접기' : '더보기';
    button.setAttribute('aria-expanded', String(isLong && wasExpanded));
  });
}
function notionGroupDetail(group) {
  header('여행 영상', fromBookmarks ? 'my-settings.html#bookmarks' : countryHash(currentCountry, searchOrigin),
    fromBookmarks ? '북마크한 여행지로 돌아가기' : '여행 목록으로 돌아가기', { backOnly: true });
  const countryGroups = notionTravelGroups.filter(item => item.countryId === group.countryId);
  const tripIndex = countryGroups.findIndex(item => item.id === group.id);
  const tripLabel = countryGroups.length > 1 ? '<p class="laos-group-tag">' +
    ['첫 번째', '두 번째', '세 번째'][tripIndex] + ' 여행</p>' : '';
  const videos = group.videos.map((video, index) => {
    const href = notionVideoHash(group, index);
    const singleVideo = group.videos.length === 1;
    return '<li class="laos-video-item">' +
      (singleVideo ? '<p class="single-video-meta">영상 공개 ' + video.published.slice(0, 4) + '년 ' +
        inlineVideoViewCount(video.id) + '</p>' : '') +
      '<a class="laos-video-cover" href="' + href +
      '" aria-label="' + (index + 1) + '편 영상과 스팟 안내 보기"><img src="https://i.ytimg.com/vi/' +
      video.id + '/hqdefault.jpg" alt="' + (index + 1) + '편 영상 썸네일" loading="lazy"></a>' +
      '<p class="laos-video-facts"><span>' + videoRuntimeSpotsLabel(video.durationSeconds, video.scenes.length) +
      '</span>' + (singleVideo ? '' : videoViewCount(video.id)) + '</p><h2><a href="' + href + '">' +
      video.title + '</a></h2><p class="notion-video-summary"><span class="notion-video-summary__text" id="video-summary-' +
      video.id + '">' + video.summary + '</span><button type="button" class="notion-video-summary__more" aria-controls="video-summary-' +
      video.id + '" aria-expanded="false" hidden>더보기</button></p></li>';
  }).join('');
  main.innerHTML = '<article class="laos-group-detail laos-video-list-page">' + tripLabel +
    '<p class="laos-video-list-summary">영상 ' + group.videos.length +
    '편</p><h1>' + group.title + '</h1><p class="laos-group-route">' +
    group.route.join(' <span aria-hidden="true">→</span> ') + '</p>' +
    '<section aria-label="여행 영상 목록"><ol class="laos-video-list">' +
    videos + '</ol></section></article>';
  syncNotionVideoSummaries();
  document.fonts.ready.then(syncNotionVideoSummaries);
}
function notionVideoDetail(group, index, sceneId) {
  const video = group.videos[index];
  const following = group.videos[index + 1];
  const savedSpotBack = fromBookmarks && sceneId;
  header('여행 안내', savedSpotBack ? 'my-settings.html#bookmarks' : notionGroupHash(group),
    savedSpotBack ? '북마크한 여행지로 돌아가기' : '영상 목록으로 돌아가기', { pageHeading: true });
  bar.classList.add('episode-app-bar');
  renderEpisodeView({ main, video, icon, timeLabel, storage: appStorage, initialSceneId: sceneId,
    footerNote: '영상은 촬영 당시 모습이에요. 위치가 확인된 스팟만 지도에 표시했어요. 방문 정보는 출발 전에 다시 확인해 주세요.',
    nextVideo: following ? { href: notionVideoHash(group, index + 1), number: index + 2, title: following.title } : null });
}

function japanGroupDetail(group, params) {
  if (group.video.scenes?.length) {
    const savedSpotBack = fromBookmarks;
    header('여행 안내', savedSpotBack ? 'my-settings.html#bookmarks' : countryHash(currentCountry, searchOrigin),
      savedSpotBack ? '북마크한 여행지로 돌아가기' : '일본 여행 목록으로 돌아가기', { pageHeading: true });
    bar.classList.add('episode-app-bar');
    renderEpisodeView({ main, video: group.video, icon, timeLabel, storage: appStorage,
      initialSceneId: params.get('scene'), pageTitle: group.title, example: group.example,
      footerNote: '영상은 촬영 당시 모습이에요. 이동 시간과 영업 정보는 출발 전에 다시 확인해 주세요.' });
    return;
  }
  header('일본 여행', fromBookmarks ? 'my-settings.html#bookmarks' : countryHash(currentCountry, searchOrigin),
    fromBookmarks ? '북마크한 여행지로 돌아가기' : '일본 여행 목록으로 돌아가기', { backOnly: true });
  const video = group.video;
  const videoUrl = youtubeUrl(video);
  const example = group.example;
  const exampleStops = example.stops.map((name, index) => '<li><span><strong>' + name + '</strong>' +
    (example.transit?.[index] ? '<small>' + example.transit[index] + '</small>' : '') + '</span></li>').join('');
  const sources = group.id === 'tokyo' ? '<div class="japan-walk-source">도보 시간: ' +
    '<a href="https://www.gotokyo.org/en/spot/99/" target="_blank" rel="noopener noreferrer">선로드</a> · ' +
    '<a href="https://www.gotokyo.org/book/wp-content/uploads/2026/03/AO_2603_suginamichuo_low_EN.pdf#page=11" target="_blank" rel="noopener noreferrer">이노카시라 공원</a> 공식 안내</div>' : '';
  const sections = group.sections.map(section => '<section class="japan-day"><h3>' + section.title + '</h3><ol>' +
    section.stops.map((stop, index) => '<li><span class="japan-stop-number">' + (index + 1) + '</span><div><strong>' +
      stop.name + '</strong><p>' + stop.summary + '</p><a href="' + videoUrl + '&t=' + stop.seconds +
      's" target="_blank" rel="noopener noreferrer">영상 ' + timeLabel(stop.seconds) + '부터 보기 ' + icon('external') + '</a></div></li>').join('') +
    '</ol></section>').join('');
  main.innerHTML = '<article class="laos-group-detail japan-trip-detail"><p class="laos-group-tag">' + group.label + '</p>' +
    '<h1>' + group.title + '</h1><p class="laos-group-detail__intro">' + group.summary + '</p>' +
    '<p class="laos-group-route">' + group.route.join(' <span aria-hidden="true">→</span> ') + '</p>' +
    '<div class="laos-group-cover japan-trip-cover"><img src="https://i.ytimg.com/vi/' + video.id +
    '/hqdefault.jpg" alt="' + group.label + ' 영상 썸네일" loading="lazy" decoding="async"></div>' +
    '<a class="laos-compilation" href="' + videoUrl + '" target="_blank" rel="noopener noreferrer">수길님의 ' +
    group.label + ' 영상 보기 ' + icon('external') + '</a>' +
    '<section class="japan-example"><p class="japan-section-kicker">그대로 따라가는 하루 예시</p><h2>' + example.title +
    '</h2><ol>' + exampleStops + '</ol><p>' + example.note + '</p>' + sources + '</section>' +
    '<section class="japan-days"><h2>영상 순서대로 둘러보기</h2><p>영상에 나온 장면을 순서대로 묶었어요.</p>' + sections + '</section></article>';
}

function laosGroupDetail(group) {
  header('라오스 여행', fromBookmarks ? 'my-settings.html#bookmarks' : countryHash(currentCountry, searchOrigin),
    fromBookmarks ? '북마크한 여행지로 돌아가기' : '라오스 여행 목록으로 돌아가기', { backOnly: true });
  const firstYear = group.episodes[0].published.slice(0, 4);
  const lastYear = (group.compilation || group.episodes.at(-1)).published.slice(0, 4);
  const years = firstYear === lastYear ? firstYear : firstYear + '~' + lastYear;
  const compilation = group.compilation ? '<a class="laos-video-compilation" href="' + youtubeUrl(group.compilation) +
    '" target="_blank" rel="noopener noreferrer" aria-label="몰아보기 1편 유튜브에서 보기. 코스 안내를 제공하지 않아요.">' +
    '<span class="laos-video-compilation__copy"><strong>몰아보기 1편</strong>' +
    '<small>코스 안내를 제공하지 않아요.</small></span>' +
    '<span class="laos-video-compilation__action">유튜브 <span aria-hidden="true">›</span></span></a>' : '';
  const episodes = group.episodes.map((video, index) => {
    const hasScenes = Boolean(video.scenes?.length);
    const href = hasScenes ? laosEpisodeHash(group, index) : youtubeUrl(video);
    const external = hasScenes ? '' : ' target="_blank" rel="noopener noreferrer"';
    return '<li class="laos-video-item"><a class="laos-video-cover" href="' + href + '"' + external + ' aria-label="' + (index + 1) + '편 ' + (hasScenes ? '영상과 스팟 안내 보기' : '유튜브에서 영상 보기') + '">' +
    '<img src="https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg" alt="' + (index + 1) + '편 영상 썸네일" loading="lazy" decoding="async"></a>' +
    '<p class="laos-video-facts"><span>' + videoRuntimeSpotsLabel(video.durationSeconds, video.scenes?.length || 0) +
    '</span>' + videoViewCount(video.id) + '</p>' +
    '<h2><a href="' + href + '"' + external + '>' + video.title + '</a></h2>' +
    (hasScenes ? '' : '<p class="laos-video-external-note">유튜브에서 영상이 열려요.</p>') +
    (index === 1 ? compilation : '') + '</li>';
  }).join('');
  main.innerHTML = '<article class="laos-group-detail laos-video-list-page"><p class="laos-group-tag">' + group.label + '</p>' +
    '<p class="laos-video-list-summary">본편 ' + group.episodes.length + '편' + (group.compilation ? ' · 몰아보기 1편' : '') +
    ' · 영상 공개 ' + years + '년</p><h1>' + group.title + '</h1>' +
    '<p class="laos-group-route">' + group.route.join(' <span aria-hidden="true">→</span> ') + '</p>' +
    '<section aria-label="여행 영상 목록"><ol class="laos-video-list">' + episodes + '</ol></section></article>';
}

function countryDetail(country, courses, filter) {
  const isJapan = country.id === 'jp';
  const title = isJapan ? '수길코스' : '여행지';
  if (fromBookmarks) {
    header(title, 'my-settings.html#bookmarks', '북마크한 여행지로 돌아가기', { backOnly: true, bookmarkCountry: country });
  } else {
    const parent = searchOrigin === null ? homeHash(selectedContinent) : searchHash(searchOrigin);
    header(title, parent, searchOrigin === null ? '여행지 목록으로 돌아가기' : '검색 결과로 돌아가기', { backOnly: true, bookmarkCountry: country });
  }
  const heading = '<p class="country-region">' + continentNames[country.continent] +
    ' · ' + country.region + '</p><h1>' + countryFlag(country) + ' ' + country.name + '</h1>';
  if (isJapan) {
    document.title = '일본 수길코스 · 수길따라';
    japanCountryDetail(country);
    return;
  }
  if (country.id === 'la') {
    laosCountryDetail(country);
    return;
  }
  if (notionTravelGroups.some(group => group.countryId === country.id)) {
    notionCountryDetail(country);
    return;
  }
  const itineraryFilms = course?.videos || [];
  const films = itineraryFilms.concat(country.films.filter(film => !itineraryFilms.some(video => video.id === film.id)));
  const itineraries = courses.length > 1 ? '<nav class="itinerary-picker" aria-label="여행 일정 선택">' +
    courses.map(item => '<a href="' + countryItineraryHash(country, item, 'all') + '"' +
      (item === course ? ' aria-current="page"' : '') + '>' + item.city + ' 여행</a>').join('') + '</nav>' : '';
  const places = country.places ? '<section class="country-places"><h2>방문 지역</h2><p>' + country.places + '</p></section>' : '';
  const previousScroll = main.querySelector('.day-chips')?.scrollLeft || 0;
  const previousVideoScroll = main.querySelector('.country-videos ul')?.scrollLeft || 0;
  main.innerHTML = '<article class="country-detail">' + heading + itineraries +
    courseFacts(films.length) + (course?.intro ? '<p class="trip-intro">' + course.intro + '</p>' : '') +
    (course ? dayChips(filter) : '') + countryVideos(country, films) +
    (course ? itineraryDays(filter) + travelNotes(course.notes) : places) + '</article>';
  if (course) positionDayChips(previousScroll);
  const videoList = main.querySelector('.country-videos ul');
  if (videoList) videoList.scrollLeft = previousVideoScroll;
}

function courseRow(item, href) {
  return '<li><a class="search-course" href="' + href + '"><img src="' + item.thumbnail +
    '" alt=""><span><strong>' + item.city + ' 여행</strong><small>' + item.country + ' · ' +
    (item.byRegion ? '여행 장면 ' + item.visits.length + '개' : item.sections.length + '일 · 스팟 ' + item.visits.length + '곳') +
    '</small></span>' + icon('next') + '</a></li>';
}

function seriesDetail(series) {
  header('여행 시리즈', searchOrigin === null ? '#home' : searchHash(searchOrigin),
    searchOrigin === null ? '홈으로 돌아가기' : '검색 결과로 돌아가기');
  const courses = travelCourses.filter(item => item.series === series.id);
  const cities = Object.entries(series.citiesByCountry).filter(([id]) => visibleCountryIds.has(id)).flatMap(([, names]) => names);
  main.innerHTML = '<article class="series-detail">' + coverArt(series) + '<h1>' + series.name +
    '</h1><p class="series-cities">' + icon('pin') + cities.join(' · ') + '</p>' +
    (courses.length ? '<section class="search-section"><h2>여행 코스</h2><ul class="search-list">' +
      courses.map(item => courseRow(item, courseHash(item, item.byRegion ? 'all' : 1, searchOrigin, series))).join('') + '</ul></section>' : '') +
    (series.films.length ? '<section class="collection-section"><h2>여행 영상</h2><ul class="film-list">' +
      series.films.map(filmRow).join('') + '</ul></section>' : '') + '</article>';
}

function searchSection(title, rows) {
  return rows.length ? '<section class="search-section"><h2>' + title + '</h2><ul class="search-list">' + rows.join('') + '</ul></section>' : '';
}

function searchResults(value) {
  const words = value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return '<div class="search-intro"><img class="travel-empty-image" src="assets/empty-travel-plane.png" width="120" height="92" alt=""><p>찾고 싶은 여행지나 스팟 이름을 입력해 보세요.</p></div>';
  const matches = text => words.every(word => text.toLowerCase().replace(/\s/g, '').includes(word));
  const params = originSuffix(value);
  const regionAliases = { '코카서스': '코카서스 3국 캅카스 서아시아 Caucasus', '중앙아시아': 'Central Asia' };
  const destinations = travelCountries.filter(country => matches([
    country.name, country.region, country.places, continentNames[country.continent],
    regionAliases[country.region] || '', ...country.aliases
  ].join(' ')));
  const countryRows = (destinations.length ? destinations : travelCountries.filter(country =>
    country.films.some(film => matches([film.title, film.places || ''].join(' '))))
  ).map(country => destinationRow(country, countryHash(country, value)));
  const placeRows = [];
  for (const item of travelCourses) {
    const destination = [item.country, item.city, ...item.keywords].join(' ');
    for (const stop of item.visits.filter(s => matches([destination, sectionLabel(item, s.day), s.name, s.local].join(' ')))) {
      placeRows.push('<li><a class="search-place" href="#visit/' + item.id + '/' + stop.id + params + '"><strong>' + stop.name +
        '</strong><small>' + item.city + ' 여행 · ' + sectionLabel(item, stop.day) + (stop.kind ? ' · ' + stop.kind : '') + '</small></a></li>');
    }
  }
  if (!countryRows.length && !placeRows.length) return '<p class="search-missing">검색 결과가 없어요.</p>';
  const countries = countryRows.length ? '<section class="search-section"><h2>여행지</h2><ul class="destination-list">' + countryRows.join('') + '</ul></section>' : '';
  return countries + searchSection('방문 스팟', placeRows);
}

function searchPage(value) {
  header('검색', homeHash(selectedContinent), '홈으로 돌아가기', { pageHeading: true });
  main.innerHTML = '<div class="journey-search"><form role="search"><div class="ds-search-field">' +
    '<input type="search" aria-label="여행지와 방문 스팟 검색" placeholder="어떤 여행지나 스팟을 찾고 있나요?" autocomplete="off" enterkeyhint="search">' +
    '<button class="ds-search-clear" aria-label="검색어 지우기" type="button"></button></div></form>' +
    '<div id="journey-results" aria-live="polite"></div></div>';
  const input = main.querySelector('input');
  const results = main.querySelector('#journey-results');
  input.value = value;
  results.innerHTML = searchResults(value);
  input.addEventListener('input', () => {
    results.innerHTML = searchResults(input.value);
    try { history.replaceState(history.state, '', searchHash(input.value)); }
    catch { /* Sandboxed previews may restrict updating the current URL. */ }
  });
  main.querySelector('form').addEventListener('submit', e => { e.preventDefault(); input.blur(); });
}

function placeMapQuery(stop) {
  if (stop.mapName) return stop.mapName;
  if (stop.local) return stop.local + ', ' + (course.mapArea || course.country);
  return stop.coords?.join(',') || '';
}

function regionMapQuery(day, stop) {
  const section = course.sections[day - 1];
  return stop?.mapArea || section.mapArea || course.mapArea || section.title + ', ' + course.country;
}

function googleSearchUrl(query) {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });
}

function journeyMap(day, selected) {
  const stops = selected ? [selected] : course.visits.filter(stop => stop.day === day);
  const located = stops.filter(placeMapQuery);
  const label = selected?.name || sectionLabel(course, day);
  const params = new URLSearchParams({ hl: 'ko', output: 'embed' });
  let caption;
  if (located.length > 1) {
    params.set('saddr', placeMapQuery(located[0]));
    params.set('daddr', located.slice(1).map(placeMapQuery).join(' to:'));
    params.set('dirflg', 'd');
    caption = '구글 지도의 추천 차량 경로예요.';
  } else {
    const query = located.length ? placeMapQuery(located[0]) : regionMapQuery(day, selected);
    params.set('q', query);
    if (located[0]?.coords) params.set('ll', located[0].coords.join(','));
    params.set('z', located.length ? '15' : '11');
    caption = located.length ? (selected ? '' : located[0].name) : '촬영 위치 기록이 없어 주변 지역을 표시해요.';
  }
  if (!selected && located.length && located.length < stops.length) {
    caption += ' 전체 ' + stops.length + '곳 중 위치를 찾을 수 있는 ' + located.length + '곳을 표시해요.';
  }
  return '<figure class="journey-map"><iframe title="' + label + ' 구글 지도" src="https://maps.google.com/maps?' +
    params.toString().replace(/&/g, '&amp;') + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
    (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
}
function stopRow(s, filter) {
  return '<li><a class="stop-row" id="row-' + s.id + '" href="' + placeHash(s, filter) +
    '"><span class="stop-number">' + s.number + '</span><span class="stop-text"><strong>' + s.name + '</strong><span>' + (s.summary || '영상 ' + timeLabel(s.seconds)) + (placeMapQuery(s) ? '' : ' · 촬영 위치 미확인') +
    '</span></span>' + icon('next') + '</a></li>';
}
function dayChips(filter) {
  if (course.byRegion && course.sections.length === 1) return '';
  const days = course.sections.map((_, index) => String(index + 1));
  return '<nav class="day-chips" aria-label="' + (course.byRegion ? '방문 지역 선택' : '여행 일차 선택') + '">' +
    ['all', ...days].map(day => '<a href="' + routeHash(day) + '"' +
      (filter === day ? ' aria-current="page"' : '') + '>' +
      (day === 'all' ? '전체' : sectionLabel(course, day)) + '</a>').join('') + '</nav>';
}
function itineraryDays(filter) {
  return course.sections.map((day, index) => {
    const number = index + 1;
    if (filter !== 'all' && Number(filter) !== number) return '';
    const stops = course.visits.filter(stop => stop.day === number);
    const tag = course.byRegion ? '' : '<span class="day-tag">' + number + '일차</span>';
    return '<section class="day-section"><div class="day-heading">' + tag + '<h2>' + day.title + '</h2></div>' + journeyMap(number) +
      '<ol class="stops">' + stops.map(stop => stopRow(stop, filter)).join('') + '</ol></section>';
  }).join('');
}
function positionDayChips(previousScroll) {
  const chips = main.querySelector('.day-chips');
  if (!chips) return;
  const selected = chips.querySelector('[aria-current]');
  const left = selected.offsetLeft;
  const right = left + selected.offsetWidth;
  chips.scrollLeft = Math.max(right - chips.clientWidth + 4, Math.min(previousScroll, left - 4));
}
function travelNotes(notes, expanded = false) {
  if (!notes?.length) return '';
  const entries = notes.map(note => '<li><p>' + note.text + '</p><a target="_blank" rel="noopener noreferrer" href="' +
    youtubeUrl(course.sourceVideo) + '&amp;t=' + note.seconds + 's">' + icon('video') + note.kind + ' · ' + timeLabel(note.seconds) + '</a></li>').join('');
  const title = '촬영 당시 여행 메모';
  return expanded ? '<section class="travel-notes"><h2>' + title + '</h2><ul>' + entries + '</ul></section>' :
    '<details class="travel-notes"><summary>' + title + ' ' + notes.length + '개</summary><ul>' + entries + '</ul></details>';
}
function courseDetail(filter) {
  let parent = searchOrigin === null ? homeHash(selectedContinent) : searchHash(searchOrigin);
  let backLabel = searchOrigin === null ? '홈으로 돌아가기' : '검색 결과로 돌아가기';
  if (countryOrigin) {
    parent = countryHash(countryOrigin, searchOrigin);
    backLabel = countryOrigin.name + ' 여행지로 돌아가기';
  } else if (seriesOrigin) {
    parent = seriesHash(seriesOrigin, searchOrigin);
    backLabel = seriesOrigin.name + ' 시리즈로 돌아가기';
  }
  header('여행 코스', parent, backLabel, { showVideos: true });
  const previousScroll = main.querySelector('.day-chips')?.scrollLeft || 0;
  main.innerHTML = '<div class="detail-content"><div class="course-intro"><p class="overline">' + course.country +
    '</p><h1>' + course.city + ' 여행</h1>' + courseFacts() + (course.intro ? '<p class="trip-intro">' + course.intro + '</p>' : '') +
    '</div>' + dayChips(filter) + itineraryDays(filter) + travelNotes(course.notes) +
    '<section class="source-film"><h2>이 코스가 나온 영상</h2><a href="' + youtubeUrl(course.sourceVideo) + '" target="_blank" rel="noopener noreferrer">' +
    '<span class="video-thumb"><img src="' + course.thumbnail + '" alt="">' + icon('play') + '</span><span><strong>' +
    course.sourceVideo.title + '</strong><small>수길따라 · ' + course.country + ' ' + videoLabel(course.sourceVideo) + '</small></span>' + icon('external') + '</a></section></div>';

  positionDayChips(previousScroll);
}
function placeDetail(s, filter) {
  const backLabel = directPlace ? '검색 결과로 돌아가기' : currentCountry ? currentCountry.name + ' 여행지로 돌아가기' : '여행 코스로 돌아가기';
  header('스팟 정보', directPlace ? searchHash(searchOrigin) : routeHash(filter), backLabel);
  const mapQuery = placeMapQuery(s);
  const mapUrl = googleSearchUrl(mapQuery || regionMapQuery(s.day, s));
  const video = s.videoId ? course.videos.find(item => item.id === s.videoId) : course.sourceVideo;
  const hasScene = video && Number.isInteger(s.seconds) && s.seconds >= 0;
  const videoUrl = youtubeUrl(video || course.sourceVideo) + (hasScene ? '&amp;t=' + s.seconds + 's' : '');
  const sceneLink = hasScene ? '<div class="place-scene"><dt>' + icon('video') + '영상 속 장면</dt><dd>' +
    '<a href="' + videoUrl + '" target="_blank" rel="noopener noreferrer">' + videoLabel(video) + ' · ' +
    timeLabel(s.seconds) + icon('external') + '</a></dd></div>' : '';
  const keywords = s.keywords?.length ? '<ul class="place-keywords" aria-label="여행 키워드">' +
    s.keywords.map(word => '<li>' + word + '</li>').join('') + '</ul>' : '';
  const story = s.sceneSummary || s.summary;
  main.innerHTML = '<article class="detail-content place-detail">' + journeyMap(s.day, s) +
    '<div class="place-intro"><p class="place-meta">' + sectionLabel(course, s.day) + ' · ' + s.number + (course.byRegion ? '번째 장면' : '번째 방문지') + '</p>' +
    '<div class="place-title"><h1>' + s.name + '</h1>' + (s.kind ? '<span>' + s.kind + '</span>' : '') + '</div></div>' +
    (story ? '<section class="place-story"><h2>영상 속 수길따라님의 여행</h2><p>' + story + '</p>' + keywords + '</section>' : '') +
    '<dl class="place-facts">' + (s.local ? '<div><dt>' + icon('pin') + '스팟명</dt><dd>' + s.local + '</dd></div>' : '') +
    sceneLink + '</dl>' +
    (s.tip ? '<section class="tip-box"><h2>' + icon('tip') + '여행 팁</h2><p>' + s.tip + '</p></section>' : '') +
    (s.visitNote ? '<p class="place-note">' + s.visitNote + '</p>' : '') +
    travelNotes(course.notes?.filter(note => note.stopId === s.id), true) +
    '<div class="place-actions">' + external(mapUrl, mapQuery ? '구글지도로 보기' : '주변 지도 보기', 'action secondary', 'pin') +
    external(videoUrl, hasScene ? '영상 속 장면 보기' : '관련 영상 보기', 'action primary', 'play') + '</div></article>';
}
function showActionMessage(message) {
  bookmarkToast.textContent = message;
  clearTimeout(bookmarkToastTimer);
  bookmarkToastTimer = setTimeout(() => { bookmarkToast.textContent = ''; }, 3000);
}

function toggleCountryBookmark(button) {
  if (!currentCountry) return;
  try {
    const key = countryBookmarkKey(currentCountry);
    const save = !isCountryBookmarked(currentCountry);
    if (save) appStorage.setItem(key, '1');
    else appStorage.removeItem(key);
    button.classList.toggle('is-saved', save);
    button.setAttribute('aria-pressed', String(save));
    button.setAttribute('aria-label', currentCountry.name + ' 나라 북마크 ' + (save ? '해제' : '저장'));
    showActionMessage(save ? '마이페이지에 저장했어요.' : '북마크를 해제했어요.');
  } catch {
    showActionMessage('북마크를 변경하지 못했어요. 다시 시도해 주세요.');
  }
}

function savedTrips() {
  const trips = [];
  for (const key of appStorage.keys()) {
    if (!key.startsWith(tripKeyPrefix)) continue;
    const id = key.slice(tripKeyPrefix.length);
    if (!/^[a-z0-9-]+$/.test(id)) continue;
    let record;
    try {
      record = JSON.parse(appStorage.getItem(key));
    } catch {
      continue;
    }
    const country = allTravelCountries.find(item => item.id === record?.countryId);
    if (!country) continue;
    const cities = Array.isArray(record.cities) ? record.cities :
      [record.arrival, ...(Array.isArray(record.stops) ? record.stops : [])].filter(Boolean);
    trips.push({ ...record, id, country, cities, title: country.name + ' 여행', createdAt: Number(record.createdAt) || 0 });
  }
  return trips.sort((a, b) => b.createdAt - a.createdAt || a.id.localeCompare(b.id));
}

const tripHash = id => '#guide/trip/' + id;

function appendTripPlan(container, trip) {
  if (trip.cities.length) {
    const places = document.createElement('p');
    places.textContent = trip.cities.join(' ');
    container.append(places);
  }
  const schedule = document.createElement('p');
  appendTripSchedule(schedule, trip);
  container.append(schedule);
}

function appendTripSchedule(schedule, trip) {
  const range = trip.departure <= trip.returnDate && formatDateRange(trip.departure, trip.returnDate);
  schedule.textContent = range || '일정 미정';
  if (range) {
    const nights = (Date.parse(trip.returnDate) - Date.parse(trip.departure)) / 86400000;
    const duration = document.createElement('span');
    duration.textContent = nights === 0 ? '당일 여행' : nights + '박 ' + (nights + 1) + '일';
    duration.className = 'guide-trip-duration';
    schedule.append(' ', duration);
  }
}

function tripCover(country) {
  const cover = document.createElement('div');
  cover.className = 'guide-trip-cover';
  cover.setAttribute('aria-hidden', 'true');
  const photo = document.createElement('img');
  photo.alt = '';
  photo.decoding = 'async';
  cover.append(photo);

  const localCovers = { jp: 'assets/series/japan-osaka.jpg', la: 'assets/series/laos.jpg' };
  const fallback = 'assets/departure/terminal.jpg';
  const coverPath = localCovers[country.id];
  const film = country.films[0];
  if (!coverPath && film) {
    photo.addEventListener('error', () => {
      photo.src = fallback;
    }, { once: true });
    photo.src = 'https://i.ytimg.com/vi/' + film.id + '/mqdefault.jpg';
  } else {
    photo.src = coverPath || fallback;
  }
  return cover;
}

function tripCard(trip) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'guide-trip-card';
  link.href = tripHash(trip.id);
  const copy = document.createElement('div');
  copy.className = 'guide-trip-copy';
  const heading = document.createElement('h2');
  heading.textContent = trip.title;
  copy.append(heading);
  appendTripPlan(copy, trip);
  link.append(tripCover(trip.country), copy);
  li.append(link);
  return li;
}

function guideCountryRow(country, bookmarked = false) {
  const mark = bookmarked ? icon('bookmark') : '';
  const suffix = location.hash === '#guide/new' ? '?from=picker' : '';
  return '<li><a href="#guide/new/' + country.id + suffix + '">' +
    mark + '<span>' + country.name + '</span>' + icon('next') + '</a></li>';
}

function updateGuideBookmarks() {
  const section = main.querySelector('.guide-favorites');
  if (!section) return;
  const saved = guideCountries.filter(isCountryBookmarked);
  section.querySelector('ul').innerHTML = saved.map(country => guideCountryRow(country, true)).join('');
  section.querySelector('.guide-empty').hidden = saved.length > 0;
}

function guideIntro() {
  return document.getElementById('guide-intro').content.cloneNode(true);
}

function countryPicker(isAdditional = false) {
  if (isAdditional) header('여행 준비 만들기', '#guide', '내 여행 목록으로 돌아가기');
  main.replaceChildren(document.getElementById('guide-country-picker').content.cloneNode(true));
  const picker = main.querySelector('.guide-picker');
  if (!isAdditional) picker.querySelector('h1').replaceWith(guideIntro());
  const input = picker.querySelector('input');
  const tabs = picker.querySelector('.guide-continents');
  const list = picker.querySelector('.guide-countries');
  const more = picker.querySelector('.guide-more');
  const continents = Object.keys(countryCatalog).filter(id => countryCatalog[id].length);
  let continent = continents[0];
  let expanded = false;

  tabs.innerHTML = continents.map(id => '<button type="button" data-continent="' + id +
    '" aria-controls="guide-countries">' + continentNames[id] + '</button>').join('');

  function showCountries() {
    const query = input.value.trim().toLocaleLowerCase().replace(/\s+/g, '');
    let matches;
    if (query) {
      matches = guideCountries.filter(country => [country.name, ...country.aliases].some(name =>
        name.toLocaleLowerCase().replace(/\s+/g, '').includes(query)));
    } else {
      matches = guideCountries.filter(country => country.continent === continent);
      if (continent === 'asia') {
        const first = ['jp', 'la', 'kz', 'uz'];
        matches = [...first.map(id => matches.find(country => country.id === id)).filter(Boolean),
          ...matches.filter(country => !first.includes(country.id))];
      }
    }
    tabs.hidden = Boolean(query);
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.continent === continent));
    const visible = query || expanded ? matches : matches.slice(0, 4);
    list.innerHTML = visible.map(country => guideCountryRow(country)).join('');
    picker.querySelector('.guide-no-results').textContent = matches.length ? '' : '검색 결과가 없어요. 다른 나라 이름을 입력해 주세요.';
    more.hidden = Boolean(query) || matches.length <= 4;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? '나라 목록 접기' : continentNames[continent] + ' 나라 더 보기';
    picker.querySelector('.guide-favorites').hidden = Boolean(query);
  }

  input.addEventListener('input', showCountries);
  tabs.addEventListener('click', event => {
    const tab = event.target.closest('[data-continent]');
    if (!tab) return;
    continent = tab.dataset.continent;
    expanded = false;
    showCountries();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    showCountries();
    if (expanded) list.children[4].querySelector('a').focus({ preventScroll: true });
  });
  showCountries();
  updateGuideBookmarks();
}

function guidePage() {
  document.title = '가이드 · 수길따라';
  bar.className = '';
  bar.replaceChildren();
  main.innerHTML = '<div class="guide-home">' +
    '<a class="guide-create" href="#guide/new">' +
    '<span aria-hidden="true">＋</span>여행 준비 만들기</a>' +
    '<ul class="guide-trip-list" aria-label="내 여행"></ul><p class="guide-empty" role="status"></p></div>';
  main.firstElementChild.prepend(guideIntro());
  try {
    const trips = savedTrips();
    if (!trips.length) {
      countryPicker();
      return;
    }
    main.querySelector('.guide-trip-list').replaceChildren(...trips.map(tripCard));
  } catch {
    main.querySelector('.guide-empty').textContent = '저장한 여행을 불러오지 못했어요. 브라우저의 저장 설정을 확인해 주세요.';
  }
}

function tripPreparationStage(trip, today = localToday()) {
  const hasSchedule = formatDateRange(trip.departure, trip.returnDate) && trip.departure <= trip.returnDate;
  return !hasSchedule || today < trip.departure ? 'beforeDeparture' : 'afterArrival';
}

const selectedTripStages = new Map();

function setupTripStageSwitcher(trip) {
  const switcher = main.querySelector('.trip-stage-switcher');
  const choices = [...switcher.querySelectorAll('input')];
  const panels = choices.map(choice => main.querySelector('#' + choice.getAttribute('aria-controls')));
  function showStage(stage) {
    choices.forEach((choice, index) => {
      choice.checked = choice.value === stage;
      panels[index].hidden = !choice.checked;
    });
  }
  switcher.addEventListener('change', event => {
    selectedTripStages.set(trip.id, event.target.value);
    showStage(event.target.value);
  });
  showStage(selectedTripStages.get(trip.id) ?? tripPreparationStage(trip));

  const base = tripHash(trip.id);
  main.querySelector('[data-prebook-flight]').href = base + '/flight-estimate';
  main.querySelector('[data-prebook-stay]').href = base + '/stay-estimate';
  const stay = main.querySelector('[data-arrival-stay]');
  stay.href = base + '/stay-confirmation';
  stay.hidden = !trip.stayConfirmation?.name;
}

function setupJapanPreparation(trip) {
  const section = document.getElementById('japan-prep-template').content.firstElementChild.cloneNode(true);
  const adapterAd = document.getElementById('country-japan-power').content.querySelector('.adapter-ad');
  section.querySelector('[data-prep-adapter]').append(adapterAd.cloneNode(true));
  // A heading in this ad sits inside the adapter subsection.
  const adHeading = section.querySelector('.adapter-ad h3');
  const heading = document.createElement('h4');
  heading.textContent = adHeading.textContent;
  adHeading.replaceWith(heading);

  const progress = section.querySelector('progress');
  const total = section.querySelector('output');
  const status = section.querySelector('[role="alert"]');
  const inputs = [...section.querySelectorAll('[data-prep-item]')];
  const groups = [...section.querySelectorAll('.japan-prep-group')].map(group => ({
    count: group.querySelector('.japan-prep-count'),
    inputs: [...group.querySelectorAll('[data-prep-item]')]
  }));
  const key = tripKeyPrefix + trip.id;
  let checks = trip.japanPreparation;

  function showChecks() {
    for (const input of inputs) input.checked = checks?.[input.dataset.prepItem] === true;
    const done = inputs.filter(input => input.checked).length;
    total.value = done + ' / ' + inputs.length;
    progress.value = done;
    for (const group of groups) {
      group.count.textContent = group.inputs.filter(input => input.checked).length + ' / ' + group.inputs.length;
    }
  }

  progress.max = inputs.length;
  showChecks();
  section.addEventListener('change', event => {
    const input = event.target;
    if (!input.matches('[data-prep-item]')) return;
    status.textContent = '';
    try {
      const stored = JSON.parse(appStorage.getItem(key));
      if (stored?.countryId !== 'jp') throw new Error('Trip unavailable');
      const next = { ...stored.japanPreparation, [input.dataset.prepItem]: input.checked };
      appStorage.setItem(key, JSON.stringify({ ...stored, japanPreparation: next }));
      checks = next;
    } catch {
      status.textContent = '체크 상태를 저장하지 못했어요. 다시 시도해 주세요.';
    }
    showChecks();
  });
  main.querySelector('.trip-reservation-menus').after(section);
}

// Example prices in KRW for the prototype, per person, one way from Incheon.
const kansaiFlightExample = ['간사이', 'KIX', 95000, 180000];
const kobeFlightExample = ['고베', 'UKB', 105000, 195000];
const japanFlightExamples = {
  오사카: [kansaiFlightExample, kobeFlightExample],
  도쿄: [['하네다', 'HND', 155000, 260000], ['나리타', 'NRT', 110000, 205000]],
  후쿠오카: [['후쿠오카', 'FUK', 85000, 165000]],
  삿포로: [['신치토세', 'CTS', 140000, 250000]],
  교토: [['간사이', 'KIX', 95000, 180000]],
  나고야: [['주부', 'NGO', 115000, 205000]],
  고베: [kobeFlightExample, kansaiFlightExample],
  나하: [['나하', 'OKA', 125000, 230000]]
};

function setupFlightEstimate(panel, trip) {
  const destinations = trip.cities.map(city => ({
    city,
    airports: trip.country.id === 'jp' && Object.hasOwn(japanFlightExamples, city)
      ? japanFlightExamples[city] : []
  }));
  const first = destinations[0] || { city: trip.country.name, airports: [] };
  const choices = [{ label: first.city + ' 전체', name: first.city, entries: first.airports }];
  const showAirportChoices = destinations.length > 1 || first.airports.length > 1;
  const listedAirports = new Set();
  for (const { city, airports } of showAirportChoices ? destinations : []) {
    for (const airport of airports) {
      const [name, code] = airport;
      if (listedAirports.has(code)) continue;
      listedAirports.add(code);
      const airportLabel = code === 'KIX' || code === 'UKB' ? name + ' (' + code + ')' : name;
      choices.push({ label: name === city || code === 'KIX' || code === 'UKB'
        ? airportLabel : city + ' ' + airportLabel, name, entries: [airport] });
    }
  }
  setupFlightPriceCalendar(panel, trip, choices);
}

function setupFlightPriceCalendar(panel, trip, choices) {
  const title = panel.querySelector('h2');
  const conditions = panel.querySelector('.flight-estimate-conditions');
  const calendar = panel.querySelector('.flight-price-calendar');
  const monthTitle = calendar.querySelector('h3');
  const days = calendar.querySelector('.flight-calendar-days');
  const previous = calendar.querySelector('[data-month="-1"]');
  const chosenDate = panel.querySelector('.flight-estimate-date');
  const price = panel.querySelector('.flight-estimate-price');
  const destinationChips = panel.querySelector('.flight-airport-chips');
  const partnerLink = panel.querySelector('a');
  let selectedChoice = 0;
  const chips = (choices.length > 1 ? choices : []).map(({ label }, index) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = label;
    chip.addEventListener('click', () => {
      selectedChoice = index;
      render();
      chip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    destinationChips.append(chip);
    return chip;
  });
  destinationChips.hidden = !chips.length;
  const today = localToday();
  const initialDate = formatCalendarDate(trip.departure) && trip.departure >= today ? trip.departure : today;
  let selectedDate = initialDate;
  let month = new Date(initialDate.slice(0, 7) + '-01T00:00:00Z');
  const won = new Intl.NumberFormat('ko-KR');

  function render() {
    const { name, entries } = choices[selectedChoice];
    chips.forEach((chip, index) => chip.setAttribute('aria-pressed', String(index === selectedChoice)));
    title.textContent = name + ' 항공권 시세';
    const [airport] = entries;
    conditions.textContent = choices.length === 1 && airport
        ? '인천 → ' + airport[0] + ' 공항 (' + airport[1] + ') · 편도 1인'
        : ['인천 출발', entries.length > 1 && entries.map(([airportName]) => airportName).join('·') + ' 비교',
          '편도 1인'].filter(Boolean).join(' · ');
    calendar.hidden = conditions.hidden = !entries.length;
    const year = month.getUTCFullYear();
    const monthIndex = month.getUTCMonth();
    monthTitle.textContent = year + '년 ' + (monthIndex + 1) + '월';
    previous.disabled = month.toISOString().slice(0, 7) <= today.slice(0, 7);

    const fares = new Map();
    let selectedChoiceFare;
    days.replaceChildren();
    if (entries.length) {
      const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
      for (let day = 1; day <= lastDay; day++) {
        const date = new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);
        if (date < today) continue;
        const best = entries.map(([name, code, min, max]) => {
          const step = (monthIndex * 17 + day * 13 + code.charCodeAt(0)) % 29;
          const amount = Math.round((min + (max - min) * step / 28) / 1000) * 1000;
          return { name, code, amount };
        }).reduce((lowest, fare) => fare.amount < lowest.amount ? fare : lowest);
        fares.set(date, best.amount);
        if (date === selectedDate) selectedChoiceFare = best;
      }
      const lowest = Math.min(...fares.values());
      for (let day = 1; day <= lastDay; day++) {
        const date = new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10);
        const amount = fares.get(date);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.disabled = !amount;
        cell.dataset.date = date;
        if (day === 1) cell.style.gridColumnStart = month.getUTCDay() + 1;
        cell.setAttribute('aria-pressed', String(date === selectedDate));
        cell.textContent = String(day);
        if (amount) {
          const fare = document.createElement('span');
          fare.textContent = amount / 10000;
          cell.append(fare);
          cell.setAttribute('aria-label', formatCalendarDate(date) + ' 출발, 예시 가격 ' + won.format(amount) + '원');
          if (amount === lowest) {
            cell.dataset.lowest = '';
            fare.setAttribute('aria-hidden', 'true');
            const label = document.createElement('span');
            label.textContent = '최저';
            cell.append(label);
            cell.setAttribute('aria-label', cell.getAttribute('aria-label') + ', 이달 최저 예시 가격');
          }
        }
        days.append(cell);
      }
    }
    chosenDate.hidden = !entries.length;
    const departureLabel = selectedDate === today ? '오늘 ' : '';
    const arrivalLabel = entries.length > 1 && selectedChoiceFare
      ? ' · ' + selectedChoiceFare.name + ' 공항 도착' : '';
    chosenDate.textContent = departureLabel + formatCalendarDate(selectedDate) + ' 출발' + arrivalLabel;
    price.textContent = selectedChoiceFare
      ? won.format(selectedChoiceFare.amount) + '원'
      : '이 지역의 예시 가격은 아직 준비 중이에요.';
    const code = selectedChoiceFare?.code;
    partnerLink.href = code
      ? 'https://flight.naver.com/flights/international/ICN:airport-' + code + ':airport-' +
        selectedDate.replaceAll('-', '') + '?adult=1&fareType=Y'
      : 'https://flight.naver.com/';
  }

  calendar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.month) {
      month.setUTCMonth(month.getUTCMonth() + Number(button.dataset.month));
      selectedDate = [today, month.toISOString().slice(0, 10)].sort().at(-1);
      render();
      if (button.disabled) calendar.querySelector('[data-month="1"]').focus();
    } else if (button.dataset.date) {
      selectedDate = button.dataset.date;
      render();
      days.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    }
  });

  render();
}

const japanStaySearch = 'https://hotels.naver.com/accommodation/search/%EC%9D%BC%EB%B3%B8%20%EC%88%99%EC%86%8C/overseas?rateTab=&adultCnt=2&locationId=WOF%3A85632429&sort=RELEVANCE_DESC';

const japaneseStayCatalogs = {
  오사카: { listings: osakaStayListings, locations: osakaStayLocations, area: '오사카부', locationId: 'WOF:85672785' },
  나고야: { listings: nagoyaStayListings, locations: nagoyaStayLocations, area: '나고야' }
};

function naverStayUrl(area, hotelId, locationId) {
  const path = 'https://hotels.naver.com/accommodation/search/' + encodeURIComponent(area) + '/overseas';
  const query = new URLSearchParams({ adultCnt: '2', sort: 'RELEVANCE_DESC' });
  if (locationId) query.set('locationId', locationId);
  return path + (hotelId ? '/' + hotelId : '') + '?' + query;
}

function setupStayEstimate(panel, trip) {
  const cities = trip.cities.length ? trip.cities : [trip.country.name];
  const chips = panel.querySelector('.stay-city-chips');
  const budget = panel.querySelector('.stay-budget');
  const title = panel.querySelector('h2');
  const resultTitle = panel.querySelector('h3');
  const notice = panel.querySelector('.stay-price-notice');
  const list = panel.querySelector('.stay-results-list');
  const link = panel.querySelector('.stay-compare a');
  const won = new Intl.NumberFormat('ko-KR');
  let city = cities[0];

  function render() {
    title.textContent = city + ' 숙소 찾기';
    const catalog = trip.country.id === 'jp' && Object.hasOwn(japaneseStayCatalogs, city)
      ? japaneseStayCatalogs[city] : null;
    budget.hidden = !catalog;
    notice.hidden = !catalog;
    link.href = catalog && city !== '오사카' ? naverStayUrl(catalog.area, null, catalog.locationId)
      : trip.country.id === 'jp' ? japanStaySearch : 'https://hotels.naver.com/';
    list.replaceChildren();
    if (!catalog) {
      resultTitle.textContent = '이 지역의 숙소는 네이버에서 비교할 수 있어요.';
      return;
    }
    const range = budget.querySelector(':checked').value;
    const bounds = { 'under-100': [0, 100000], '100-to-200': [100000, 200000], 'over-200': [200000, Infinity] };
    const [min, max] = bounds[range];
    const matches = catalog.listings.filter(([, , price]) => price >= min && price < max).slice(0, 10);
    resultTitle.textContent = '예산에 맞는 숙소 ' + matches.length + '곳';
    const fragment = document.createDocumentFragment();
    for (const [name, hotelId, price, imagePath, rating, stars, highlight] of matches) {
      const item = document.createElement('li');
      const photo = document.createElement('img');
      const heading = document.createElement('h4');
      const amount = document.createElement('p');
      photo.className = 'stay-room-photo';
      photo.alt = name + ' 숙소 사진';
      photo.loading = 'lazy';
      photo.addEventListener('error', () => { photo.hidden = true; }, { once: true });
      photo.src = imagePath.startsWith('https://') ? imagePath
        : 'https://search.pstatic.net/common/?src=https://xbu-global-phinf.pstatic.net/' +
          imagePath + '&type=f320_240_hotel';
      heading.textContent = name;
      amount.className = 'stay-nightly-price';
      amount.textContent = won.format(price) + '원~ / 1박';
      const details = document.createElement('p');
      details.className = 'stay-listing-details';
      const score = document.createElement('strong');
      if (rating) {
        score.textContent = '평점 ' + rating + '/10';
        details.append(score);
      }
      for (const text of [stars && stars + '성급', highlight].filter(Boolean)) {
        if (details.hasChildNodes()) details.append(' · ');
        details.append(text);
      }
      details.hidden = !details.hasChildNodes();
      const destination = document.createElement('a');
      destination.className = 'stay-listing-link';
      destination.href = naverStayUrl(catalog.area, hotelId, catalog.locationId);
      destination.setAttribute('aria-label', name + ' 네이버 호텔 상세 보기');
      destination.append(heading, details, amount, photo);
      item.append(destination);
      fragment.append(item);
    }
    list.append(fragment);
  }

  if (cities.length > 1) {
    for (const name of cities) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.setAttribute('aria-pressed', String(name === city));
      button.addEventListener('click', () => {
        chips.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        city = name;
        render();
      });
      chips.append(button);
    }
    chips.hidden = false;
  }
  budget.addEventListener('change', render);
  render();
}

function setupFlightConfirmation(page, trip) {
  const estimate = page.querySelector('.flight-confirmation-estimate-link');
  estimate.href = tripHash(trip.id) + '/flight-estimate';
  const heading = page.querySelector('.flight-confirmation-heading');
  const intro = page.querySelector('.flight-confirmation-intro');
  const missingMessage = page.querySelector('.flight-lookup-message');
  const voucher = page.querySelector('#flight-confirmation-voucher');
  const alternative = voucher.closest('details');
  const manual = page.querySelector('#flight-confirmation-manual');
  const flightNumber = manual.elements.flightNumber;
  const submit = manual.querySelector('[type="submit"]');
  const status = manual.querySelector('[role="status"]');
  const summary = page.querySelector('.saved-flight');
  const edit = page.querySelector('.saved-flight-edit');
  const guideOptions = summary.querySelector('.flight-guide-options');
  const routeText = summary.querySelector('.saved-flight-route');
  const savedNumber = trip.flightConfirmation?.flightNumber;
  const savedRoute = trip.flightConfirmation?.route;
  const tripStorageKey = tripKeyPrefix + trip.id;
  let checking = false;
  let manualRevision = 0;

  function updateSubmit() {
    submit.disabled = checking || !flightNumber.value.trim();
  }

  function showEntry({ missing = false, value = '', feedback = '' } = {}) {
    manualRevision++;
    page.classList.remove('flight-confirmation--saved');
    heading.hidden = missing;
    intro.hidden = missing;
    missingMessage.hidden = !missing;
    summary.hidden = true;
    manual.hidden = false;
    alternative.hidden = false;
    alternative.open = missing;
    estimate.hidden = false;
    flightNumber.value = value;
    status.textContent = feedback;
    updateSubmit();
  }

  async function lookupRoute(number) {
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const response = await fetch('https://api.adsbdb.com/v0/callsign/' + encodeURIComponent(number), {
        signal: request.signal, credentials: 'omit', referrerPolicy: 'no-referrer'
      });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('항공편 조회 실패');
      const data = await response.json();
      const { origin, destination } = data.response?.flightroute ?? {};
      const label = airport => {
        const code = airport?.iata_code || airport?.icao_code;
        const name = { ICN: '인천', KIX: '간사이' }[code] ?? airport?.name;
        return code && name ? name + ' ' + code : '';
      };
      const departure = label(origin);
      const arrival = label(destination);
      return departure && arrival ? departure + ' → ' + arrival : null;
    } finally {
      clearTimeout(timeout);
    }
  }

  function showVerifiedFlight(number, route) {
    const [departure = '', arrival = ''] = route.split(' → ');
    const isIncheon = airport => /\b(?:ICN|RKSI)$/.test(airport);
    const direction = isIncheon(departure) ? 'depart' : isIncheon(arrival) ? 'arrive' : '';
    summary.querySelector('.saved-flight-number').textContent = number;
    routeText.textContent = route;
    edit.hidden = false;
    summary.querySelector('.flight-guide-unavailable').hidden = Boolean(direction);
    if (!direction) return;

    const flight = guideOptions.elements.guideFlight;
    flight.value = number;
    guideOptions.elements.direction.value = direction;
    setupFlightGuideOptions(guideOptions, summary.querySelector('#calendar'), {
      flight,
      tripId: trip.id,
      shared: new URLSearchParams(location.search).get('shared'),
      from: 'flight-confirmation'
    });
    guideOptions.hidden = false;
    page.classList.add('flight-confirmation--saved');
  }

  async function checkSavedFlight() {
    heading.hidden = true;
    intro.hidden = true;
    manual.hidden = true;
    alternative.hidden = true;
    estimate.hidden = true;
    edit.hidden = true;
    guideOptions.hidden = true;
    summary.hidden = false;
    if (!isGuideFlightNumber(savedNumber)) {
      showEntry({ missing: true });
      return;
    }
    if (typeof savedRoute === 'string' && savedRoute.trim()) {
      showVerifiedFlight(savedNumber, savedRoute);
      return;
    }
    routeText.textContent = '출발·도착 공항을 조회하고 있어요.';
    let route;
    try {
      route = await lookupRoute(savedNumber);
    } catch {
      showEntry({ value: savedNumber, feedback: '공항 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.' });
      return;
    }
    if (!page.isConnected) return;
    if (!route) {
      showEntry({ missing: true });
      return;
    }
    showVerifiedFlight(savedNumber, route);
    try {
      const stored = JSON.parse(appStorage.getItem(tripStorageKey));
      if (stored?.countryId === trip.country.id && stored.flightConfirmation?.flightNumber === savedNumber
          && !stored.flightConfirmation.route) {
        appStorage.setItem(tripStorageKey, JSON.stringify({
          ...stored,
          flightConfirmation: { ...stored.flightConfirmation, route }
        }));
      }
    } catch {
      // Keep the confirmed route visible if storage is unavailable.
    }
  }

  edit.addEventListener('click', () => {
    showEntry({ value: savedNumber });
    flightNumber.focus();
  });
  voucher.querySelector('[data-focus-flight-number]').addEventListener('click', () => flightNumber.focus());
  flightNumber.addEventListener('input', () => {
    manualRevision++;
    flightNumber.setCustomValidity('');
    status.textContent = '';
    updateSubmit();
  });
  manual.addEventListener('submit', async event => {
    event.preventDefault();
    if (manual.hidden || submit.disabled) return;
    const number = flightNumber.value.replace(/\s/g, '').toUpperCase();
    if (!isGuideFlightNumber(number)) {
      flightNumber.setCustomValidity('편명을 확인해 주세요. 예를 들어 KE721처럼 입력해 주세요.');
      flightNumber.reportValidity();
      return;
    }
    checking = true;
    flightNumber.readOnly = true;
    submit.textContent = '편명 확인 중이에요';
    status.textContent = '';
    updateSubmit();
    let route;
    try {
      route = await lookupRoute(number);
    } catch {
      status.textContent = '공항 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.';
      return;
    } finally {
      checking = false;
      flightNumber.readOnly = false;
      submit.textContent = '편명 확인하기';
      updateSubmit();
    }
    if (!page.isConnected) return;
    if (!route) {
      showEntry({ missing: true });
      return;
    }
    try {
      const stored = JSON.parse(appStorage.getItem(tripStorageKey));
      if (stored?.countryId !== trip.country.id) throw new Error('Trip unavailable');
      appStorage.setItem(tripStorageKey, JSON.stringify({
        ...stored,
        bookings: { ...stored.bookings, flight: 'booked' },
        flightConfirmation: { flightNumber: number, route }
      }));
    } catch {
      status.textContent = '저장하지 못했어요. 다시 눌러 주세요.';
      return;
    }
    location.replace(tripHash(trip.id));
  });

  const voucherStatus = voucher.querySelector('[data-voucher-ocr-status]');
  setupConfirmationFilePicker(voucher, async (file, isPdf, isCurrentFile) => {
    const revision = manualRevision;
    const isCurrent = () => page.isConnected && isCurrentFile();
    voucherStatus.textContent = '예매확인서에서 편명을 읽고 있어요.';
    let result;
    try {
      const { readVoucherFlightNumber } = await import('./flight-voucher-ocr.mjs');
      result = await readVoucherFlightNumber(file, isPdf, isCurrent);
    } catch {
      if (isCurrent()) voucherStatus.textContent = '파일을 읽지 못했어요. 다른 사진이나 PDF를 선택하거나 편명을 직접 입력해 주세요.';
      return;
    }
    if (!isCurrent()) return;
    if (!result.number) {
      voucherStatus.textContent = result.ambiguous
        ? '편명이 여러 개 보여요. 안내받을 항공편의 편명을 직접 입력해 주세요.'
        : '편명을 읽지 못했어요. 다른 사진이나 PDF를 선택하거나 편명을 직접 입력해 주세요.';
      return;
    }
    if (checking || revision !== manualRevision) {
      voucherStatus.textContent = '파일에서 읽은 편명은 ' + result.number + '예요. 입력한 편명과 비교해 주세요.';
      return;
    }
    flightNumber.value = result.number;
    flightNumber.dispatchEvent(new Event('input', { bubbles: true }));
    voucherStatus.textContent = '파일에서 읽은 편명은 ' + result.number + '예요.';
    status.textContent = '예매확인서와 편명이 같은지 살펴보고 편명 확인하기를 눌러 주세요.';
    if (page.contains(document.activeElement) && !manual.contains(document.activeElement)) flightNumber.focus();
  });
  if (savedNumber) checkSavedFlight();
  else updateSubmit();
}

function setupConfirmationFilePicker(voucher, onFileSelected) {
  const input = voucher.querySelector('input[type="file"]');
  const selection = voucher.querySelector('.flight-confirmation-selection');
  const filename = voucher.querySelector('.flight-confirmation-filename');
  const preview = voucher.querySelector('img');
  const label = voucher.querySelector('.flight-confirmation-picker span');
  const error = voucher.querySelector('[role="alert"]');
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    const isImage = file.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name);
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isImage && !isPdf) {
      error.textContent = '사진이나 PDF 파일을 선택해 주세요.';
      error.hidden = false;
      input.value = '';
      return;
    }
    error.hidden = true;
    selection.hidden = false;
    filename.textContent = file.name + ' 선택됨';
    label.textContent = '다른 파일 선택하기';
    preview.hidden = true;
    preview.removeAttribute('src');
    onFileSelected?.(file, isPdf, () => input.files[0] === file);
    if (!isImage) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (input.files[0] === file) preview.src = reader.result;
    });
    reader.readAsDataURL(file);
  });
  preview.addEventListener('load', () => { preview.hidden = false; });
  preview.addEventListener('error', () => { preview.hidden = true; });
}

function normalizeStayName(name) {
  return name.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').normalize('NFC')
    .replace(/[^\p{L}\p{N}]/gu, '');
}

function stayNameRank(displayName, query) {
  const name = normalizeStayName(displayName);
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  const words = displayName.normalize('NFKC').split(/[^\p{L}\p{N}\p{M}]+/u);
  if (words.some(word => normalizeStayName(word).startsWith(query))) return 2;
  if (name.includes(query)) return 3;
  if (query.length >= 3 && name.length >= query.length) {
    for (let start = 0; start + query.length <= name.length; start++) {
      let differences = 0;
      for (let index = 0; index < query.length && differences < 2; index++) {
        if (name[start + index] !== query[index]) differences++;
      }
      if (differences === 1) return 4;
    }
  }
  return Infinity;
}

function setupStayConfirmation(page, trip) {
  const form = page.querySelector('form');
  const name = form.elements.stayName;
  const status = form.querySelector('.flight-confirmation-save-status');
  const searchStatus = form.querySelector('.stay-name-search-status');
  const options = form.querySelector('.stay-name-options');
  const selectedAddress = form.querySelector('.stay-selected-address');
  const regionalLocations = regionalStayLocations[trip.country.id];
  const hotels = trip.cities.flatMap(city => {
    const catalog = trip.country.id === 'jp' && Object.hasOwn(japaneseStayCatalogs, city)
      ? japaneseStayCatalogs[city] : null;
    if (!catalog) return regionalLocations && Object.hasOwn(regionalLocations, city) ? regionalLocations[city] : [];
    return catalog.listings.flatMap(([hotelName, hotelId]) => {
      const location = catalog.locations[hotelId];
      if (!location) return [];
      const [englishName, address] = location;
      return [{ name: hotelName, hotelId, englishName, address: address + ', ' + city + ', 일본' }];
    });
  });
  if (hotels.length) name.placeholder = '예. ' + hotels[0].name;
  const savedStay = trip.stayConfirmation;
  let selected = savedStay && hotels.find(hotel => hotel.hotelId
    ? hotel.hotelId === savedStay.hotelId
    : hotel.name === savedStay.name && hotel.address === savedStay.address);
  const fallback = form.querySelector('[data-stay-search-fallback]');
  const searchArea = [trip.country.name, trip.cities[0]].filter(Boolean).join(' ');
  fallback.href = trip.country.id === 'kr' ? 'https://hotels.naver.com/' : naverStayUrl(searchArea);
  const voucher = page.querySelector('#stay-confirmation-voucher');
  page.querySelector('[data-stay-estimate]').href = tripHash(trip.id) + '/stay-estimate';
  name.value = selected?.name || trip.stayConfirmation?.name || '';

  function showSelectedAddress() {
    selectedAddress.hidden = !selected;
    selectedAddress.textContent = selected ? '주소 ' + selected.address : '';
  }

  function showSuggestions() {
    options.replaceChildren();
    const query = normalizeStayName(name.value);
    const matches = !query ? [] : hotels
      .map(hotel => ({ hotel, rank: Math.min(stayNameRank(hotel.name, query),
        stayNameRank(hotel.englishName, query)) }))
      .filter(match => Number.isFinite(match.rank))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 4);
    options.hidden = !matches.length;
    searchStatus.textContent = query && !matches.length ? '이 목록에서 일치하는 숙소를 찾지 못했어요.' : '';
    fallback.hidden = !query || Boolean(matches.length);
    for (const { hotel } of matches) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const title = document.createElement('strong');
      const address = document.createElement('span');
      button.type = 'button';
      title.textContent = hotel.name;
      address.textContent = hotel.address;
      button.append(title, address);
      button.addEventListener('click', () => {
        selected = hotel;
        name.value = hotel.name;
        name.setCustomValidity('');
        options.hidden = true;
        searchStatus.textContent = '';
        fallback.hidden = true;
        showSelectedAddress();
        form.querySelector('[type="submit"]').focus();
      });
      item.append(button);
      options.append(item);
    }
  }

  showSelectedAddress();
  if (!hotels.length) {
    searchStatus.textContent = '이 지역은 네이버에서 숙소를 찾을 수 있어요.';
    fallback.hidden = false;
  } else if (name.value && !selected) showSuggestions();

  voucher.querySelector('[data-focus-stay-name]').addEventListener('click', () => name.focus());
  setupConfirmationFilePicker(voucher);

  name.addEventListener('input', () => {
    selected = undefined;
    showSelectedAddress();
    if (hotels.length) showSuggestions();
    name.setCustomValidity('');
    status.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!selected) {
      name.setCustomValidity(hotels.length ? '아래 검색 결과에서 예약한 숙소를 골라 주세요.'
        : '이 여행 지역의 숙소 검색은 아직 준비 중이에요.');
      name.reportValidity();
      return;
    }
    try {
      const key = tripKeyPrefix + trip.id;
      const stored = JSON.parse(appStorage.getItem(key));
      if (stored?.countryId !== trip.country.id) throw new Error('Trip unavailable');
      appStorage.setItem(key, JSON.stringify({
        ...stored,
        bookings: { ...stored.bookings, stay: 'booked' },
        stayConfirmation: selected
      }));
    } catch {
      status.textContent = '저장하지 못했어요. 다시 눌러 주세요.';
      return;
    }
    location.replace(tripHash(trip.id));
  });
}

function setupTripBookings(section, trip) {
  const flightBooking = section.querySelector('.trip-flight-booking');
  const stayBooking = section.querySelector('.trip-stay-booking');
  const basics = section.closest('.trip-basics');
  const registeredFlightNumber = trip.flightConfirmation?.flightNumber;
  const registeredStayName = trip.stayConfirmation?.name;
  const menus = basics.parentElement.querySelector('.trip-reservation-menus');
  const flightMenu = menus.querySelector('[data-reservation="flight"]');
  const stayMenu = menus.querySelector('[data-reservation="stay"]');
  flightMenu.href = tripHash(trip.id) + '/flight-confirmation';
  stayMenu.href = tripHash(trip.id) + '/stay-confirmation';
  let answers = { ...trip.bookings };
  if (registeredFlightNumber && !answers.flight) answers.flight = 'booked';
  if (registeredStayName && !answers.stay) answers.stay = 'booked';
  const bookingPage = input => {
    if (input.name === 'flight') return input.value === 'pending' ? '/flight-estimate' : '/flight-confirmation';
    return input.name === 'stay' ? (input.value === 'pending' ? '/stay-estimate' : '/stay-confirmation') : '';
  };
  const openBookingPage = input => {
    const page = bookingPage(input);
    if (page) location.hash = tripHash(trip.id) + page;
  };
  for (const input of section.querySelectorAll('.booking-options input')) {
    input.addEventListener('click', () => {
      if (answers[input.name] === input.value) openBookingPage(input);
    });
  }

  function showAnswers() {
    flightBooking.hidden = answers.flight === 'booked' && Boolean(registeredFlightNumber);
    stayBooking.hidden = answers.stay === 'booked' && Boolean(registeredStayName);
    basics.hidden = flightBooking.hidden && stayBooking.hidden;
    flightMenu.hidden = !flightBooking.hidden;
    stayMenu.hidden = !stayBooking.hidden;
    menus.hidden = flightMenu.hidden && stayMenu.hidden;
    for (const input of section.querySelectorAll('.booking-options input')) {
      input.checked = answers?.[input.name] === input.value;
    }
  }
  showAnswers();
  section.addEventListener('change', event => {
    const input = event.target;
    if (!input.matches('.booking-options input')) return;
    const status = section.querySelector('[role="alert"]');
    try {
      const key = tripKeyPrefix + trip.id;
      const stored = JSON.parse(appStorage.getItem(key));
      if (stored?.countryId !== trip.country.id) {
        showAnswers();
        status.textContent = '이 여행을 찾을 수 없어요. 여행 목록에서 다시 확인해 주세요.';
        return;
      }
      const bookings = { ...stored.bookings, [input.name]: input.value };
      appStorage.setItem(key, JSON.stringify({ ...stored, bookings }));
      answers = bookings;
      status.textContent = '';
      openBookingPage(input);
    } catch {
      status.textContent = '선택을 저장하지 못했어요. 다시 눌러 주세요.';
    }
    showAnswers();
  });
}

function setupVisitJapanHelper(trip) {
  const trigger = main.querySelector('[data-visit-japan]');
  const dialog = main.querySelector('#visit-japan-dialog');
  const fields = dialog.querySelector('.visit-japan-fields');
  const status = dialog.querySelector('[role="status"]');
  const manualCopy = dialog.querySelector('textarea');
  const stay = trip.stayConfirmation;
  const flightNumber = trip.flightConfirmation?.flightNumber;
  const stayName = stay?.englishName || stay?.name;
  const rows = [
    ['편명', flightNumber],
    ['숙소명', stayName],
    ['숙소 우편번호', stay?.postalCode],
    ['숙소 주소', stay?.address],
    ['숙소 전화번호', stay?.phone]
  ];
  const missing = rows.filter(([, value]) => !value).map(([label]) => label);
  if (missing.length) {
    const note = dialog.querySelector('.visit-japan-missing');
    note.hidden = false;
    note.textContent = '저장된 정보가 없는 항목은 예약 확인서에서 확인해 주세요. (' + missing.join(', ') + ')';
  }

  for (const [label, value] of rows) {
    if (!value) continue;
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    const text = document.createElement('span');
    const copy = document.createElement('button');
    term.textContent = label;
    text.textContent = value;
    copy.type = 'button';
    copy.textContent = '복사';
    copy.setAttribute('aria-label', label + ' 복사');
    copy.addEventListener('click', async () => {
      status.textContent = '';
      manualCopy.hidden = true;
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(value);
        } else {
          // LAN previews use HTTP, where the Clipboard API may be unavailable.
          manualCopy.hidden = false;
          manualCopy.value = value;
          manualCopy.select();
          if (!document.execCommand('copy')) throw new Error('Copy unavailable');
          copy.focus();
        }
        manualCopy.hidden = true;
        status.textContent = label + ' 복사 완료';
      } catch {
        manualCopy.hidden = false;
        manualCopy.value = value;
        manualCopy.select();
        status.textContent = '선택된 내용을 직접 복사해 주세요.';
      }
    });
    detail.append(text, copy);
    row.append(term, detail);
    fields.append(row);
  }
  trigger.hidden = false;
  trigger.insertAdjacentHTML('beforeend', icon('next'));
  trigger.addEventListener('click', () => {
    manualCopy.hidden = true;
    status.textContent = '';
    dialog.showModal();
    dialog.scrollTop = 0;
  });
}

function setupTripActions(trip) {
  const actions = document.getElementById('trip-actions').content.cloneNode(true);
  const menu = actions.querySelector('details');
  menu.querySelector('a').href = tripHash(trip.id) + '/edit';
  const dialog = main.querySelector('.trip-delete-dialog');
  dialog.querySelector('h2').textContent = trip.title + '을 삭제할까요?';
  appendTripPlan(dialog.querySelector('#trip-delete-plan'), trip);
  const status = dialog.querySelector('[role="alert"]');
  menu.querySelector('button').addEventListener('click', () => {
    menu.open = false;
    status.textContent = '';
    dialog.showModal();
  });
  dialog.addEventListener('close', () => menu.querySelector('summary').focus());
  dialog.querySelector('[data-confirm-delete]').addEventListener('click', () => {
    try {
      appStorage.removeItem(tripKeyPrefix + trip.id);
    } catch {
      status.textContent = '여행을 삭제하지 못했어요. 다시 시도해 주세요.';
      return;
    }
    dialog.close();
    location.replace('#guide');
  });
  bar.querySelector('.bar-label').hidden = true;
  bar.append(actions);
}

function tripDetail(id, subpage) {
  const showEstimate = subpage === '/flight-estimate';
  const showConfirmation = subpage === '/flight-confirmation';
  const showStayEstimate = subpage === '/stay-estimate';
  const showStayConfirmation = subpage === '/stay-confirmation';
  const subpageTitles = {
    '/flight-estimate': '항공권 시세',
    '/flight-confirmation': '항공권',
    '/stay-estimate': '숙소 시세',
    '/stay-confirmation': '숙소 등록'
  };
  if (subpageTitles[subpage]) {
    header(subpageTitles[subpage], tripHash(id), '기본준비로 돌아가기', { pageHeading: true });
  } else header('여행 준비', '#guide', '내 여행 목록으로 돌아가기');
  let trip;
  try {
    trip = savedTrips().find(item => item.id === id);
  } catch {
    // Keep the route back to the collection available if storage is blocked.
  }
  if (!trip) {
    main.innerHTML = '<article class="guide-home"><p>저장된 여행을 찾을 수 없어요.</p><a class="trip-ready-primary" href="#guide">내 여행 목록 보기</a></article>';
    return;
  }
  if (showEstimate) {
    main.replaceChildren(document.getElementById('trip-price-estimate-page').content.cloneNode(true));
    setupFlightEstimate(main.querySelector('.flight-estimate'), trip);
    return;
  }
  if (showStayEstimate) {
    main.replaceChildren(document.getElementById('stay-estimate-page').content.cloneNode(true));
    setupStayEstimate(main.querySelector('.stay-estimate'), trip);
    return;
  }
  if (showStayConfirmation) {
    main.replaceChildren(document.getElementById('stay-confirmation-page').content.cloneNode(true));
    setupStayConfirmation(main.querySelector('.flight-confirmation'), trip);
    return;
  }
  if (showConfirmation) {
    main.replaceChildren(document.getElementById('flight-confirmation-page').content.cloneNode(true));
    setupFlightConfirmation(main.querySelector('.flight-confirmation'), trip);
    return;
  }
  if (subpage === '/edit') {
    tripSetupPage(trip.country, tripHash(id), trip);
    return;
  }
  document.title = trip.title + ' · 수길따라';
  main.replaceChildren(document.getElementById('trip-detail-page').content.cloneNode(true));
  setupTripActions(trip);
  const overview = main.querySelector('.trip-overview');
  const title = overview.querySelector('.trip-title-button');
  title.innerHTML = countryFlag(trip.country);
  title.append(trip.title);
  title.insertAdjacentHTML('beforeend', icon('next'));
  title.setAttribute('aria-label', trip.title + ' 기본 정보 보기');
  function openTripInfo() {
    fillCountryBasics(tripInfoSheet, trip.country);
    tripInfoSheet.showModal();
    tripInfoSheet.querySelector('.country-basics-scroll').scrollTop = 0;
    tripInfoSheet.querySelector('.country-basics-chips').scrollLeft = 0;
  }
  title.addEventListener('click', openTripInfo);
  const arrivalBasics = main.querySelector('[data-arrival-basics]');
  arrivalBasics.addEventListener('click', openTripInfo);
  appendTripPlan(overview, trip);
  setupTripBookings(main.querySelector('.trip-bookings'), trip);
  if (trip.country.id === 'jp') {
    setupJapanPreparation(trip);
    setupVisitJapanHelper(trip);
  }
  setupTripStageSwitcher(trip);
  for (const link of main.querySelectorAll('.guide-tools a[href="packing.html"]')) {
    link.search = new URLSearchParams({ trip: id }).toString();
  }
  for (const link of main.querySelectorAll('.guide-tools a, .trip-stage-links button')) {
    link.insertAdjacentHTML('beforeend', icon('next'));
  }
}

document.addEventListener('click', event => {
  const menu = bar.querySelector('.trip-actions[open]');
  if (menu && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = bar.querySelector('.trip-actions[open]');
  if (menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

function render() {
  if (new URLSearchParams(location.search).get('guide') !== 'legacy' && /^#guide(?:\/|\?|$)/.test(location.hash)) return;
  leaveEpisodeView();
  if (tripInfoSheet.open) tripInfoSheet.close();
  if (videoSheet.open) videoSheet.close();
  const hash = location.hash;
  const aliases = { '#flights': 'flights.html', '#my': 'mypage.html', '#packing': 'packing.html', '#community': 'community.html#/' };
  if (aliases[hash]) { location.replace(aliases[hash]); return; }
  const split = hash.indexOf('?');
  const path = split < 0 ? hash : hash.slice(0, split);
  const params = new URLSearchParams(split < 0 ? '' : hash.slice(split + 1));
  const query = params.get('q');
  const continent = params.get('continent');
  const oldContinent = selectedContinent;
  selectedContinent = Object.hasOwn(countriesByContinent, continent) && countriesByContinent[continent].length ? continent : 'all';
  const countryRoute = /^#country\/([a-z]{2})(\/.*)?$/.exec(path);
  const setupRoute = /^#guide\/new\/([a-z]{2})$/.exec(path);
  const setupCountry = setupRoute && guideCountries.find(item => item.id === setupRoute[1]);
  const tripRoute = /^#guide\/trip\/([a-z0-9-]+)(\/edit|\/flight-estimate|\/flight-confirmation|\/stay-estimate|\/stay-confirmation)?$/.exec(path);
  const country = countryRoute && travelCountries.find(item => item.id === countryRoute[1]);
  currentCountry = country;
  fromBookmarks = Boolean(country && params.get('from') === 'bookmarks');
  const laosGroupMatch = country?.id === 'la' && /^\/trip\/([a-z-]+)$/.exec(countryRoute[2] || '');
  const laosGroup = laosGroupMatch && laosTravelGroups.find(item => item.id === laosGroupMatch[1]);
  const laosEpisodeMatch = country?.id === 'la' && /^\/trip\/([a-z-]+)\/video\/([1-9]\d*)$/.exec(countryRoute[2] || '');
  const laosEpisodeGroup = laosEpisodeMatch && laosTravelGroups.find(item => item.id === laosEpisodeMatch[1]);
  const laosEpisode = laosEpisodeGroup ? laosEpisodeGroup.episodes[Number(laosEpisodeMatch[2]) - 1] : null;
  const japanGroupMatch = country?.id === 'jp' && /^\/trip\/([a-z-]+)$/.exec(countryRoute[2] || '');
  const japanGroup = japanGroupMatch && japanTravelGroups.find(item => item.id === japanGroupMatch[1]);
  const notionGroupMatch = country && /^\/trip\/([a-z-]+)(?:\/video\/([1-9]\d*))?$/.exec(countryRoute[2] || '');
  const notionGroup = notionGroupMatch && notionTravelGroups.find(item =>
    item.countryId === country.id && item.id === notionGroupMatch[1]);
  const notionVideoIndex = notionGroupMatch?.[2] ? Number(notionGroupMatch[2]) - 1 : -1;
  const notionVideo = notionGroup?.videos[notionVideoIndex];
  const countryCourses = country ? travelCourses.filter(item => item.countryId === country.id) : [];
  const series = travelSeries.find(item => path === '#series/' + item.id);
  const coursePath = country ? countryRoute[2] : path.startsWith('#course/') && path.slice('#course'.length);
  const match = /^\/([a-z-]+)\/(all|[1-9]\d*)(?:\/([a-z0-9-]+))?$/.exec(coursePath || '');
  const visit = /^#visit\/(?:([a-z-]+)\/)?([a-z0-9-]+)$/.exec(path);
  const matchedCourse = match && (country ? countryCourses : travelCourses).find(item =>
    item.id === match[1] && (match[2] === 'all' || Number(match[2]) <= item.sections.length));
  const filter = matchedCourse ? match[2] : 'all';
  course = matchedCourse || countryCourses[0] || (visit && travelCourses.find(item =>
    visit[1] ? item.id === visit[1] : item.visits.some(stop => stop.id === visit[2])));
  const stopId = visit?.[2] || (matchedCourse && match[3]);
  const stop = stopId && course?.visits.find(p => p.id === stopId && (filter === 'all' || String(p.day) === filter));
  const view = stop ? 'place' : notionVideo ? 'notion-video' : notionGroup ? 'notion-trip' : laosEpisode ? 'laos-episode' : laosGroup ? 'laos-trip' : japanGroup ? 'japan-trip' : country ? 'country' : matchedCourse ? 'course' : series ? 'series' :
    setupCountry ? 'setup' : path === '#guide/new' ? 'picker' : tripRoute ? (tripRoute[2] && tripRoute[2] !== '/edit' ? tripRoute[2].slice(1) : 'trip') : path === '#guide' ? 'guide' : path === '#search' ? 'search' : 'home';
  directPlace = Boolean(visit && stop);
  searchOrigin = country || series || course ? query : null;
  countryOrigin = course && travelCountries.find(item => item.id === params.get('country') && item.id === course.countryId);
  if (previousView === 'home' && view !== 'home') lastHomeScroll = { continent: oldContinent, top: main.scrollTop };
  seriesOrigin = course && travelSeries.find(item => item.id === params.get('series') && item.id === course.series);
  appNav.hidden = view !== 'home' && view !== 'guide';
  if (!appNav.hidden) {
    appNav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    appNav.querySelector(view === 'guide' ? 'a:nth-child(2)' : 'a[href="#home"]').setAttribute('aria-current', 'page');
  }
  clearTimeout(bookmarkToastTimer);
  bookmarkToast.textContent = '';
  const returning = previousView === 'place' && course && (view === 'country' || view === 'course') && returnPlace;
  if (stop && (previousView === 'country' || previousView === 'course')) {
    const link = document.activeElement?.closest('.stop-row');
    itineraryPosition = { hash: routeHash(filter), top: main.scrollTop, linkId: link?.id || 'row-' + stop.id };
  }
  if (stop) {
    returnPlace = stop.id;
    placeDetail(stop, directPlace ? String(stop.day) : filter);
  } else if (view === 'course') {
    courseDetail(filter);
  } else if (notionVideo) {
    notionVideoDetail(notionGroup, notionVideoIndex, params.get('scene'));
  } else if (notionGroup) {
    notionGroupDetail(notionGroup);
  } else if (laosEpisode) {
    const savedSpotBack = fromBookmarks && params.has('scene');
    const episodeIndex = Number(laosEpisodeMatch[2]) - 1;
    const followingEpisode = laosEpisodeGroup.episodes[episodeIndex + 1];
    header('여행 안내', savedSpotBack ? 'my-settings.html#bookmarks' : laosGroupHash(laosEpisodeGroup),
      savedSpotBack ? '북마크한 여행지로 돌아가기' : '영상 목록으로 돌아가기', { pageHeading: true });
    bar.classList.add('episode-app-bar');
    renderEpisodeView({ main, video: laosEpisode, index: episodeIndex,
      back: laosGroupHash(laosEpisodeGroup), icon, timeLabel, storage: appStorage, initialSceneId: params.get('scene'),
      example: laosEpisode.example,
      footerNote: '영상은 촬영 당시 모습이에요. 가격과 이동 시간은 출발 전에 다시 확인해 주세요.',
      nextVideo: followingEpisode ? { href: followingEpisode.scenes?.length
        ? laosEpisodeHash(laosEpisodeGroup, episodeIndex + 1) : youtubeUrl(followingEpisode),
        external: !followingEpisode.scenes?.length, number: episodeIndex + 2, title: followingEpisode.title } : null });
  } else if (laosGroup) {
    laosGroupDetail(laosGroup);
  } else if (japanGroup) {
    japanGroupDetail(japanGroup, params);
  } else if (country) {
    countryDetail(country, countryCourses, filter);
  } else if (series) {
    seriesDetail(series);
  } else if (view === 'search') {
    searchPage(query || '');
  } else if (view === 'picker') {
    countryPicker(true);
  } else if (view === 'setup') {
    const parent = params.get('from') === 'course' ? '#country/' + setupCountry.id :
      params.get('from') === 'picker' ? '#guide/new' : '#guide';
    tripSetupPage(setupCountry, parent);
  } else if (view === 'guide') {
    guidePage();
  } else if (tripRoute) {
    tripDetail(tripRoute[1], tripRoute[2]);
  } else {
    returnPlace = '';
    home();
  }
  main.scrollTop = view === 'home' && previousView !== 'home' && lastHomeScroll.continent === selectedContinent ? lastHomeScroll.top : 0;
  updateHomeHeader();
  if (view === 'search' && document.documentElement.hasAttribute('data-keyboard-focus')) {
    main.querySelector('input').focus({ preventScroll: true });
  } else if (view === 'home' && previousView === 'search') {
    document.querySelector('#open-course-search').focus({ preventScroll: true });
  } else if (view === 'home' && previousView === 'country') {
    document.getElementById('country-' + previousCountry)?.focus({ preventScroll: true });
  } else if (view === 'home' && previousView === 'home') {
    main.querySelector('.continent-chips [aria-current]')?.focus({ preventScroll: true });
  } else if (returning) {
    if (itineraryPosition?.hash === routeHash(filter)) {
      main.scrollTop = itineraryPosition.top;
      document.getElementById(itineraryPosition.linkId)?.focus({ preventScroll: true });
    } else {
      const row = document.getElementById('row-' + returnPlace);
      row?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: 'nearest' });
    }
    itineraryPosition = null;
  } else if ((view === 'course' || view === 'country') && previousView === view) {
    main.querySelector('.day-chips [aria-current]')?.focus({ preventScroll: true });
  } else if (view === 'trip' && !tripRoute[2] && ['stay-estimate', 'stay-confirmation'].includes(previousView)) {
    const answer = previousView === 'stay-estimate' ? 'pending' : 'booked';
    const option = main.querySelector('.trip-stay-booking:not([hidden]) [name="stay"][value="' + answer + '"]');
    const menu = main.querySelector('[data-reservation="stay"]:not([hidden])');
    (option || menu || main.querySelector('.trip-basics:not([hidden]) > summary') || main).focus();
  } else if (view === 'trip' && !tripRoute[2] && ['flight-estimate', 'flight-confirmation'].includes(previousView)) {
    const answer = previousView === 'flight-estimate' ? 'pending' : 'booked';
    const option = main.querySelector('.trip-flight-booking:not([hidden]) [name="flight"][value="' + answer + '"]');
    const menu = main.querySelector('[data-reservation="flight"]:not([hidden])');
    (option || menu || main.querySelector('.trip-basics:not([hidden]) > summary') || main).focus();
  } else if (previousView) {
    main.focus({ preventScroll: true });
  }
  previousCountry = country?.id;
  previousView = view;
}
// A day switch changes the filter within the same screen. Back should skip past filter changes.
main.addEventListener('click', e => {
  const summaryControl = e.target.closest('.notion-video-summary__more');
  if (summaryControl) {
    const summary = summaryControl.closest('.notion-video-summary');
    if (summary.classList.contains('is-expandable')) {
      const expanded = summary.classList.toggle('is-expanded');
      const button = summary.querySelector('.notion-video-summary__more');
      button.textContent = expanded ? '접기' : '더보기';
      button.setAttribute('aria-expanded', String(expanded));
    }
    return;
  }
  const dayLink = e.target.closest('.day-chips a');
  if (dayLink && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    returnPlace = '';
    try {
      history.replaceState(history.state, '', dayLink.hash);
      render();
    } catch {
      location.hash = dayLink.hash;
    }
  }
});
window.addEventListener('resize', syncNotionVideoSummaries);
window.addEventListener('hashchange', render);
window.addEventListener('before-preview-sync', event => {
  if (location.hash.endsWith('/edit')) event.preventDefault();
});
window.addEventListener('storage', event => {
  const detail = /^#guide\/trip\/([a-z0-9-]+)$/.exec(location.hash);
  if (detail && event.key === tripKeyPrefix + detail[1]) {
    if (event.newValue === null) location.replace('#guide');
    else tripDetail(detail[1]);
    return;
  }
  if (currentCountry && event.key === countryBookmarkKey(currentCountry)) {
    const saved = isCountryBookmarked(currentCountry);
    const button = bar.querySelector('.country-bookmark');
    if (button) {
      button.classList.toggle('is-saved', saved);
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', currentCountry.name + ' 나라 북마크 ' + (saved ? '해제' : '저장'));
    }
  }
  if (new URLSearchParams(location.search).get('guide') !== 'legacy') return;
  if (location.hash !== '#guide' && location.hash !== '#guide/new') return;
  if (location.hash === '#guide' && (!event.key || event.key.startsWith(tripKeyPrefix))) guidePage();
  else if (!event.key || event.key.startsWith('sugilddara.bookmarks.country.')) updateGuideBookmarks();
});
render();
