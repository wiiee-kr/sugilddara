let episodePlayer = null;
let episodeClock = null;
let episodeGeneration = 0;
let episodeMapResizeObserver = null;

function leaveEpisodeView() {
  episodeGeneration++;
  clearInterval(episodeClock);
  episodeClock = null;
  if (episodePlayer?.destroy) episodePlayer.destroy();
  episodePlayer = null;
  episodeMapResizeObserver?.disconnect();
  episodeMapResizeObserver = null;
}

function episodeMapProjection([latitude, longitude], zoom) {
  const scale = 256 * 2 ** zoom;
  const radians = latitude * Math.PI / 180;
  return [
    (longitude + 180) / 360 * scale,
    (1 - Math.log(Math.tan(radians) + 1 / Math.cos(radians)) / Math.PI) / 2 * scale
  ];
}

function episodeMapCenter(points) {
  const latitudes = points.map(point => point[0]);
  const longitudes = points.map(point => point[1]);
  return [(Math.min(...latitudes) + Math.max(...latitudes)) / 2,
    (Math.min(...longitudes) + Math.max(...longitudes)) / 2];
}

function renderEpisodeView({ main, video, index, back, icon, timeLabel, storage, initialSceneId, pageTitle, intro, example, footerNote, nextVideo }) {
  leaveEpisodeView();
  const generation = episodeGeneration;
  const scenes = video.scenes?.length ? video.scenes : [{
    id: 'start', number: 1, title: video.region + ' 영상 시작', kind: '영상', seconds: 0,
    description: '영상을 재생하며 여행 장면을 살펴보세요.', mapQuery: video.region + ' Laos'
  }];
  const key = scene => 'sugilddara.bookmarks.scene.' + video.id + '.' + scene.id;
  const initialSceneIndex = scenes.findIndex(scene => scene.id === initialSceneId);
  let active = Math.max(0, initialSceneIndex);
  let mapOpen = false;
  let pendingSeek = null;
  let playerReady = false;
  const cards = scenes.map((scene, position) => {
    const saved = storage.getItem(key(scene)) === '1';
    return '<section class="episode-scene' + (position === active ? ' is-active' : '') + '" id="episode-scene-' + scene.id + '" data-scene="' + position + '" aria-label="' + scene.title + '">' +
      '<div class="episode-scene__heading"><span class="episode-scene__number"><span>' + scene.number + '</span></span><h2>' + scene.title + '</h2>' +
      '<button type="button" class="episode-bookmark' + (saved ? ' is-saved' : '') + '" data-bookmark="' + position + '" aria-label="' + scene.title + ' 북마크 ' + (saved ? '해제' : '저장') + '" aria-pressed="' + saved + '"></button></div>' +
      '<div class="episode-scene__meta"><span>' + scene.kind + '</span><button type="button" class="episode-time" data-seek="' + position + '" aria-label="' + scene.title + ' 영상 ' + timeLabel(scene.seconds) + '부터 재생">▶ ' + timeLabel(scene.seconds) + '</button></div>' +
      '<p class="episode-scene__description">' + scene.description + '</p>' +
      (scene.facts?.length ? '<dl class="episode-scene__facts">' + scene.facts.map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('') + '</dl>' : '') +
      '</section>';
  }).join('');
  const exampleSection = example ? '<section class="episode-example"><h2>그대로 따라가는 하루 예시 · ' + example.title + '</h2><ol>' +
    example.stops.map((stop, position) => '<li>' + stop + (example.transit?.[position] ? '<span class="episode-example__transit">다음 장소까지 ' + example.transit[position] + '</span>' : '') + '</li>').join('') + '</ol><p>' + example.note + '</p></section>' : '';
  main.innerHTML = '<article class="episode-page"><div class="episode-header"><p>' + Math.floor(video.durationSeconds / 60) + '분 ' + video.durationSeconds % 60 + '초 <span>·</span> ' + (video.sceneCountLabel || '안내 장소') + ' ' + scenes.length + (video.sceneCountLabel ? '개' : '곳') + '</p><h1>' + (pageTitle || video.title) + '</h1>' +
    (intro ? '<p class="episode-header__intro">' + intro + '</p>' : '') + '</div>' +
    '<div class="episode-sticky"><div class="episode-player"><iframe id="episode-frame" title="' + video.title + ' 영상" src="https://www.youtube-nocookie.com/embed/' + video.id + '?start=' + scenes[active].seconds + '&enablejsapi=1&playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' +
    '<div class="episode-controls"><button type="button" class="episode-map-button" aria-expanded="false">지도 펼치기</button><button type="button" class="episode-nav-button" data-step="-1"' + (active === 0 ? ' disabled' : '') + '>◁ 이전 장소</button><span class="episode-controls__divider" aria-hidden="true"></span><button type="button" class="episode-nav-button" data-step="1">다음 장소 ▷</button></div></div>' +
    '<div class="episode-map" hidden><div class="episode-map__canvas"><iframe title="코스 위치를 보여주는 구글 지도" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
    '<svg class="episode-map__leaders" aria-hidden="true"></svg><div class="episode-map__markers"></div>' +
    '<a class="episode-map__external" target="_blank" rel="noopener noreferrer">구글지도 보기 ↗</a></div></div>' +
    '<div class="episode-scenes">' + cards + '</div>' + exampleSection + '<p class="episode-fact-note">' +
    (footerNote || '방문 시간과 입장료는 변경될 수 있으니 방문 전에 다시 확인해 주세요.') + '</p></article>';

  const page = main.querySelector('.episode-page');
  const sticky = page.querySelector('.episode-sticky');
  const currentCards = [...page.querySelectorAll('.episode-scene')];
  function scrollToScene(position, behavior = 'smooth') {
    const card = currentCards[position];
    card.style.scrollMarginTop = sticky.offsetHeight + (mapOpen ? map.offsetHeight : 0) + 12 + 'px';
    card.scrollIntoView({ behavior, block: 'start' });
  }
  if (initialSceneIndex >= 0) requestAnimationFrame(() => scrollToScene(active, 'auto'));
  const controls = [...page.querySelectorAll('.episode-nav-button')];
  const map = page.querySelector('.episode-map');
  const mapButton = page.querySelector('.episode-map-button');
  const mapCanvas = map.querySelector('.episode-map__canvas');
  const mapFrame = map.querySelector('iframe');
  const mapMarkers = map.querySelector('.episode-map__markers');
  const mapLeaders = map.querySelector('.episode-map__leaders');
  const mapExternal = map.querySelector('.episode-map__external');
  let visibleMapRegion = null;
  let visibleMapPoints = [];
  let visibleMapCenter = null;
  let visibleMapZoom = 14;
  function placeMapMarkers() {
    if (!mapOpen || !visibleMapCenter) return;
    const width = mapCanvas.clientWidth;
    const height = mapCanvas.clientHeight;
    const [centerX, centerY] = episodeMapProjection(visibleMapCenter, visibleMapZoom);
    const projected = visibleMapPoints.map(({ scene, position }) => {
      const [x, y] = episodeMapProjection(scene.mapPoint, visibleMapZoom);
      return { scene, position, x: width / 2 + x - centerX, y: height / 2 + y - centerY };
    });
    const groups = [];
    projected.forEach(point => {
      const group = groups.find(group => group.some(other => Math.hypot(point.x - other.x, point.y - other.y) < 42));
      if (group) group.push(point);
      else groups.push([point]);
    });
    const lines = [];
    mapMarkers.innerHTML = groups.flatMap(group => group.map((point, offset) => {
      const shiftX = group.length > 1 ? (offset - (group.length - 1) / 2) * 42 : 0;
      const shiftY = group.length > 1 ? (offset % 2 ? -17 : 0) : 0;
      const x = Math.max(24, Math.min(width - 24, point.x + shiftX));
      const y = Math.max(48, Math.min(height - 54, point.y + shiftY));
      if (Math.abs(x - point.x) > 4 || Math.abs(y - point.y) > 4) {
        lines.push('<line x1="' + point.x + '" y1="' + point.y + '" x2="' + x + '" y2="' + y + '"></line>');
      }
      return '<button type="button" class="episode-map__marker' + (point.position === active ? ' is-active' : '') +
        '" data-map-seek="' + point.position + '" style="left:' + x + 'px;top:' + y + 'px" aria-label="' +
        point.scene.number + '번 ' + point.scene.title + ' 영상 ' + timeLabel(point.scene.seconds) + '부터 재생" aria-pressed="' +
        (point.position === active) + '"><span>' + point.scene.number + '</span></button>';
    })).join('');
    mapLeaders.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    mapLeaders.innerHTML = lines.join('');
  }
  function updateMap() {
    if (!mapOpen) return;
    const scene = scenes[active];
    const region = scene.mapRegion || 'default';
    if (region !== visibleMapRegion) {
      visibleMapRegion = region;
      visibleMapPoints = scenes.map((item, position) => ({ scene: item, position }))
        .filter(({ scene: item }) => item.mapRegion === region && Array.isArray(item.mapPoint));
      if (visibleMapPoints.length) {
        visibleMapCenter = episodeMapCenter(visibleMapPoints.map(({ scene: item }) => item.mapPoint));
        visibleMapZoom = visibleMapPoints.length === 1 ? 15 : 14;
        const [latitude, longitude] = visibleMapCenter;
        mapFrame.src = 'https://maps.google.com/maps?ll=' + latitude + ',' + longitude + '&z=' + visibleMapZoom + '&output=embed';
      } else {
        visibleMapCenter = null;
        mapMarkers.innerHTML = '';
        mapLeaders.innerHTML = '';
        mapFrame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(scene.mapQuery || video.region) + '&output=embed';
      }
    }
    placeMapMarkers();
    if (Array.isArray(scene.mapPoint)) {
      mapExternal.hidden = false;
      mapExternal.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(scene.mapPoint.join(','));
      mapExternal.setAttribute('aria-label', scene.title + ' 위치를 구글지도에서 보기');
    } else {
      mapExternal.hidden = true;
      mapExternal.removeAttribute('href');
    }
  }
  episodeMapResizeObserver = new ResizeObserver(() => {
    page.style.setProperty('--episode-sticky-height', sticky.offsetHeight + 'px');
    placeMapMarkers();
  });
  episodeMapResizeObserver.observe(mapCanvas);
  episodeMapResizeObserver.observe(sticky);
  function updateNextButton() {
    const atLastScene = active === scenes.length - 1;
    controls[1].disabled = atLastScene && !nextVideo;
    controls[1].textContent = atLastScene ? (nextVideo ? (nextVideo.external ? nextVideo.number + '편 유튜브에서 보기 ↗' : '다음 영상 보기 ▷') : '다음 영상') : '다음 장소 ▷';
    controls[1].setAttribute('aria-label', atLastScene
      ? (nextVideo ? '다음 영상 ' + nextVideo.number + '편 ' + nextVideo.title + (nextVideo.external ? ' 유튜브에서 보기' : ' 보기') : '다음 영상')
      : '다음 장소로 이동');
  }
  updateNextButton();
  function select(position, scroll = true) {
    if (position < 0 || position >= scenes.length || (position === active && !scroll)) return;
    active = position;
    currentCards.forEach((card, i) => card.classList.toggle('is-active', i === active));
    controls[0].disabled = active === 0;
    updateNextButton();
    updateMap();
    if (scroll) scrollToScene(active);
  }
  function seek(position) {
    select(position);
    pendingSeek = { seconds: scenes[position].seconds, until: Date.now() + 6000 };
    if (episodePlayer?.seekTo) {
      if (playerReady) {
        episodePlayer.seekTo(scenes[position].seconds, true);
        episodePlayer.playVideo();
      }
    } else {
      const frame = page.querySelector('#episode-frame');
      if (frame) frame.src = 'https://www.youtube-nocookie.com/embed/' + video.id + '?start=' + scenes[position].seconds + '&autoplay=1&enablejsapi=1';
    }
  }
  page.addEventListener('click', event => {
    const mapSeekButton = event.target.closest('[data-map-seek]');
    if (mapSeekButton) return seek(Number(mapSeekButton.dataset.mapSeek));
    const seekButton = event.target.closest('[data-seek]');
    if (seekButton) return seek(Number(seekButton.dataset.seek));
    const stepButton = event.target.closest('[data-step]');
    if (stepButton) {
      const step = Number(stepButton.dataset.step);
      if (step === 1 && active === scenes.length - 1) {
        if (nextVideo?.external) window.open(nextVideo.href, '_blank', 'noopener,noreferrer');
        else if (nextVideo) location.hash = nextVideo.href;
        return;
      }
      return seek(active + step);
    }
    const bookmark = event.target.closest('[data-bookmark]');
    if (bookmark) {
      const scene = scenes[Number(bookmark.dataset.bookmark)];
      const saved = bookmark.getAttribute('aria-pressed') !== 'true';
      if (saved) storage.setItem(key(scene), '1');
      else storage.removeItem(key(scene));
      bookmark.classList.toggle('is-saved', saved);
      bookmark.setAttribute('aria-pressed', String(saved));
      bookmark.setAttribute('aria-label', scene.title + ' 북마크 ' + (saved ? '해제' : '저장'));
    }
    if (event.target.closest('.episode-map-button')) {
      mapOpen = !mapOpen;
      map.hidden = !mapOpen;
      mapButton.textContent = mapOpen ? '지도 접기' : '지도 펼치기';
      mapButton.setAttribute('aria-expanded', String(mapOpen));
      page.style.setProperty('--episode-sticky-height', sticky.offsetHeight + 'px');
      if (mapOpen) {
        updateMap();
        requestAnimationFrame(() => scrollToScene(active, 'auto'));
      }
    }
  });
  function createPlayer() {
    if (generation !== episodeGeneration || !window.YT?.Player) return;
    playerReady = false;
    episodePlayer = new YT.Player('episode-frame', {
      events: { onReady: () => {
        playerReady = true;
        if (pendingSeek) {
          pendingSeek.until = Date.now() + 6000;
          episodePlayer.seekTo(pendingSeek.seconds, true);
          episodePlayer.playVideo();
        }
        episodeClock = setInterval(() => {
          if (generation !== episodeGeneration || !episodePlayer?.getCurrentTime) return;
          const seconds = episodePlayer.getCurrentTime();
          if (!Number.isFinite(seconds)) return;
          if (pendingSeek) {
            if (Math.abs(seconds - pendingSeek.seconds) < 2) pendingSeek = null;
            else if (Date.now() < pendingSeek.until) return;
            else pendingSeek = null;
          }
          let position = 0;
          scenes.forEach((scene, i) => { if (seconds >= scene.seconds) position = i; });
          if (position !== active) select(position);
        }, 400);
      } }
    });
  }
  if (window.YT?.Player) createPlayer();
  else {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { previousReady?.(); createPlayer(); };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.append(script);
    }
  }
}
