// 방문 정보 확인일: 2026-12-14. 운영 주체·공식 관광 안내를 우선하고, 출처는 내부 검증용으로 보관한다.
// 같은 스팟이 여러 영상에 나오면 제목으로 공유한다. 불확실한 숫자는 비워 둔다.
const spotVisitInfo = {
  '시부야 스크램블 교차로': {
    hours: '일반 도로 횡단보도 · 신호에 따라 언제든 통행 가능', fee: '통행 무료',
    tip: '사진을 찍을 때도 보행 신호를 지키고 다른 사람의 통행을 막지 마세요.',
    source: 'https://www.gotokyo.org/book/wp-content/uploads/2024/03/2403_shibuydaymap_low_EN.pdf'
  },
  '하치코 동상': {
    hours: '역 앞 야외 광장 · 상시 방문 가능', fee: '무료',
    tip: '시부야역 하치코 출구 바로 앞이라 사람이 많이 모이는 스팟이에요.',
    source: 'https://www.gotokyo.org/en/spot/86/'
  },
  '도쿄역 마루노우치 광장': {
    hours: '역 앞 야외 보행 광장 · 상시 통행 가능', fee: '광장 무료 · 역 안 상점·열차 별도',
    tip: '마루노우치 출구 앞에서 붉은 벽돌 역사 외관을 볼 수 있어요.',
    source: 'https://www.gotokyo.org/en/story/walks-and-tours/tokyo-station-and-marunouchi/index.html'
  },
  '도미오카 하치만구': {
    hours: '경내 매일 24시간 참배 가능 · 사무소·실내 시설은 별도 시간',
    fee: '경내 참배 무료 · 특별 기도 별도',
    tip: '몬젠나카초역에서 도보 약 6분이에요. 야간에는 건물 안에 들어갈 수 없을 수 있어요.',
    source: 'https://www.city.koto.lg.jp/promotion/spot/tomioka.html'
  },
  '도쿄도청 전망대': {
    hours: '남쪽 09:30~22:00 · 북쪽 09:30~17:30 · 마지막 입장 각 폐관 30분 전', fee: '무료',
    tip: '남쪽은 첫째·셋째 화요일, 북쪽은 둘째·넷째 월요일에 쉬어요. 점검일·연말연시도 확인하세요.',
    source: 'https://www.gotokyo.org/en/spot/74/'
  },
  '쓰키지 장외시장': {
    hours: '상점별로 다름 · 09:00~14:00 방문 권장',
    tip: '일요일과 일부 수요일은 쉬는 가게가 많아요. 걸으며 먹지 말고 가게 앞이나 지정 스팟에서 드세요.',
    source: 'https://www.tsukiji.or.jp/english/shopping/'
  },
  '후카가와 후도당': {
    hours: '매일 08:00~17:45 · 호마 기도 09:00·11:00·13:00·15:00·17:00',
    fee: '참배 무료 · 별도 기도 비용은 현장 확인',
    tip: '기도를 보려면 시작 전에 도착하세요. 의식 중에는 조용히 앉아 관람하세요.',
    source: 'https://fukagawafudou.gr.jp/faq/'
  },
  '아메요코 상점가': {
    hours: '거리 매일 방문 가능 · 점포별 영업 시간 다름',
    source: 'https://www.gotokyo.org/en/spot/71/'
  },
  '오타루 오르골당': {
    hours: '매일 09:00~18:00', fee: '본관 입장 무료 · 구매·체험 별도',
    source: 'https://www.otaru-orgel.co.jp/en'
  },
  '메르헨 교차로': {
    hours: '일반 도로 교차로 · 신호에 따라 언제든 통행 가능', fee: '무료',
    tip: '오르골당과 증기시계가 가까워요. 사진을 찍을 때 차도에 서지 마세요.',
    source: 'https://otaru.gr.jp/tourist/sakura-meruhenkousaten4-24'
  },
  '오타루 증기시계': {
    hours: '오르골당 앞 야외 시계 · 상시 관람 가능', fee: '무료',
    tip: '15분마다 증기와 함께 멜로디가 울려요. 정각 전에는 사람이 모일 수 있어요.',
    source: 'https://www.otaru-orgel.co.jp/steam-clock'
  },
  '옛 테미야선 철길': {
    hours: '야외 철길 산책로 · 상시 통행 가능', fee: '산책 무료 · 특별 행사 별도',
    tip: '오타루역에서 운하 쪽으로 걷는 길에 들를 수 있어요. 겨울에는 노면을 조심하세요.',
    source: 'https://otaru.gr.jp/wp-content/uploads/2026/05/kitaunga_walk_map_web-2.pdf'
  },
  '이노카시라 공원': {
    hours: '매일 상시 개방 · 공원 안 시설은 별도 영업 시간',
    fee: '공원 무료 · 보트장·동물원 등 별도',
    source: 'https://www.tokyo-park.or.jp/park/inokashira/'
  },
  '오타루 운하': {
    hours: '산책로 상시 방문 가능', fee: '산책로 무료 · 운하 크루즈 별도',
    source: 'https://otaru.gr.jp/shop/otarucanal'
  },
  '오모이데 요코초': {
    hours: '골목 상시 방문 가능 · 식당별 영업일·시간 다름',
    fee: '골목 무료 · 식사·자리값은 가게별로 확인',
    tip: '작은 가게가 많아요. 들어가기 전에 자리값이 있는지 확인하세요.',
    source: 'https://www.gotokyo.org/en/story/guide/drink-and-dine-like-a-local-a-guide-to-exploring-yokocho-alleyways/'
  },
  '하모니카 요코초': {
    hours: '골목 상시 방문 가능 · 식당별 영업일·시간 다름',
    tip: '낮에는 상점, 저녁에는 작은 음식점이 활기를 띠어요.',
    source: 'https://www.gotokyo.org/en/story/guide/drink-and-dine-like-a-local-a-guide-to-exploring-yokocho-alleyways/'
  },
  '기치조지 선로드 상점가': {
    hours: '상점가 매일 방문 가능 · 점포별 영업 시간 다름',
    source: 'https://www.gotokyo.org/en/spot/99/'
  },
  '긴자 찬스 센터': {
    hours: '서긴자 찬스센터 보통 10:00~19:00 · 점보복권 판매 기간 09:00~20:00(첫날 08:30~20:00)',
    fee: '입장료 없음 · 복권 구매 비용 별도',
    tip: '혼잡하면 영업 시간 안에도 줄을 마감할 수 있어요.',
    source: 'https://www.takarakujichance.jp/nisiginzacc?id=92'
  },
  '치체르나카베르드 아르메니아 대학살 추모관': {
    hours: '박물관 화~토 10:00~17:00(2/15~11/15), 11:00~16:45(11/15~2/15) · 일 11:00~15:00 · 월 휴관',
    fee: '박물관 무료 · 가이드 투어 별도', tip: '박물관은 공휴일에 쉽니다. 마지막 입장은 폐관 30분 전이에요.',
    source: 'https://www.genocide-museum.am/eng/plan_a_visit.php'
  },
  '가르니 신전': {
    hours: '매일 10:00~21:30', fee: '성인 1,500드람',
    source: 'https://garni.mus.am/en/'
  },
  '가르니 협곡의 주상절리(돌의 교향곡)': {
    hours: '협곡 관람 구역 운영일·시간 확인 필요', fee: '주상절리 구역 소액 입장료 · 현재 금액 확인 필요',
    tip: '가르니 마을에서 협곡으로 내려가는 길이 있어요. 여름 성수기에는 주차장과 좁은 길이 붐빌 수 있어요.',
    source: 'https://armenia.travel/de/places-to-go/kotayk/'
  },
  '게가르드 수도원': {
    hours: '수도원 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '가르니 신전과 같은 날 묶어 들르기 좋아요. 수도원 안에서는 예배와 촬영 안내를 따르세요.',
    source: 'https://armenia.travel/places-to-go/top-churches-monasteries/'
  },
  '세반 호수': {
    hours: '호숫가 야외 구역 방문 가능 · 해변·시설별 운영 시간 다름',
    fee: '공공 호숫가 관람 무료 · 해변 시설·보트 별도',
    tip: '세바나반크 전망을 보려면 반도의 계단을 올라야 해요. 겨울에는 바람과 추위에 대비하세요.',
    source: 'https://armenia.travel/places-to-go/top-natural-sites/'
  },
  '세바나반크 수도원': {
    hours: '수도원 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '세반 호수 반도 위에 있어 계단을 올라야 해요. 여유 있게 보려면 반도에 1시간 정도 두세요.',
    source: 'https://armenia.travel/places-to-go/top-churches-monasteries/'
  },
  'GUM 시장': {
    hours: '매일 11:00~17:00',
    tip: '말린 과일과 라바시를 둘러보세요. 구매 전 가격을 확인하세요.',
    source: 'https://armenia.travel/plan-your-trip/travel-tips/'
  },
  '공화국 광장': {
    hours: '야외 광장 · 상시 방문 가능', fee: '광장 무료 · 주변 박물관 별도',
    tip: '광장 둘레의 건축물을 걸으며 볼 수 있어요. 행사 중에는 동선이 달라질 수 있어요.',
    source: 'https://armenia.travel/articles/yerevan-locals-guide-to-armenias-capital/'
  },
  '승리 공원': {
    hours: '공원 산책 가능 · 놀이시설별 영업일·시간 다름',
    fee: '공원 무료 · 놀이시설·기념상 내부 박물관 별도',
    tip: '캐스케이드 위쪽에서 이어져요. 계속 걸어 오르면 오르막이 길어 택시도 고려하세요.',
    source: 'https://armenia.travel/articles/11-parks-and-natural-attractions-of-yerevan/'
  },
  '어머니 아르메니아상': {
    hours: '야외 기념상 · 상시 관람 가능 · 내부 박물관 시간 별도 확인',
    fee: '야외 관람 무료 · 내부 박물관 요금 확인 필요',
    tip: '승리 공원 안에 있어요. 전망을 보려면 기념상 앞 울타리 쪽으로 이동하세요.',
    source: 'https://armenia.travel/de/places-to-go/top-instagrammable-spots/'
  },
  '예레반 캐스케이드': {
    hours: '야외 조각 정원 상시 · 실내 에스컬레이터 매일 08:00~20:00 · 전시실 금~일 10:00~20:00',
    fee: '카페지안 예술센터 무료',
    tip: '야외 계단이 길어요. 실내 에스컬레이터 운영 시간에 맞추면 오르막 부담을 줄일 수 있어요.',
    source: 'https://cmf.am/index.php/en/visit-cca'
  },
  '시르반샤 궁전': {
    hours: '매일 10:00~19:00', fee: '외국인 성인 24마나트',
    source: 'https://www.icherisheher.gov.az/en/activity/historical-reference'
  },
  '메이든 타워': {
    hours: '매일 10:00~19:00', fee: '외국인 성인 19마나트',
    tip: '탑 안에는 계단이 있어요.',
    source: 'https://www.icherisheher.gov.az/en/activity/historical-reference'
  },
  '바쿠 구시가지': {
    hours: '야외 구시가지는 상시 방문 가능 · 박물관별 운영 시간 다름',
    fee: '구시가지 입장 무료 · 박물관은 별도 입장료',
    source: 'https://icherisheher.gov.az/en/faq'
  },
  '야실 바자르': {
    hours: '점포별 영업일·시간 확인 필요',
    tip: '과일·견과·향신료를 둘러보고 구매 전 가격을 확인하세요. 관광 안내에서는 흥정이 가능하다고 소개해요.',
    source: 'https://azerbaijan.travel/bakus-yashil-bazaar'
  },
  '불꽃 타워': {
    hours: '건물 외관은 바깥에서 언제든 관람 가능 · 건물 내부는 용도별 운영 시간',
    fee: '외관 관람 무료 · 내부 시설 별도',
    tip: '하이랜드 파크나 해변 산책로에서 세 건물과 야간 조명을 함께 보기 좋아요.',
    source: 'https://azerbaijan.travel/luxurious-trio-skyscrapers-flame-towers'
  },
  '하이랜드 파크': {
    hours: '야외 공원 · 상시 방문 가능', fee: '공원 무료 · 푸니쿨라 별도',
    tip: '바쿠만·구시가지·불꽃 타워를 함께 볼 수 있는 전망 스팟예요.',
    source: 'https://azerbaijan.travel/culture-with-kids'
  },
  '헤이다르 알리예프 센터': {
    hours: '실내 전시 운영일·시간 확인 필요 · 외부 공원은 산책 가능',
    fee: '전시 입장료 확인 필요 · 건물 외관 관람 무료',
    tip: '건물 주변을 먼저 걸어보고, 전시를 보려면 별도 입장 정보를 확인하세요.',
    source: 'https://azerbaijan.travel/heydar-aliyev-centre-baku'
  },
  '셰키 칸 궁전': {
    hours: '운영일·시간 공식 관광 안내에 미표시', fee: '입장료 공식 관광 안내에 미표시',
    tip: '궁전 내부에는 세베케 색유리창과 벽화가 있어요. 현지 안내 투어를 신청할 수 있어요.',
    source: 'https://azerbaijan.travel/take-tour-khans-palace-sheki'
  },
  '왓 씨엥통': {
    hours: '매일 08:00~17:00', fee: '유료 · 공식 관광 안내에 현재 금액 미표시',
    source: 'https://www.tourismlaos.org/2816-2/'
  },
  '딸랏싸오 시장 구경': {
    hours: '매일 07:00~17:00',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/'
  },
  '왓 옹뜨': {
    hours: '참배 가능 요일·시간 현장 확인 필요', fee: '현재 입장료 현장 확인 필요',
    tip: '예배 중에는 조용히 둘러보고, 실내에서 신발·촬영 안내를 따르세요.',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/'
  },
  '카쿠 시장 구경': {
    hours: '재개발 이후 일반 영업일·시간 확인 필요',
    tip: '옛 시장이 재개발돼 위치와 점포 배치가 바뀌었을 수 있어요. 방문 직전에 현지 안내를 확인하세요.',
    source: 'https://www.rfa.org/english/news/laos/markets-04062023125628.html'
  },
  '메콩강 야시장': {
    hours: '매일 17:00~22:00',
    tip: '해 질 무렵 강변 산책로에 점포가 들어서요.',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/'
  },
  '빠뚜싸이 (개선문)': {
    hours: '전망대 매일 08:00~17:00', fee: '광장 무료 · 전망대 30,000낍',
    tip: '전망대는 계단을 올라야 해요.',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/'
  },
  '탐짱 동굴': {
    fee: '유료 · 현재 금액 확인 필요',
    tip: '입구에서 다리를 건너고 계단을 올라야 해요.',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-province/'
  },
  '루앙프라방 야시장': {
    hours: '매일 17:00~22:00',
    tip: '시장 입구에서 반도 끝 쪽으로 이어지는 중심 도로에는 관광 차량 통행 제한이 있어요.',
    source: 'https://www.tourismlaos.org/northern-provinces/louangphabang-province/'
  },
  '프로메테우스 동굴': {
    hours: '매일 10:00~18:00', fee: '외국인 성인 40라리 · 보트 별도 30라리',
    tip: '동굴 코스는 약 1시간이에요. 물이 불어나면 보트 운항이 중단될 수 있어요.',
    source: 'https://apa.gov.ge/ge/eco-tourism/servisebi-da-tarifebi/Prometheuscave'
  },
  '평화의 다리': {
    hours: '야외 보행교 · 상시 통행 가능', fee: '무료',
    tip: '해가 진 뒤에는 조명이 켜져요. 다리 위에서 구시가지와 강을 함께 볼 수 있어요.',
    source: 'https://georgia.travel/tbilisi-peace-bridge'
  },
  '보드베 수도원': {
    hours: '수도원 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '시그나기에서 가까워요. 성 니노의 샘까지 가려면 추가로 걸어야 해요.',
    source: 'https://georgia.travel/villages/bodbe'
  },
  '시그나기 성벽': {
    hours: '야외 성벽 산책로 · 통행 가능 구간과 시간 현장 확인', fee: '성벽 산책 무료',
    tip: '성벽 전 구간이 아니라 관광객용으로 열린 구간만 걸을 수 있어요. 계단과 경사에 주의하세요.',
    source: 'https://georgia.travel/cities-towns/sighnaghi'
  },
  '바토니스 치헤': {
    hours: '궁전·박물관 운영일·시간 확인 필요', fee: '박물관 입장료 확인 필요',
    tip: '텔라비 중심의 왕궁 요새예요. 안에는 카헤티 왕가 관련 박물관이 있어요.',
    source: 'https://georgia.travel/batoni-fortress'
  },
  '트빌리시 성삼위일체 대성당': {
    hours: '성당 내부 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '엘리아 언덕 위에 있어 오르막을 고려하세요. 예배 중에는 조용히 둘러보세요.',
    source: 'https://georgia.travel/holy-trinity-cathedral'
  },
  '시오니 대성당': {
    hours: '성당 내부 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '구시가지 안에 있어 평화의 다리와 묶어 걸을 수 있어요. 예배 중에는 촬영 안내를 따르세요.',
    source: 'https://georgia.travel/sioni-cathedral'
  },
  '메테히 교회': {
    hours: '교회 내부 방문 가능 요일·시간 확인 필요', fee: '현재 입장 조건 확인 필요',
    tip: '절벽 위에 서 있어 강 건너 구시가지 전망을 볼 수 있어요. 현재 예배가 열리는 교회예요.',
    source: 'https://georgia.travel/metekhi-church'
  },
  '드라이 브리지 마켓': {
    hours: '매일 09:00~17:00 · 판매자별 운영 시간은 다를 수 있음',
    tip: '야외 벼룩시장이에요. 그림 판매 구역은 공식 관광 안내에 10:00~17:00로 나와요.',
    source: 'https://georgia.travel/coming-to-georgia/opening-hours-in-georgia'
  },
  '데저터 바자르': {
    hours: '매일 07:00~17:00',
    source: 'https://georgia.travel/coming-to-georgia/opening-hours-in-georgia'
  },
  '조지아의 어머니상': {
    hours: '야외 기념물 · 상시 방문 가능', fee: '기념물 관람 무료 · 케이블카 별도',
    tip: '리케 공원에서 케이블카를 타면 긴 오르막을 줄일 수 있어요.',
    source: 'https://georgia.travel/kartlis-deda'
  },
  '바그라티 대성당': {
    hours: '성당 내부 운영일·시간 확인 필요 · 야외 전망은 별도 운영 시간 없음',
    fee: '성당 입장료 확인 필요',
    tip: '언덕 위에 있어 도보로 가면 오르막이 이어져요.',
    source: 'https://georgia.travel/bagrati-cathedral'
  },
  '유럽 광장': {
    hours: '야외 광장 · 상시 방문 가능', fee: '광장 무료 · 주변 식당 별도',
    tip: '해가 진 뒤 건물 외관과 조명을 보기 좋아요.',
    source: 'https://visitajara.com/en/sights/127'
  },
  '피아차 광장': {
    hours: '야외 광장 · 상시 방문 가능 · 가게별 영업 시간 다름',
    fee: '광장 무료 · 식사·공연 별도',
    tip: '광장 가운데 모자이크를 살펴보세요. 저녁에는 라이브 음악이 열리기도 해요.',
    source: 'https://www.visitajara.com/public/en/sights/142'
  },
  '바투미 불바르': {
    hours: '해변 산책로 · 상시 방문 가능 · 시설별 영업 시간 다름',
    fee: '산책 무료 · 놀이시설·음식 별도',
    tip: '산책로 길이가 약 7km라 필요한 구간만 골라 걸으세요.',
    source: 'https://www.visitajara.com/en/sights/134'
  },
  '알리와 니노 동상': {
    hours: '야외 조형물 · 상시 관람 가능', fee: '무료',
    tip: '조각이 움직이며 만났다 멀어지는 동작이 약 10분마다 반복돼요. 밤에는 조명이 켜져요.',
    source: 'https://www.visitajara.com/en/sights/101'
  },
  '알파벳 타워': {
    hours: '전망대 10:00~24:00 · 방문할 요일 운영 여부는 현장 확인',
    fee: '전망대 5~20라리(이용 종류별) · 외부에서 보기 무료',
    tip: '전망대는 엘리베이터로 올라갈 수 있어요. 해 질 무렵 바다 전망을 볼 수 있어요.',
    source: 'https://www.visitajara.com/en/sights/197'
  },
  '오카체 협곡': {
    hours: '매일 10:00~17:30', fee: '외국인 성인 40라리',
    tip: '약 2~3시간 걷는 코스예요. 비나 눈이 오면 탐방로에 들어갈 수 없어요.',
    source: 'https://www.apa.gov.ge/ge/eco-tourism/servisebi-da-tarifebi/CanyonofOkatse'
  },
  '아나누리 요새': {
    hours: '요새 야외 구역 방문 가능 · 건물 내부 운영시간 확인 필요',
    fee: '야외 관람 무료 여부·실내 요금 확인 필요',
    tip: '진발리 저수지와 가까워 카즈베기 가는 길에 함께 들르기 좋아요.',
    source: 'https://georgia.travel/ananuri-fortified-castle-ensemble'
  },
  '나리칼라 요새': {
    hours: '2026년 복원 공사로 요새 내부·성벽 출입 중단 · 재개 날짜 미발표',
    fee: '현재 내부 입장 불가 · 주변 전망길·케이블카는 별도',
    tip: '요새를 보기 위해 올라간다면 전망길과 조지아의 어머니상 쪽을 이용하고 현장 울타리 안내를 지키세요.',
    source: 'https://tbilisilocalguide.com/tbilisi/narikala-fortress/'
  },
  '주타': {
    hours: '야외 마을·산책길 · 도로와 탐방로는 계절·날씨별로 접근 가능 여부 확인',
    fee: '마을 산책 무료 · 차량·숙박·체험 별도',
    tip: '겨울에는 마을에 남는 주민이 적어요. 산책은 늦봄부터 초가을이 무난하고 등산로 상태를 확인하세요.',
    source: 'https://georgia.travel/villages/juta'
  },
  '차우키 호수': {
    hours: '야외 산행지 · 늦봄~초가을 권장, 날씨·도로 상태 확인',
    fee: '탐방로 요금 확인 필요 · 교통·가이드 별도',
    tip: '주타 마을에서 호수·산괴 쪽으로 걸어가요. 산길이므로 신발과 물을 준비하세요.',
    source: 'https://georgia.travel/juta-chiukhi'
  },
  '진발리 저수지': {
    hours: '도로변 전망은 상시 가능 · 보트·물놀이 가능 시간은 계절별 확인',
    fee: '전망 무료 · 보트 별도',
    tip: '수영과 낚시는 시기·구역 제한이 있으니 현지 안내를 따르세요.',
    source: 'https://georgia.travel/9-beautiful-places-on-the-caucasus-range-of-eastern-georgia'
  },
  '쿠타이시 그린 바자르': {
    hours: '점포별 영업일·시간 확인 필요',
    tip: '2층에 걸쳐 과일·채소·유제품·추르치헬라 등을 팔아요. 장을 보려면 오전 방문이 좋아요.',
    source: 'https://georgia.travel/markets/kutaisi-green-bazaar'
  },
  '바투미 수산시장': {
    hours: '점포별 영업일·시간 확인 필요',
    tip: '생선을 고른 뒤 인근 식당에서 조리를 부탁할 수 있어요. 금~일요일은 더 붐비는 편이에요.',
    source: 'https://georgia.travel/markets/batumi-seafood-market'
  },
  '게르게티 삼위일체 성당': {
    tip: '마을에서 도보로 올라가면 약 30~40분의 중간 난도 오르막이에요. 택시 이동도 가능해요.',
    source: 'https://georgia.travel/gergeti-trinity-church'
  },
  '바투미 돌고래 수족관': {
    hours: '돌고래 공연 화·목·토·일 16:00 · 수족관 매일 10:00~17:30(공휴일 제외, 13:30~14:30 휴식)',
    fee: '공연 30라리 · 수족관 5라리',
    tip: '공연 시간과 좌석은 바뀔 수 있어요. 원하는 날의 표를 미리 확인하세요.',
    source: 'https://dolphinarium.ge/en/home/?lang=en'
  },
  '바투미 식물원': {
    hours: '매일 09:00~20:00', fee: '외국인 25라리',
    tip: '전체를 둘러보는 데 2~3시간 정도 걸리고, 현장 전기차는 별도예요.',
    source: 'https://visitajara.com/public/en/sights/3'
  },
  '콕토베': {
    hours: '케이블카 월·수·목·일 10:00~21:00 · 화 13:00~21:00 · 금·토·공휴일 10:00~22:00',
    fee: '케이블카 성인 왕복 10,000텡게 · 버스 왕복 3,000~4,000텡게(출발지별)',
    tip: '공식 사이트에 케이블카 운행 중단 공지가 있어요. 출발 전에 재개 여부를 확인하세요.',
    source: 'https://koktobe.com/operating-mode', feeSource: 'https://koktobe.com/price-list'
  },
  '그린 바자르': {
    hours: '화~일 대체로 08:00~19:00 · 월요일 휴장 안내가 많음',
    tip: '공식 영업표가 없어 가게별 시간이 다를 수 있어요. 월요일 방문은 피하는 편이 좋아요.',
    source: 'https://kazakhstan-tour.com/en/sights/green-bazaar/'
  },
  '아라산 목욕탕': {
    hours: '매일 06:00~23:30',
    fee: '성인 2시간 평일 3,800~4,500텡게 · 주말·공휴일 5,900~6,700텡게(시간대별)',
    tip: '남녀 구역이 분리돼 있어요. 수영복 착용 규칙과 수건 대여료를 입장 전에 확인하세요.',
    source: 'https://arasan-spa.kz/contacts/',
    feeSource: 'https://thisiskazakhstan.kz/en/attractions-en/arasan-baths-almaty/'
  },
  '젠코프 대성당': {
    hours: '월~토 07:00~18:00 또는 19:00 · 일 06:00~18:00(행사별 변동)',
    fee: '무료',
    tip: '판필로프 28인 공원 안에 있어요. 예배 중에는 조용히 둘러보세요.',
    source: 'https://kazakhstan.travel/en/attractions/403'
  },
  '아르바트 거리': {
    hours: '야외 보행 거리 · 상시 통행 가능 · 상점별 영업 시간 다름',
    fee: '거리 무료 · 구매 별도',
    tip: '거리 화가의 그림과 산책 분위기를 둘러보세요. 그림이나 물건 가격은 구매 전에 확인하세요.',
    source: 'https://kazakhstan.travel/en/publications/what-to-see-in-almaty-in-24-hours'
  },
  '판필로프 거리': {
    hours: '야외 보행 거리 · 상시 통행 가능 · 상점별 영업 시간 다름',
    fee: '거리 무료 · 구매 별도',
    tip: '도심 산책로예요. 판필로프 공원·대성당과 같은 도보 일정으로 묶을 수 있어요.',
    source: 'https://kazakhstan.travel/en/regions/almaty'
  },
  '차른캐니언': {
    hours: '방문자 센터 08:00~19:00 · 공원 탐방 가능 시간은 현장 확인',
    fee: '국립공원 유료 · 현재 요금은 방문자 센터에 확인',
    tip: '성이 계곡 쪽 탐방로는 길고 그늘이 적어요. 여름에는 한낮 더위를 피하세요.',
    source: 'https://kazakhstan.travel/en/attractions/893'
  },
  '키르기스 공화국 국립역사박물관': {
    hours: '화~일 09:00~18:00 · 월요일 휴관',
    fee: '유료 · 방문객 종류별 현재 금액은 예매 화면에서 확인',
    source: 'https://ucentralasia.org/media/d2wbcmpu/museums-bishkek-eng-2024.pdf',
    feeSource: 'https://nebs.gov.kg/en/events/086ebd83-1975-47c4-b8b7-24457911c1a8'
  },
  '촐폰아타 암각화 야외 박물관': {
    fee: '유료 · 현장 요금 확인 필요',
    tip: '넓은 야외 암각화 지역이에요. 편한 신발과 물을 챙기고 해가 낮은 시간에 가세요.',
    source: 'https://www.thisis-kyrgyzstan.com/guides/cholpon-ata-petroglyphs-guide'
  },
  '이흘라스 민속악기 박물관': {
    hours: '화~토 10:00~24:00 · 월 휴관 · 일요일 운영은 확인 필요',
    fee: '유료 · 요금 종류에 따라 300~1,500텡게',
    source: 'https://almatymuseums.kz/obyavleniya/obyavlenie-8',
    feeSource: 'https://kazakhstan.travel/en/attractions/407'
  },
  '레기스탄 광장': {
    hours: '매일 07:00~24:00(2/20~11/20) · 08:00~20:00(11/20~2/20)',
    fee: '유료 · 방문객별 현재 금액은 예매 화면에서 확인',
    tip: '광장 밖에서 보는 것과 유적 안으로 들어가는 표가 달라요.',
    source: 'https://tickets.registon.uz/'
  },
  '초르수 바자르': {
    hours: '점포별 영업일·시간 확인 필요',
    tip: '파란 돔 안 식료품 구역과 바깥 식당 구역을 구분해 둘러보세요. 음식 가격은 주문 전에 확인하세요.',
    source: 'https://uzbekistan.travel/en/o/gastro-symbols-of-chorsu-bazaar/'
  },
  '아미르 티무르 광장': {
    hours: '야외 광장 · 상시 방문 가능', fee: '무료',
    tip: '광장 가운데 기마상을 볼 수 있어요. 주변 박물관은 별도 운영 정보가 필요해요.',
    source: 'https://uzbekistan.travel/en/o/sqvare-of-amir-temur/'
  },
  '부하라 아르크 성채': {
    hours: '성채 내부 운영일·시간 확인 필요 · 성벽 외관은 야외에서 볼 수 있음',
    fee: '성채 내부 유료 · 현재 요금 확인 필요',
    tip: '공식 관광 일정은 성채 내부 관람이 가능하지만 성채 안 모스크에는 들어갈 수 없다고 안내해요.',
    source: 'https://uzbekistan.travel/en/o/uzbekistan-tashkent-bukhara-samarkand-6-days-5-nights-travel-itinerary/'
  },
  '칼론 모스크': {
    hours: '외관은 구시가지에서 상시 관람 가능 · 내부 참배·관람 시간 확인 필요',
    fee: '외관 무료 · 내부 입장 조건 확인 필요',
    tip: '칼론 미나레트와 미르아랍 마드라사를 같은 광장에서 함께 볼 수 있어요. 실내에서는 예배 안내를 따르세요.',
    source: 'https://uzbekistan.travel/en/o/uzbekistan-tashkent-bukhara-samarkand-6-days-5-nights-travel-itinerary/'
  },
  '칼론 미나레트': {
    hours: '외관은 구시가지에서 상시 관람 가능 · 내부 출입 여부 확인 필요',
    fee: '외관 무료 · 내부 입장 조건 확인 필요',
    tip: '공식 관광 일정에는 외관 감상 스팟으로 소개돼요.',
    source: 'https://uzbekistan.travel/en/o/uzbekistan-tashkent-bukhara-samarkand-6-days-5-nights-travel-itinerary/'
  },
  '미르아랍 마드라사': {
    hours: '외관은 구시가지에서 상시 관람 가능 · 내부 출입 여부 확인 필요',
    fee: '외관 무료 · 내부 입장 조건 확인 필요',
    tip: '현재 종교 교육 시설이므로 내부 방문 가능 여부를 현장에서 먼저 확인하세요.',
    source: 'https://uzbekistan.travel/en/o/miri-arab-madrasah/'
  },
  '이스마일 사마니 영묘': {
    hours: '외관은 공원에서 볼 수 있음 · 내부 운영일·시간 확인 필요',
    fee: '외관 무료 · 내부 입장료 확인 필요',
    tip: '공식 관광 일정은 바깥에서 보는 스팟으로 소개해요.',
    source: 'https://uzbekistan.travel/en/o/uzbekistan-tashkent-bukhara-samarkand-6-days-5-nights-travel-itinerary/'
  },
  '라비하우즈': {
    hours: '야외 연못 광장 · 상시 방문 가능 · 주변 가게별 영업 시간 다름',
    fee: '광장 무료 · 주변 식당 별도',
    tip: '구시가지 산책 중 쉬어 가기 좋아요. 여름에는 그늘에서 휴식하세요.',
    source: 'https://uzbekistan.travel/en/i/bukhara/'
  },
  '비비하눔 모스크': {
    hours: '유적 내부 운영일·시간 확인 필요 · 외관은 야외에서 관람 가능',
    fee: '유적 내부 입장료 확인 필요 · 외관 무료',
    tip: '큰 정원과 정문, 두 작은 모스크로 구성돼요. 햇볕을 피할 물과 모자를 챙기세요.',
    source: 'https://uzbekistan.travel/en/o/bibi-khanym/'
  },
  '구르에미르 영묘': {
    hours: '내부 운영일·시간 확인 필요 · 외관은 야외에서 관람 가능',
    fee: '내부 입장료 확인 필요 · 외관 무료',
    tip: '아미르 티무르의 묘가 있는 곳이에요. 실내 관람 때는 종교 유적 예절을 지켜 주세요.',
    source: 'https://uzbekistan.travel/en/o/gur-emir/'
  },
  '오시 바자르': {
    hours: '점포별 영업일·시간 다름 · 오전 방문 권장',
    tip: '비슈케크의 오시 바자르예요. 식재료 점포는 오후 늦게 문을 닫는 편이라 오전 11시 전에 가면 한결 여유로워요.',
    source: 'https://www.visitkyrgyzstan.org/bazaars-kyrgyzstan/'
  },
  '도르도이 시장': {
    hours: '점포별 영업일·시간 다름 · 도매상은 이른 아침부터 방문 권장',
    tip: '컨테이너가 이어지는 큰 시장이에요. 돌아갈 입구와 기준점을 미리 정하고 현금 소액권을 챙기세요.',
    source: 'https://www.visitkyrgyzstan.org/bazaars-kyrgyzstan/'
  },
  '알라투 광장': {
    hours: '야외 광장 · 상시 방문 가능', fee: '광장 무료 · 국립역사박물관 별도',
    tip: '국립역사박물관과 가까워요. 한낮 더위에는 광장 산책을 짧게 하세요.',
    source: 'https://www.visitkyrgyzstan.org/plan-your-trip/'
  },
  '판필로프 공원': {
    hours: '공원 산책 가능 · 시설별 영업일·시간 확인 필요',
    fee: '공원 산책 무료 · 놀이시설 별도',
    tip: '나무 그늘이 있는 도심 공원이에요. 걷는 일정 사이에 쉬어 가기 좋아요.',
    source: 'https://www.visitkyrgyzstan.org/things-to-do-bishkek/'
  },
  '꽝시 폭포': {
    hours: '매일 08:00~17:30', fee: '유료 · 공식 관광 안내에 현재 금액 미표시',
    tip: '물놀이 허용 구역 표지를 확인하세요. 폭포 안쪽은 걸어야 해요.',
    source: 'https://www.tourismlaos.org/northern-provinces/louangphabang-province/'
  },
  '푸시산': {
    hours: '운영일·시간 공식 안내 미확인 · 일몰 전 도착 권장',
    fee: '현재 입장료 공식 안내 미확인',
    tip: '정상까지 계단이 약 300개예요. 일몰을 보려면 오르막과 혼잡을 고려해 여유 있게 출발하세요.',
    source: 'https://www.tourismlaos.org/2025/09/18/luang-prabang-to-celebrate-that-chomsi-stupa-ceremony-this-october/'
  },
  '왓푸': {
    hours: '유적 매일 06:00~18:00 · 박물관 08:00~16:00로 안내',
    fee: '관광 안내 외국인 50,000낍 · 2026년 운영 주체 변경 후 현재 요금 재확인',
    tip: '입장권에 전기차가 포함된 것으로 안내돼요. 유적의 위쪽은 계단 오르막이라 물과 모자를 챙기세요.',
    source: 'https://tourismchampasak.com/vat_phou',
    feeSource: 'https://timelessplaces.app/en/vatphou'
  },
  '헤이다르 모스크': {
    hours: '예배 시간과 관광객 방문 가능 시간 확인 필요', fee: '관광객 입장료 확인 필요',
    tip: '운영 중인 모스크예요. 기도 중 내부 방문 가능 여부와 복장 규칙을 미리 확인하세요.',
    source: 'https://azerbaijan.travel/storage/pages/13/972c27c3-57be-4212-b626-47b3daf60473.pdf'
  },
  '셰키 카라반사라이': {
    hours: '현재 숙소로 운영 · 투숙객 이외 안뜰 방문 시간 확인 필요',
    fee: '안뜰 방문료 확인 필요 · 숙박·차 별도',
    tip: '관광청 지도에는 상·하부 카라반사라이가 따로 표시돼요. 영상 속 건물을 지도에서 확인하세요.',
    source: 'https://azerbaijan.travel/storage/pages/237/d061c632af174df2e7b57a95c846f9cbSheki%20DMO%20Visitor%20Map%20-%20Electronic.pdf'
  },
  '알라베르디 수도원': {
    hours: '운영 중인 수도원 · 관광객 방문 요일·시간 공식 안내 미확인',
    fee: '현재 입장료 확인 필요 · 와인 시음·식사 별도',
    tip: '미사나 종교 행사 중에는 관람이 제한될 수 있어요. 텔라비에서 차로 약 30분이에요.',
    source: 'https://georgia.travel/alaverdi'
  },
  '이칼토 수도원': {
    hours: '운영 중인 수도원 · 관광객 방문 요일·시간 공식 안내 미확인',
    fee: '현재 입장료 확인 필요',
    tip: '예배가 계속되는 곳이에요. 폐허인 옛 아카데미와 예배 공간의 출입 안내를 구분해 확인하세요.',
    source: 'https://georgia.travel/ikalto-monastery-complex'
  },
  '슈미 와이너리': {
    hours: '투어·시음 운영일·시간은 예약 시 확인', fee: '투어·시음 프로그램별 요금 확인 필요',
    tip: '시음 프로그램과 식사 여부를 예약할 때 함께 확인하세요.',
    source: 'https://shumiwinery.com/'
  },
  '쇼타 루스타벨리 거리': {
    hours: '일반 도로 · 도로 통제가 없을 때 통행 가능 · 상점·시설은 각자 운영', fee: '거리 산책 무료 · 시설별 별도',
    tip: '거리 전체가 길어요. 행사나 공사로 통제될 수 있으니 방문 당일 길을 확인하세요.',
    source: 'https://georgia.travel/popular-trips/architectural-tour-of-rustaveli-avenue'
  },
  '메이다니 바자르': {
    hours: '지하 상점가 · 점포별 영업일·시간 확인 필요',
    tip: '메이다니 광장 아래에 있는 지하 상점가예요. 지상 광장과 혼동하지 마세요.',
    source: 'https://georgia.travel/flea-markets/meidan-bazaar'
  },
  '로열 바스': {
    hours: '예약 가능한 날짜·시간을 운영점에 확인', fee: '욕실 종류·이용 시간에 따라 다름 · 예약 전 확인',
    tip: '트빌리시 유황 목욕탕은 공용탕과 개인실 요금이 달라요. 수건·때밀이 포함 여부를 확인하세요.',
    source: 'https://georgia.travel/exploring-tbilisi-sulfur-baths'
  },
  '바투미 여름 극장': {
    hours: '외관은 야외에서 볼 수 있음 · 공연 입장은 일정별', fee: '외관 관람 무료 · 공연 티켓 별도',
    tip: '공연 관람을 원하면 해당 날짜의 예매 일정과 입장 시간을 확인하세요.',
    source: 'https://boulevard.ge/en/activities-and-entertainment/sightseeing/summer-theater/42'
  },
  '술레이만 산': {
    hours: '야외 산책로의 개방 시간 확인 필요 · 박물관은 별도 운영',
    fee: '산책로·박물관 요금 각각 확인 필요',
    tip: '전망대와 박물관을 함께 보면 2~4시간 정도 잡으세요. 그늘이 적어 오전 방문이 편해요.',
    source: 'https://www.visitkyrgyzstan.org/things-to-do-osh/'
  },
  '아미르 티무르 박물관': {
    hours: '박물관 운영일·시간 공식 페이지에 미표시 · 방문 전 확인 필요',
    fee: '현재 입장료 확인 필요',
    tip: '공식 명칭은 티무르 왕조 역사 국립박물관이에요. 아미르 티무르 광장과 방문지를 구분하세요.',
    source: 'https://app.uzbekistan.travel/en/o/state-museum-of-timurids/'
  },
  '무스타킬릭 광장': {
    hours: '야외 광장 · 방문 가능 시간과 행사 통제 확인 필요', fee: '광장 산책 무료 · 주변 시설 별도',
    tip: '국가 행사 때 접근이 제한될 수 있어요. 가기 전에 주변 도로 통제를 확인하세요.',
    source: 'https://uzbekistan.travel/uz/o/mustaqillik-maydoni/'
  },
  '매직시티': {
    hours: '매일 10:00~23:00로 안내 · 행사·시설별 시간 확인',
    fee: '공원 입장 무료 · 놀이기구·수족관 별도',
    tip: '실외 공간이 넓어요. 놀이기구를 탈 계획이라면 각 시설의 운영 여부와 요금을 따로 확인하세요.',
    source: 'https://www.advantour.com/uzbekistan/tashkent/magic-city.htm'
  },
  '차슈마 아유브 영묘': {
    hours: '실내 관람 요일·시간 공식 안내 미확인 · 외관은 야외에서 관람 가능',
    fee: '실내 입장료 확인 필요 · 외관 무료',
    tip: '부하라 아르크 성채·사마니 영묘와 가까운 구역에 있어 한 번에 걷기 좋아요.',
    source: 'https://uzbekistan.travel/en/o/bukhara-5-day-travel-itinerary/'
  },
  '두샨베 독립기념탑': {
    hours: '야외 외관 상시 관람 가능 · 전망대·실내 시설은 운영 시간 확인 필요',
    fee: '외관 무료 · 전망대·실내 입장료 확인 필요',
    tip: '기념탑과 독립광장 방문은 행사 통제 여부를 먼저 확인하세요.',
    source: 'https://tour.tj/en/regions/rrp-region/dushanbe/independence-and-freedom-monument/'
  },
  '두샨베 식물원': {
    hours: '공원 운영일·시간 확인 필요', fee: '현재 입장료 확인 필요',
    tip: '현지 이름은 보기 이람(Bogi Iram)이에요. 구역이 넓으니 쉬어 갈 시간을 잡으세요.',
    source: 'https://tour.tj/en/regions/rrp-region/dushanbe/botanical-garden-in-dushanbe/'
  },
  '이스마일 사마니 기념비': {
    hours: '야외 기념비 · 상시 관람 가능', fee: '야외 관람 무료',
    tip: '루다키 공원 근처라 함께 둘러볼 수 있어요. 사진을 찍을 때 보행로를 막지 마세요.',
    source: 'https://tour.tj/en/regions/rrp-region/dushanbe/monument-to-ismail-samani/'
  },
  '톨쿠치카 시장': {
    hours: '주말 오전이 가장 활발함 · 일부 구역 월요일 휴장 · 현재 영업일은 현지 가이드에게 확인',
    tip: '일요일 오전이 특히 붐벼요. 상인 사진은 먼저 허락을 받고, 카펫 구입 때는 반출 서류를 확인하세요.',
    source: 'https://toureast.uz/en/destinations/turkmenistan/tolkuchka-bazaar'
  },
  '나바트': {
    hours: '알마티 지점별로 다름 · 대부분 10:00~24:00, 일부 24시간 · 영상 속 지점 확인 필요',
    fee: '입장료 없음 · 식사·음료는 메뉴별 결제',
    tip: '알마티에 지점이 여러 곳이에요. 영상 속 지점을 지도에서 정한 뒤 그 지점의 시간과 대기 상황을 확인하세요.',
    source: 'https://www.navat.kz/almatymenu'
  },
  '브로드웨이 거리': {
    hours: '타슈켄트 보행 거리 · 도로 통제가 없을 때 상시 통행 가능 · 점포별 시간 다름',
    fee: '거리 산책 무료 · 구매 별도',
    tip: '현지에서는 브로드웨이라고 부르는 거리예요. 거리 공연과 노점은 시간에 따라 달라져요.',
    source: 'https://uzbekistan.travel/en/o/russias-channel-one-presents-tashkent-show-chefs-wheels/'
  },
  '이식쿨 호수': {
    hours: '호수 전체의 공통 영업 시간 없음 · 해변·리조트별 출입 시간 확인',
    fee: '호수 전체의 공통 입장료 없음 · 사설 해변·시설별 요금 확인',
    tip: '수영철은 대체로 6~9월이에요. 어느 해변으로 갈지 먼저 정하고 그곳의 접근·시설 정보를 확인하세요.',
    source: 'https://visitkyrgyzstan.org/destinations/issyk-kul/'
  },
  '이닐첵 빙하 베이스캠프': {
    hours: '정기 개방 시설 아님 · 현지 탐험사 일정과 날씨에 따라 방문',
    fee: '입장권보다 탐험사 이동·허가·숙박 비용 확인 필요',
    tip: '중국 접경 이동 구간은 출입 허가가 필요할 수 있어요. 항공편이나 차량을 예약하기 전에 여권·허가 일정을 확인하세요.',
    source: 'https://www.visitkyrgyzstan.org/permits/'
  },
  '이닐첵 빙하': {
    hours: '정기 개방 시설 아님 · 접근은 계절·날씨·현지 통제에 따라 달라짐',
    fee: '개별 입장료 확인 필요 · 가이드·차량·국경 허가 비용 별도',
    tip: '고산 빙하와 접경 지역이라 사전 허가와 숙련된 가이드가 필요해요.',
    source: 'https://www.visitkyrgyzstan.org/nomad-trail/'
  },
  '굴리스탄 바자르': {
    hours: '점포별 영업일·시간 다름 · 현재 영업 정보 현지에서 확인',
    tip: '아시가바트의 러시안 바자르와 같은 곳이에요. 시장 안 사진은 상인에게 먼저 물어보세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat/things-to-do.htm'
  },
  '독립 기념탑': {
    hours: '독립공원 야외 외관 관람 가능 시간·행사 통제 확인 · 내부 박물관 별도',
    fee: '공원 산책 요금 확인 필요 · 내부 박물관 입장료 별도 확인',
    tip: '기념탑 아래에 독립박물관이 있어요. 실내 관람은 가이드에게 개방 여부를 확인하세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat/independence-park.htm'
  },
  '중립 기념탑': {
    hours: '외관 관람 가능 시간·행사 통제 확인 · 전망대는 별도 운영',
    fee: '외관 관람 요금 확인 필요 · 전망대 입장료 별도 확인',
    tip: '외관 사진과 전망대 이용은 다릅니다. 전망대가 열리는지는 현지 가이드에게 확인하세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat/things-to-do.htm'
  },
  '다르바자 가스 분화구': {
    hours: '야외 분화구 · 관광객 접근 여부는 현지 여행사에 확인 · 어두워진 뒤 불빛이 보임',
    fee: '별도 입장료 확인 필요 · 사막 차량·가이드·숙박 비용 별도',
    tip: '아시가바트에서 멀고 사막 길을 지나야 해요. 화염이 예전보다 약해졌다는 최근 현지 안내가 있어 현장 상태를 확인하세요.',
    source: 'https://turkmenistantrip.com/en/blog/is-darvaza-gas-crater-still-burning/'
  },
  '뷰티 뷰 카페': {
    hours: '09:00~21:00로 안내 · 영업 요일과 당일 운영은 문의',
    fee: '입장료 없음 · 음료는 메뉴별 결제',
    tip: '야외 좌석이 12석으로 작아요. 비가 오거나 만석일 수 있으니 전화로 확인하세요.',
    source: 'https://visitsighnaghi.com/en/beauty-view'
  },
  '나브루즈 몰': {
    hours: '매일 10:00~23:00로 안내 · 매장·푸드코트는 별도',
    fee: '쇼핑몰 입장 무료 · 쇼핑·식사·놀이시설 별도',
    tip: '영상 속 2층 음식점은 쇼핑몰 운영 시간과 다를 수 있어요.',
    source: 'https://www.goldenpages.uz/en/company/?Id=99924'
  },
  '마나스 동상': {
    hours: '알라투 광장 야외 · 행사 통제가 없을 때 언제든 관람 가능', fee: '야외 관람 무료',
    tip: '동상 옆 국립역사박물관은 별도 영업 시간과 입장료가 있어요.',
    source: 'https://bishkek.com/destinations/ala-too-square/'
  },
  '승리 광장': {
    hours: '비슈케크 야외 광장 · 상시 관람 가능', fee: '무료',
    tip: '꺼지지 않는 불이 있는 추모 스팟이에요. 기념식 중에는 동선을 피하고 조용히 둘러보세요.',
    source: 'https://kyrgyzseasons.com/en/victory-square-bishkek'
  },
  '레닌 동상': {
    hours: '비슈케크 옛 광장 야외 · 행사 통제가 없을 때 언제든 관람 가능', fee: '무료',
    tip: '현재 알라투 광장 뒤 국립역사박물관 반대편에 있어요. 오시의 레닌 동상은 2025년에 철거돼 다른 곳이에요.',
    source: 'https://bishkek.com/destinations/ala-too-square/'
  },
  '알렘 엔터테인먼트 센터': {
    hours: '관람차·박물관별 영업일·시간 확인 필요', fee: '건물 외관 관람 무료 · 관람차·박물관 요금 확인 필요',
    tip: '실내 관람차와 우주박물관이 있는 시설이에요. 당일 운영과 탑승권을 가이드에게 확인하세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat.htm'
  },
  '투르크멘바시 루히 모스크': {
    hours: '예배 스팟 · 관광객 방문 요일·시간 확인 필요', fee: '관광객 입장료 확인 필요',
    tip: '아시가바트 서쪽의 모스크예요. 기도 시간, 복장, 사진 허용 여부를 가이드에게 확인하세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat/turkmenbashi-ruhy-mosque.htm'
  },
  '노후르 마을': {
    hours: '거주 마을 · 방문 시간 제한 없음 · 마을 행사·가정 방문은 사전 약속',
    fee: '마을 공통 입장료 없음 · 차량·가이드·체험 별도',
    tip: '아시가바트에서 장거리 이동하는 산촌이에요. 주민 집이나 묘지는 허락을 받고 방문하세요.',
    source: 'https://www.advantour.com/turkmenistan/nokhur.htm'
  },
  '투르크메니스탄 국립 서커스': {
    hours: '공연일·시간에만 입장 · 최신 공연표 확인 필요', fee: '공연 티켓 요금 확인 필요',
    tip: '공연을 볼 계획이면 날짜와 좌석, 현지 구매 방법을 가이드에게 확인하세요.',
    source: 'https://turkmenistan.gov.tm/en/post/105912/new-circus-show-celebration-fans-art-form'
  },
  '타슈켄트 공원': {
    hours: '아시가바트 야외 공원 · 방문 시간과 행사 통제 확인 필요',
    fee: '공원 입장료 확인 필요 · 행사·놀이시설 별도',
    tip: '아시가바트에 있는 타슈켄트 우호 공원이에요. 국가 행사 때는 접근이 달라질 수 있어요.',
    source: 'https://turkmenistan.gov.tm/en/post/109688/solemn-reception-ashgabat-35th-anniversary-independence-uzbekistan-was-celebrated-tashkent-park'
  },
  '아시가바트 공원': {
    hours: '야외 공원 · 방문 가능 시간과 행사 통제 확인 필요',
    fee: '공원 입장료 확인 필요 · 놀이시설 별도',
    tip: '영상에는 레닌 동상이 있는 아시가바트 시내 공원이 나와요. 타슈켄트의 같은 이름 공원과 구분하세요.',
    source: 'https://www.advantour.com/turkmenistan/ashgabat/things-to-do.htm'
  },
  '팍세 황금 불상': {
    hours: '매일 06:00~18:30로 안내 · 현장 행사·사원 운영 확인',
    fee: '무료로 안내 · 차량 이동 비용 별도',
    tip: '왓 푸살라오 언덕에 있어요. 일몰 약 한 시간 전이 전망을 보기 좋지만 오르막이 가파릅니다.',
    source: 'https://paksehub.com/en/attractions/wat-phou-salao'
  },
  '일본-라오스 우정의 다리': {
    hours: '도로 다리 · 통행 제한이 없을 때 지나갈 수 있음 · 불상 전망대 방문은 별도',
    fee: '다리 외관 관람 무료 · 차량 통행료는 현지 확인',
    tip: '영상은 왓 푸살라오 언덕에서 다리를 바라봐요. 다리 위에 서서 사진을 찍는 일정으로 잡지 마세요.',
    source: 'https://paksehub.com/en/attractions/wat-phou-salao'
  },
  '왓 루앙': {
    hours: '운영 중인 사원 · 관광객 방문 요일·시간 확인 필요',
    fee: '무료로 안내 · 기부금은 선택',
    tip: '사원 안에는 학교도 있어요. 학생과 승려를 가까이서 찍기 전에 허락을 구하세요.',
    source: 'https://paksehub.com/en/attractions/wat-luang-pakse'
  },
  '다오흐엉 시장': {
    hours: '대체로 매일 07:00~17:00로 안내 · 점포별로 다름',
    tip: '식재료는 아침에 가장 활발해요. 음식값을 주문 전에 확인하세요.',
    source: 'https://nightmarket.asia/listings/dao-heuang-market-pakse/'
  },
  '따드 판 폭포': {
    hours: '전망대 운영일·시간 공식 자료 미확인 · 맑은 오전 방문 권장',
    fee: '전망대 유료 · 현재 금액 확인 필요 · 집라인 별도',
    tip: '폭포 아래로 쉽게 내려가는 산책로가 아니에요. 우기에는 오후에 전망대가 구름에 가릴 수 있어요.',
    source: 'https://meridiela.com/laos/tad-fane-waterfall/'
  },
  '1971 카페': {
    hours: '매일 06:30~17:00로 안내 · 방문 당일 재확인',
    fee: '입장료 없음 · 음료·음식은 메뉴별 결제',
    tip: '볼라벤 고원 길에 들르는 카페예요. 영상 속 이름의 유래는 확인된 역사로 보지 마세요.',
    source: 'https://evendo.com/locations/laos/phakse-province/shop/cc-1971-cafe'
  },
  '방비엥 야시장': {
    hours: '대체로 17:00~22:00로 안내 · 노점은 21:30 무렵부터 정리하기도 함 · 영업일 현지 확인',
    tip: '18:00~20:30에 노점이 가장 활발하다는 최근 방문 기록이 있어요. 일부 날짜에는 노점 수가 달라질 수 있어요.',
    source: 'https://matthieuandsebastien.com/en/recommendations/vang-vieng-night-market/'
  },
  '방비엥 모닝 마켓': {
    hours: '이른 아침~약 10:00 · 점포별 영업일·시간 다름',
    tip: '영상 속 꿀·석청 판매대 위치는 확인되지 않았어요. 아침 일찍 가면 식재료 점포를 더 볼 수 있어요.',
    source: 'https://thingstodoinvangvieng.com/food-culture/'
  },
  '블루라군 2': {
    hours: '대체로 매일 07:00~17:30로 안내 · 계절과 현장 운영에 따라 다름',
    fee: '유료 · 2026년 자료의 약 10,000킵은 참고값, 현재 요금 현장 확인',
    tip: '2번 라군으로 가세요. 비 온 뒤 진입로가 질퍽할 수 있고 물놀이용 수건을 챙기는 편이 좋아요.',
    source: 'https://www.laos.vip/destinations/blue-lagoon/'
  },
  '루앙프라방 아침시장': {
    hours: '대체로 매일 06:00~10:30 · 점포별로 다름',
    tip: '탁발이 끝난 뒤 열리고 10:30 무렵 문을 닫아요. 음식값은 구매 전에 확인하세요.',
    source: 'https://tourismluangprabang.org/things-to-do/shopping/'
  },
  '포시 시장': {
    hours: '대체로 매일 06:00~15:30 · 점포별로 다름',
    tip: '루앙프라방 구시가지의 아침시장과 다른 상설 시장이에요. 꽝시 폭포로 가는 길 쪽에 있습니다.',
    source: 'https://tourismluangprabang.org/things-to-do/shopping/'
  },
  '피핑솜 레스토랑': {
    hours: '매일 정오 무렵~밤늦게로 안내 · 온라인 자료마다 마감 시간이 달라 방문 당일 확인',
    fee: '입장료 없음 · 음식은 메뉴별 결제',
    tip: '실내 냉방이 없다는 최근 방문 기록이 있어요. 저녁에도 붐빌 수 있으니 여유 있게 가세요.',
    source: 'https://evendo.com/locations/laos/vang-vieng/restaurant/peeping-som-s'
  }
};
// 영상마다 다른 이름으로 표기한 동일 스팟.
spotVisitInfo['왓푸 사원'] = spotVisitInfo['왓푸'];
spotVisitInfo['푸시산에서 일몰 보기'] = spotVisitInfo['푸시산'];
for (const name of ['틸라코리 마드라사', '울루그베그 마드라사', '셰르도르 마드라사']) {
  spotVisitInfo[name] = {
    hours: spotVisitInfo['레기스탄 광장'].hours,
    fee: '레기스탄 유적 입장권 필요 · 현재 요금은 예매 화면에서 확인',
    tip: '레기스탄 광장 안의 마드라사예요. 전시실별 출입은 현장 안내를 확인하세요.',
    source: 'https://tickets.registon.uz/'
  };
}
spotVisitInfo['키르기스스탄 국립역사박물관'] = spotVisitInfo['키르기스 공화국 국립역사박물관'];
