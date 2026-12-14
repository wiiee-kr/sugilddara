// Travel bundles follow the episode order in the supplied Notion page.
// The source data remains in notion-video-data.js, including extraction status and evidence.
const notionTripDefinitions = [
  { countryId: 'am', id: 'armenia-caucasus', title: '예레반의 일상에서 세반 호수까지', route: ['예레반', '가르니', '세반 호수', '딜리잔'], ids: ['QFav5NcG-wY', 'yLYBBacD5jA'] },
  { countryId: 'az', id: 'azerbaijan-caucasus', title: '바쿠의 옛 도시에서 셰키 마을까지', route: ['바쿠', '숨가이트', '셰키'], ids: ['P_kHMDe9Ufo', 'cZ3kz-QuxJQ', '4mSZILigoH8'] },
  { countryId: 'ge', id: 'georgia-caucasus', title: '와인 마을에서 산길과 흑해까지', route: ['시그나기', '텔라비', '트빌리시', '카즈베기', '쿠타이시', '바투미'], ids: ['hdQG2K79H3E', 'uv_1R_nca6g', 'CCVLEmDsO8M', '5UPxHhrMd4A', '7N7mXMoD_w4', 'PeT2CBXfJxg', '066krh23xe8', 'y__QYwzBgAw', 'gzkSw2Fp7tQ'] },
  { countryId: 'kz', id: 'kazakhstan-almaty', title: '알마티 시장과 전망대, 차른캐니언', route: ['알마티 시장', '콕토베', '차른캐니언'], ids: ['dq0dr-jB9as', 'kCg7bYxotcI', '3AAJkai9-ww'] },
  { countryId: 'uz', id: 'uzbekistan-silk-road', title: '국경을 넘어 실크로드 세 도시로', route: ['안디잔', '타슈켄트', '부하라', '사마르칸트'], ids: ['5BQTteWjfvE', 's5_Bl6wzh9c', 'JOrpIw2ecLs', 'XVDvKemNlyI', 'HtJZ5ijfEfw', 'L2eEsmlSsAI'] },
  { countryId: 'kg', id: 'kyrgyzstan-lake', title: '국경을 넘어 이식쿨 호수까지', route: ['비슈케크', '촐폰아타', '이식쿨'], ids: ['5TEmu-WmcWM', '3XUDspif8ME', 'qYLi0CNbOHU', 'wBy3wjTKju4'] },
  { countryId: 'kg', id: 'kyrgyzstan-mountains', title: '비슈케크 시장에서 천산 만년설까지', route: ['비슈케크', '촐폰아타', '카라콜', '천산'], ids: ['95-gfZzuAz0', 'iILSErUktkc', 'aWanwhyBhz8', 'U9UcdTuwX7o'] },
  { countryId: 'tj', id: 'tajikistan-dushanbe', title: '두샨베의 시장과 사람들을 만나는 여행', route: ['두샨베 시내', '식물원', '재래시장'], ids: ['svu14oFPAU0'] },
  { countryId: 'tm', id: 'turkmenistan-desert', title: '아시가바트의 흰 거리와 카라쿰 사막', route: ['아시가바트', '카라쿰 사막', '다르바자', '노후르'], ids: ['wj7rudH_PGs', '2SStfE9mVcM', 'VqyhmguzqUk'] }
];
const notionDayExamples = {
  'armenia-caucasus': { title: '예레반 중심과 전망 둘러보기', stops: ['공화국 광장', '예레반 캐스케이드', '승리 공원'], transit: ['도보 · 소요시간 확인 필요', '택시 또는 도보 · 소요시간 확인 필요'], note: '도심에서 전망대로 향하는 순서예요. 캐스케이드에는 계단이 많아 오르막이 부담스러우면 택시로 이동하세요.' },
  'azerbaijan-caucasus': { title: '바쿠 구시가지 천천히 걷기', stops: ['바쿠 구시가지', '시르반샤 궁전', '메이든 타워'], transit: ['도보 · 소요시간 확인 필요', '도보 · 소요시간 확인 필요'], note: '옛 도시 안의 스팟을 묶었어요. 골목과 계단을 걷는 일정이니 쉬는 시간을 넣으세요.' },
  'georgia-caucasus': { title: '트빌리시 구시가지 산책', stops: ['평화의 다리', '시오니 대성당', '메이다니 바자르'], transit: ['도보 · 소요시간 확인 필요', '도보 · 소요시간 확인 필요'], note: '구시가지의 가까운 스팟을 묶었어요. 걷는 구간이 이어지므로 체력에 맞게 한두 곳만 골라도 돼요.' },
  'kazakhstan-almaty': { title: '알마티 시장과 거리', stops: ['그린 바자르', '아르바트 거리', '젠코프 대성당'], transit: ['도보 또는 택시 · 소요시간 확인 필요', '도보 또는 택시 · 소요시간 확인 필요'], note: '시장과 시내 명소를 묶었어요. 이동 방법과 시간은 출발 전 지도에서 확인하고 쉬는 시간을 넣으세요.' },
  'uzbekistan-silk-road': { title: '부하라 구시가지 유적 산책', stops: ['부하라 아르크 성채', '칼론 모스크', '라비하우즈'], transit: ['도보 또는 택시 · 소요시간 확인 필요', '도보 또는 택시 · 소요시간 확인 필요'], note: '유적을 보고 구시가지에서 쉬는 순서예요. 더위와 걷기 부담을 고려해 중간에 휴식하세요.' },
  'kyrgyzstan-lake': { title: '비슈케크 시장과 광장', stops: ['오시 바자르', '알라투 광장', '승리 광장'], transit: ['택시 또는 대중교통 · 소요시간 확인 필요', '도보 또는 택시 · 소요시간 확인 필요'], note: '시장 뒤에 시내 광장을 둘러봐요. 스팟 간 거리가 있으니 이동 방법을 미리 확인하세요.' },
  'kyrgyzstan-mountains': { title: '비슈케크 시장과 공원', stops: ['오시 바자르', '알라투 광장', '판필로프 공원'], transit: ['택시 또는 대중교통 · 소요시간 확인 필요', '도보 · 소요시간 확인 필요'], note: '시내에서 시작하는 하루예요. 천산 일정은 장거리 이동과 별도 준비가 필요해 이날 코스에서 뺐어요.' },
  'tajikistan-dushanbe': { title: '두샨베 시내 풍경', stops: ['독립기념탑', '두샨베 식물원', '이스마일 사마니 기념비'], transit: ['택시 또는 도보 · 소요시간 확인 필요', '택시 또는 도보 · 소요시간 확인 필요'], note: '시내 명소를 보며 쉬어 가는 순서예요. 도보 거리가 부담스러우면 택시를 이용하세요.' },
  'turkmenistan-desert': { title: '가이드와 함께 아시가바트 보기', stops: ['굴리스탄 바자르', '독립 기념탑', '중립 기념탑'], transit: ['허가된 차량 · 소요시간 확인 필요', '허가된 차량 · 소요시간 확인 필요'], note: '영상에 나온 시내 스팟을 묶었어요. 현지 이동·촬영 허가와 실제 방문 순서는 가이드에게 확인하세요.' }
};
const notionVideoById = new Map(notionTravelVideos.map(item => [item.video.platformVideoId, item]));
const notionKindNames = {
  ACCOMMODATION: '숙소', ACTIVITY: '체험', ATTRACTION: '명소', CAFE: '카페',
  CITY: '도시', FOOD: '음식점', HISTORIC_SITE: '유적', INSTITUTION: '시설',
  MARKET: '시장', MUSEUM: '박물관', NATURE: '자연', OTHER: '스팟', PARK: '공원',
  RELIGIOUS: '종교시설', SHOPPING: '상점가', STREET: '거리', TRANSPORT: '교통'
};
function scenesWithFoods(places, foods, fallbackRegion) {
  const foodScenes = (foods || []).map((food, index) => {
    const venue = food.eatenAt && places.find(place => place.title === food.eatenAt);
    const previous = places.filter(place => place.seconds <= food.timestampSec).at(-1) || places[0];
    const mapRegion = venue?.mapRegion || previous?.mapRegion || fallbackRegion;
    return {
      id: 'food-' + (index + 1) + '-' + food.timestampSec,
      title: food.name, kind: '음식', seconds: food.timestampSec,
      description: food.summary,
      facts: food.eatenAt ? [['맛본 곳', food.eatenAt]] : [],
      mapRegion, mapQuery: venue?.mapQuery || (food.eatenAt ? food.eatenAt + ', ' + mapRegion : mapRegion),
      mapPoint: venue?.mapPoint,
      mapReference: venue?.mapPoint
        ? food.eatenAt + ' 위치를 표시했어요. 음식 판매 지점은 확인되지 않았어요.'
        : undefined
    };
  });
  return [...places, ...foodScenes]
    .sort((left, right) => left.seconds - right.seconds || (left.kind === '음식') - (right.kind === '음식'))
    .map((scene, index) => ({ ...scene, number: index + 1 }));
}
function notionEpisode(source) {
  const meta = source.video;
  const broadScenes = new Set(['흑해', '천산', '톈산산맥', '포베다봉', '칸텡그리', '카라쿰 사막', '리오니강']);
  const places = (source.candidates || []).map((place, index) => {
    const title = place.names?.ko || place.names?.asShown || place.names?.en || '여행 스팟';
    const located = place.category !== 'CITY' && !place.locationNote &&
      Number.isFinite(place.approxLocation?.lat) && Number.isFinite(place.approxLocation?.lng);
    const facts = [];
    if (place.names?.local) facts.push(['현지 이름', place.names.local]);
    if (place.area) facts.push(['지역', place.area]);
    return {
      id: 'scene-' + (index + 1) + '-' + (place.timestampSec ?? 0),
      title, kind: notionKindNames[place.category] || '스팟', seconds: place.timestampSec ?? 0,
      description: place.summary || '영상에서 이곳을 둘러봐요.', facts,
      visitCandidate: !['CITY', 'TRANSPORT', 'ACCOMMODATION', 'INSTITUTION'].includes(place.category) && !broadScenes.has(title),
      mapRegion: place.city || source.itinerary?.[0]?.city || '여행지',
      mapPoint: located ? [place.approxLocation.lat, place.approxLocation.lng] : undefined,
      mapQuery: place.mapQuery || place.geocodeQuery || title,
      mapReference: place.category === 'CITY' ? '도시의 정확한 촬영 지점은 확인되지 않았어요.' : undefined
    };
  });
  return {
    id: meta.platformVideoId, title: meta.title, summary: meta.summary,
    durationSeconds: meta.lengthSeconds, published: meta.publishedAt,
    region: source.itinerary?.map(item => item.city).filter((name, index, all) => all.indexOf(name) === index).join(' · ') || '',
    foods: source.foods || [], sourceStatus: source.status, sceneCountLabel: '영상 장면',
    scenes: scenesWithFoods(places, source.foods, source.itinerary?.[0]?.city || '여행지')
  };
}
const notionTravelGroups = notionTripDefinitions.map(group => ({
  ...group,
  example: notionDayExamples[group.id],
  videos: group.ids.map(id => notionEpisode(notionVideoById.get(id)))
}));
const tokyoNotionVideo = notionVideoById.get('YehVeHa93EU');
const tokyoGroup = japanTravelGroups.find(group => group.video.id === 'YehVeHa93EU');
tokyoGroup.video.foods = tokyoNotionVideo.foods;
tokyoGroup.video.sceneCountLabel = '영상 장면';
tokyoGroup.video.scenes = scenesWithFoods(tokyoGroup.video.scenes, tokyoNotionVideo.foods, '도쿄');
for (const country of allTravelCountries) {
  const films = notionTravelGroups.filter(group => group.countryId === country.id)
    .flatMap(group => group.videos.map(video => ({ id: video.id, title: video.title })));
  if (films.length) country.films = films.concat(country.films.filter(film => !films.some(item => item.id === film.id)));
}
