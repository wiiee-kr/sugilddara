// 수길따라 채널의 일본 여행 일반 영상. 공개 순서대로 별도 여행으로 구분한다.
// 영상 속 순서와 시점은 자동 생성 자막을 대조했다. 이동 시간은 확인된 구간에만 적는다.
// 지도 좌표: OpenStreetMap 기반 Mapcarta의 역·명소와 Wikimedia Commons의 옛 테미야선 사진 위치를 대조했다.
// 추가 확인: mapcarta.com/Incheon_International_Airport (인천공항),
// mapcarta.com/24946322 (신치토세공항), mapcarta.com/29491330 (이노카시라 공원),
// mapcarta.com/ja/N9420298655 (옛 오타루 창고).
const japanTravelGroups = [
  {
    id: 'sapporo-otaru', label: '첫 번째 여행', title: '삿포로와 오타루 가족여행',
    summary: '삿포로에서 머물고 오타루의 골목과 항구를 둘러본 가족여행이에요.',
    route: ['삿포로', '오타루'],
    video: { id: 'sBvACCw2diI', title: '해외 가족 여행지 추천 1순위 홋카이도!', published: '2023-08-22', duration: '21분 45초', durationSeconds: 1305,
      scenes: [
        { id: 'hokkaido-departure', number: 1, title: '가족과 홋카이도로 출발', kind: '출발', seconds: 0,
          description: '가족이 공항에서 출발을 기다리고 비행기에 올라 홋카이도로 향해요. 출발 공항은 영상에서 확인되지 않아 지도를 표시하지 않아요.' },
        { id: 'jr-pass', number: 2, title: '삿포로행 열차표 준비', kind: '교통', seconds: 143,
          description: '삿포로로 이동하기 전 JR 패스를 알아보고 표를 준비해요. 영상에서 수길님은 철도 요금을 비교하며 가족이 함께 이동할 방법을 이야기합니다.', mapRegion: 'chitose', mapPoint: [42.7878, 141.68077], mapQuery: 'New Chitose Airport Station Hokkaido' },
        { id: 'sapporo-arrival', number: 3, title: '삿포로역 근처 도착', kind: '동네', seconds: 215,
          description: '삿포로에 도착해 역 근처에 잡은 숙소로 향해요. 가족과 먼저 식사하며 여행을 시작합니다.', mapRegion: 'sapporo', mapPoint: [43.06861, 141.350778], mapQuery: 'Sapporo Station Japan' },
        { id: 'sapporo-street', number: 4, title: '삿포로 거리 걷기', kind: '산책', seconds: 376,
          description: '식사 후 삿포로 거리를 걸으며 여름 날씨와 주변 음식점을 살펴봐요. 숙소에 들어가 방도 확인합니다.', mapRegion: 'sapporo', mapQuery: 'Sapporo Station Japan' },
        { id: 'meruhen', number: 5, title: '메르헨 교차로', kind: '명소', seconds: 553,
          description: '오타루의 메르헨 교차로에서 오래된 건물과 지금은 상점이 된 공간을 둘러봐요. 이곳부터 주변 상점가를 천천히 걸어볼 수 있어요.', mapRegion: 'otaru', mapPoint: [43.19069, 141.00751], mapQuery: 'Meruhen Intersection Otaru Japan' },
        { id: 'music-box', number: 6, title: '오타루 오르골당', kind: '명소', seconds: 586,
          description: '오르골 소리를 듣고 아기자기한 제품을 구경해요. 영상에는 가족이 함께 가게 안을 둘러보는 장면이 담겨 있습니다.', mapRegion: 'otaru', mapPoint: [43.19058, 141.00779], mapQuery: 'Otaru Music Box Museum Japan' },
        { id: 'steam-clock', number: 7, title: '오타루 증기시계', kind: '명소', seconds: 662,
          description: '상점가를 따라 걷다가 증기를 내뿜는 시계를 만나요. 영상에서는 시계가 소리를 내는 모습도 보여줍니다.', mapRegion: 'otaru', mapPoint: [43.19069, 141.00751], mapQuery: 'Otaru Steam Clock Japan' },
        { id: 'otaru-warehouses', number: 8, title: '오타루 옛 창고 거리', kind: '산책', seconds: 677,
          description: '오타루가 항구 도시로 번성하던 때의 창고 이야기를 들으며 거리를 걸어요. 옛 창고를 고쳐 만든 상점과 음식점을 소개합니다.', mapRegion: 'otaru', mapPoint: [43.20046, 141.00074], mapQuery: 'Former Otaru Warehouse Japan', mapReference: '옛 오타루 창고를 기준으로 표시했어요. 영상 속 걸은 지점은 확인되지 않았어요.' },
        { id: 'otaru-meal', number: 9, title: '오타루에서 저녁 식사', kind: '음식', seconds: 734,
          description: '가족이 오타루의 작은 음식점에 들어가 해산물과 구운 음식을 주문해요. 가게 이름과 정확한 위치는 영상에서 확인되지 않습니다.', mapRegion: 'otaru', mapQuery: 'Otaru Japan' },
        { id: 'otaru-canal', number: 10, title: '오타루 운하', kind: '명소', seconds: 963,
          description: '해가 저물 무렵 운하 옆을 걸으며 옛 창고를 바라봐요. 수길님은 창고가 지금은 박물관이나 음식점 등으로 쓰인다고 소개합니다.', mapRegion: 'otaru', mapPoint: [43.19777, 141.00305], mapQuery: 'Otaru Canal Japan' },
        { id: 'temiya-line', number: 11, title: '옛 테미야선 철길', kind: '명소', seconds: 1016,
          description: '열차 운행이 끝난 옛 철길에 들러요. 영상에서는 관광객이 이곳에서 사진을 찍는다고 소개합니다.', mapRegion: 'otaru', mapPoint: [43.19901, 140.99881], mapQuery: 'Former Temiya Line Otaru Japan' },
        { id: 'return-sapporo', number: 12, title: '삿포로로 돌아가기', kind: '교통', seconds: 1030,
          description: '오타루 여행을 마치고 삿포로행 열차를 타요. 영상에서 가족은 자유석에 앉아 돌아갑니다.', mapRegion: 'otaru', mapPoint: [43.19759, 140.99354], mapQuery: 'Otaru Station Japan' }
      ] },
    sections: [
      { title: '삿포로', stops: [
        { name: '삿포로역과 숙소 주변', summary: '삿포로에 도착해 숙소 주변에서 식사해요.', seconds: 215, sceneId: 'sapporo-arrival' },
        { name: '삿포로 거리', summary: '가족과 함께 시내를 걸어요.', seconds: 376, sceneId: 'sapporo-street' }
      ] },
      { title: '오타루', stops: [
        { name: '메르헨 교차로', summary: '오타루의 오래된 건물과 상점을 둘러봐요.', seconds: 553, sceneId: 'meruhen' },
        { name: '오타루 오르골당', summary: '오르골을 구경하고 소리를 들어봐요.', seconds: 586, sceneId: 'music-box' },
        { name: '오타루 증기시계', summary: '상점가에서 증기가 나오는 시계를 만나요.', seconds: 662, sceneId: 'steam-clock' },
        { name: '오타루 옛 창고 거리', summary: '항구 도시의 옛 창고를 고쳐 만든 거리를 걸어요.', seconds: 677, sceneId: 'otaru-warehouses' },
        { name: '오타루 운하', summary: '해 질 무렵 옛 창고가 늘어선 운하를 걸어요.', seconds: 963, sceneId: 'otaru-canal' },
        { name: '옛 테미야선 철길', summary: '열차가 다니지 않는 철길에 들러요.', seconds: 1016, sceneId: 'temiya-line' }
      ] }
    ],
    example: { title: '오타루를 천천히 걷기', stops: ['메르헨 교차로', '오타루 오르골당', '오타루 운하'],
      note: '상점가를 먼저 구경하고 운하에서 쉬는 순서예요. 도보 이동이 중심이며, 각 구간의 시간은 출발 전 지도에서 확인해 주세요.' }
  },
  {
    id: 'biei-hakodate', label: '두 번째 여행', title: '비에이와 후라노, 하코다테까지',
    summary: '비에이와 후라노의 여름 풍경을 보고 삿포로를 거쳐 하코다테로 향한 가족여행이에요.',
    route: ['비에이', '후라노', '삿포로', '하코다테'],
    // e82DAH_57jA 영상 자막의 장면 시작 시점과 지명으로 확인한 코스.
    // 이름이 확인되지 않은 라벤더 농장, 식당, 숙소에는 정확한 지도 핀을 붙이지 않는다.
    video: { id: 'e82DAH_57jA', title: '올여름 가족여행은 시원한 홋카이도에서',
      published: '2024-06-01', duration: '27분 56초', durationSeconds: 1676,
      scenes: [
        { id: 'seven-stars-tree', number: 1, title: '세븐스타 나무', kind: '풍경', seconds: 226,
          description: '택시 투어의 첫 방문지예요. 나무 뒤로 이어지는 비에이의 밭과 감자꽃을 함께 바라봐요.',
          mapRegion: 'biei-hills', mapPoint: [43.62902, 142.43097], mapQuery: 'Seven Stars Tree Biei' },
        { id: 'ken-mary-tree', number: 2, title: '켄과 메리의 나무', kind: '풍경', seconds: 271,
          description: '들판에 선 큰 나무와 앞쪽에 핀 메밀꽃을 구경해요.',
          mapRegion: 'biei-hills', mapPoint: [43.60915, 142.46428], mapQuery: 'Ken and Mary Tree Biei' },
        { id: 'christmas-tree', number: 3, title: '크리스마스 나무', kind: '풍경', seconds: 332,
          description: '넓은 밭 한가운데 홀로 선 나무를 바라봐요. 영상에서는 사진을 찍으러 찾는 장소로 소개해요.',
          mapRegion: 'biei-hills', mapPoint: [43.554664, 142.445118], mapQuery: 'Christmas Tree Biei' },
        { id: 'shikisai-no-oka', number: 4, title: '시키사이노오카', kind: '꽃밭', seconds: 367,
          description: '사계절의 언덕이라는 이름을 가진 꽃밭을 둘러봐요. 영상에는 꽃밭을 도는 관광 열차도 나와요.',
          mapRegion: 'biei-hills', mapPoint: [43.52813, 142.46556], mapQuery: 'Shikisai no Oka Biei' },
        { id: 'blue-pond', number: 5, title: '청의 호수', kind: '호수', seconds: 433,
          description: '푸른빛 물과 물속에 서 있는 나무들을 보며 호숫가를 걸어요.',
          mapRegion: 'biei-shirogane', mapPoint: [43.4934978, 142.6141265], mapQuery: 'Shirogane Blue Pond' },
        { id: 'shirahige-falls', number: 6, title: '흰수염 폭포', kind: '폭포', seconds: 471,
          description: '다리 위에서 여러 갈래로 떨어지는 폭포와 푸른빛 강물을 바라봐요.',
          mapRegion: 'biei-shirogane', mapPoint: [43.474991, 142.638894], mapQuery: 'Shirahige Falls Biei' },
        { id: 'volcanic-viewpoint', number: 7, title: '화산 전망대', kind: '전망', seconds: 497,
          description: '전망대에 올라 산과 화산 지형을 바라봐요. 영상에서 전망대의 정확한 이름은 확인되지 않아요.',
          mapRegion: 'biei-shirogane', mapQuery: 'Tokachidake Biei Hokkaido' },
        { id: 'furano-lavender', number: 8, title: '후라노 라벤더 밭', kind: '꽃밭', seconds: 541,
          description: '라벤더 향이 나는 꽃밭을 걷고 라벤더 아이스크림도 맛봐요. 농장 이름은 영상에 나오지 않아요.',
          mapRegion: 'furano', mapQuery: 'Furano Hokkaido lavender fields' },
        { id: 'susukino', number: 9, title: '스스키노역 주변', kind: '거리', seconds: 739,
          description: '삿포로의 스스키노역 주변 먹거리 골목을 걸으며 저녁 먹을 곳을 찾아요.',
          mapRegion: 'sapporo', mapPoint: [43.05536, 141.35338], mapQuery: 'Susukino Station Sapporo' },
        { id: 'jingisukan', number: 10, title: '징기스칸 저녁 식사', kind: '음식', seconds: 795,
          description: '붐비는 식당에서 자리를 찾아 징기스칸 요리를 먹어요. 식당 이름은 영상에서 확인되지 않아요.',
          mapRegion: 'sapporo', mapQuery: 'Susukino Sapporo' },
        { id: 'hakodate-station', number: 11, title: '하코다테역', kind: '교통', seconds: 996,
          description: '삿포로에서 기차를 타고 하코다테역에 도착해요. 역 밖의 바람 부는 거리도 살펴봐요.',
          mapRegion: 'hakodate', mapPoint: [41.77434, 140.72625], mapQuery: 'Hakodate Station' },
        { id: 'old-warehouses', number: 12, title: '하코다테 옛 창고 상점가', kind: '상점가', seconds: 1100,
          description: '오래된 건물을 고친 상점가에서 기념품 가게들을 구경해요. 정확한 건물 이름은 확인되지 않아요.',
          mapRegion: 'hakodate', mapQuery: 'Hakodate Bay Area' },
        { id: 'hakodate-harbor', number: 13, title: '하코다테 항구', kind: '풍경', seconds: 1159,
          description: '항구를 따라 걸으며 배와 요트를 바라봐요. 영상 속 정확한 촬영 지점은 확인되지 않아요.',
          mapRegion: 'hakodate', mapQuery: 'Hakodate Bay Area' },
        { id: 'hakodate-stay', number: 14, title: '하코다테 숙소와 온천', kind: '숙소', seconds: 1202,
          description: '숙소의 저녁 식사와 바다가 보이는 온천을 소개해요. 숙소 이름은 영상에서 확인되지 않아요.',
          mapRegion: 'hakodate', mapQuery: 'Hakodate Hokkaido' },
        { id: 'morning-market', number: 15, title: '하코다테 아침시장', kind: '시장', seconds: 1295,
          description: '아침시장에 들러 오징어 낚시와 해산물 가게를 구경하고 멜론을 맛봐요.',
          mapRegion: 'hakodate', mapPoint: [41.772239, 140.724817], mapQuery: 'Hakodate Morning Market' }
      ] },
    sections: [
      { title: '비에이·후라노', stops: [
        { name: '세븐스타 나무', summary: '택시 투어의 첫 번째 풍경을 만나요.', seconds: 226 },
        { name: '켄과 메리의 나무', summary: '들판에 선 나무를 구경해요.', seconds: 271 },
        { name: '크리스마스 나무', summary: '넓은 밭 한가운데 선 나무를 봐요.', seconds: 332 },
        { name: '시키사이노오카', summary: '꽃밭을 둘러봐요.', seconds: 367 },
        { name: '청의 호수', summary: '푸른빛 호수에 들러요.', seconds: 433 },
        { name: '흰수염 폭포', summary: '물줄기가 떨어지는 폭포를 봐요.', seconds: 471 },
        { name: '후라노 라벤더 밭', summary: '라벤더가 핀 풍경을 둘러봐요.', seconds: 559 }
      ] },
      { title: '삿포로', stops: [
        { name: '스스키노', summary: '저녁 식사를 하러 번화가를 걸어요.', seconds: 739 }
      ] },
      { title: '하코다테', stops: [
        { name: '하코다테역', summary: '기차를 타고 하코다테에 도착해요.', seconds: 996 },
        { name: '하코다테 항구', summary: '오래된 건물과 항구 주변을 둘러봐요.', seconds: 1119 },
        { name: '하코다테 아침시장', summary: '해산물과 과일을 구경해요.', seconds: 1295 }
      ] }
    ],
    example: { title: '비에이·후라노 풍경 따라가기', stops: ['세븐스타 나무', '시키사이노오카', '청의 호수', '흰수염 폭포'],
      note: '영상에서는 택시로 일대를 약 7시간 둘러봤어요. 방문지 사이도 차량 이동이며, 걷는 부담을 줄이려면 쉬는 시간을 넣어 일정을 조절하세요. 실제 이동 시간은 출발 전 확인해 주세요.' }
  },
  {
    id: 'tokyo', label: '세 번째 여행', title: '도쿄 골목과 시장을 걷는 자유여행',
    summary: '도쿄와 기치조지의 골목, 시장, 전망대를 둘러본 자유여행이에요.',
    route: ['신주쿠', '도쿄역', '기치조지', '시부야', '쓰키지', '긴자'],
    // 스팟과 영상 시점은 사용자가 제공한 YehVeHa93EU 분석 자료를 기준으로 한다.
    video: { id: 'YehVeHa93EU', title: '패키지 여행은 그만! 무작정 떠난 60대 부부의 도쿄 자유여행',
      published: '2026-12-12', duration: '34분 44초', durationSeconds: 2084,
      scenes: [
        { id: 'takaracho', number: 1, title: '다카라초역', kind: '교통', seconds: 94,
          description: '다카라초역 출구를 확인하고 숙소로 향해요.', mapRegion: 'takaracho', mapPoint: [35.6756776, 139.7720146], mapQuery: 'Takaracho Station Tokyo' },
        { id: 'omoide-yokocho', number: 2, title: '오모이데 요코초', kind: '골목', seconds: 220,
          description: '신주쿠의 선술집 골목을 걸으며 저녁으로 닭날개 구이와 꼬치구이를 맛봐요.', mapRegion: 'shinjuku', mapPoint: [35.6927037, 139.6995778], mapQuery: 'Omoide Yokocho Tokyo' },
        { id: 'tokyo-station', number: 3, title: '도쿄역', kind: '교통', seconds: 560,
          description: '오래된 도쿄역 건물과 거리의 단풍을 둘러봐요.', mapRegion: 'marunouchi', mapPoint: [35.6812996, 139.7670658], mapQuery: 'Tokyo Station' },
        { id: 'sunroad', number: 4, title: '기치조지 선로드 상점가', kind: '상점가', seconds: 622,
          description: '지붕이 있는 상점가를 걸으며 가게들을 구경하고 군고구마를 맛봐요.', mapRegion: 'kichijoji', mapPoint: [35.7038362, 139.5798441], mapQuery: 'Kichijoji Sunroad Shopping Street' },
        { id: 'harmonica-yokocho', number: 5, title: '하모니카 요코초', kind: '시장', seconds: 807,
          description: '작은 가게들이 모인 골목을 돌아보고 타코야키와 밤 붕어빵을 맛봐요.', mapRegion: 'kichijoji', mapPoint: [35.7037459, 139.5791738], mapQuery: 'Harmonica Yokocho Musashino' },
        { id: 'inokashira-park', number: 6, title: '이노카시라 공원', kind: '공원', seconds: 943,
          description: '연못과 나무를 보며 쉬어 가요.', mapRegion: 'kichijoji', mapPoint: [35.70018, 139.57413], mapQuery: 'Inokashira Park Tokyo', mapReference: '이노카시라 공원 위치를 표시했어요. 쉰 지점은 확인되지 않았어요.' },
        { id: 'shibuya-crossing', number: 7, title: '시부야 스크램블 교차로', kind: '거리', seconds: 1184,
          description: '많은 사람이 한꺼번에 건너는 교차로의 풍경을 살펴봐요.', mapRegion: 'shibuya', mapPoint: [35.659482, 139.7005596], mapQuery: 'Shibuya Scramble Crossing' },
        { id: 'hachiko', number: 8, title: '하치코 동상', kind: '명소', seconds: 1246,
          description: '주인을 기다린 개 하치코의 이야기를 듣고 동상을 봐요.', mapRegion: 'shibuya', mapPoint: [35.6590552, 139.7006288], mapQuery: 'Hachiko Statue Tokyo' },
        { id: 'tokyo-observatory', number: 9, title: '도쿄도청 전망대', kind: '전망', seconds: 1307,
          description: '전망대에 올라 도쿄 시내를 내려다봐요.', mapRegion: 'shinjuku', mapPoint: [35.6893249, 139.6918129], mapQuery: 'Tokyo Metropolitan Government Building Observatory' },
        { id: 'marunouchi-night', number: 10, title: '도쿄역 마루노우치 광장', kind: '야경', seconds: 1369,
          description: '밤에 다시 찾은 도쿄역 앞 광장과 조명 켜진 건물을 감상해요.', mapRegion: 'marunouchi', mapPoint: [35.6815604, 139.7654768], mapQuery: 'Tokyo Station Marunouchi Plaza' },
        { id: 'tsukiji', number: 11, title: '쓰키지 장외시장', kind: '시장', seconds: 1434,
          description: '이른 아침 시장을 둘러보며 계란말이와 해산물 먹거리를 맛봐요.', mapRegion: 'tsukiji', mapPoint: [35.6647703, 139.7702515], mapQuery: 'Tsukiji Outer Market' },
        { id: 'fukagawa-fudodo', number: 12, title: '후카가와 후도당', kind: '절', seconds: 1664,
          description: '오래된 절을 방문해 불과 북을 사용하는 기도 의식을 소개해요.', mapRegion: 'monzen', mapPoint: [35.6728891, 139.7983222], mapQuery: 'Fukagawa Fudodo Tokyo' },
        { id: 'tomioka-hachimangu', number: 13, title: '도미오카 하치만구', kind: '신사', seconds: 1727,
          description: '신사와 도리이를 둘러보고 스모 선수들의 이름이 새겨진 비석을 봐요.', mapRegion: 'monzen', mapPoint: [35.6717809, 139.799519], mapQuery: 'Tomioka Hachimangu Tokyo' },
        { id: 'ameyoko', number: 14, title: '아메요코 상점가', kind: '시장', seconds: 1853,
          description: '철길 아래 이어진 상점가를 걸으며 케밥을 맛봐요.', mapRegion: 'ueno', mapPoint: [35.7100682, 139.7746009], mapQuery: 'Ameyoko Shopping Street Tokyo' },
        { id: 'ginza-chance', number: 15, title: '긴자 찬스 센터', kind: '상점', seconds: 1977,
          description: '복권 판매소에 들러 줄을 서고 일본 복권을 사 봐요.', mapRegion: 'ginza', mapPoint: [35.6729846, 139.7633343], mapQuery: 'Ginza Chance Center Tokyo' }
      ] },
    example: { title: '기치조지에서 천천히 걷기', stops: ['선로드 상점가', '하모니카 요코초', '이노카시라 공원'],
      note: '상점가와 골목을 먼저 둘러보고 공원에서 쉬는 순서예요. 모두 걸어서 이동하며, 역을 가로질러 공원으로 가는 구간은 길게 느껴질 수 있어요. 중간에 쉬는 시간을 넣고 출발 전에 이동 시간을 지도에서 확인해 주세요.',
      transit: ['역 앞 골목으로 도보 이동', '기치조지역을 지나 남쪽으로 도보 이동'] }
  }
];
