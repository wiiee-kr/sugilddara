// Curated landmark stories. Keep ordinary stops out of this list.
const spotStoryInfo = {
  '빠뚜싸이 (개선문)': {
    about: '비엔티안 중심에 있는 기념문입니다. 파리의 개선문을 떠올리게 하지만, 장식에는 라오스 전통 문양이 담겨 있어요.',
    look: '가까이서 천장과 기둥의 문양을 보고, 위에 올라가면 비엔티안 시내를 내려다볼 수 있어요.',
    source: 'https://www.tourismlaos.org/central-provinces/vientiane-capital/',
    photo: { file: 'Patuxai_Monument_-_Vientiane_Laos_(2).jpg', credit: 'PIERRE ANDRE LECLERCQ', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', portrait: true }
  },
  '왓푸 사원': {
    about: '산기슭부터 메콩강 쪽으로 이어지는 고대 크메르 유적입니다. 사원뿐 아니라 산과 물길까지 함께 설계된 문화경관이 유네스코 세계유산으로 지정되어 있어요.',
    look: '돌길을 따라 올라가며 건물과 산이 한 방향으로 이어지는 모습을 살펴보세요.',
    source: 'https://whc.unesco.org/en/list/481/',
    photo: { src: 'assets/laos-guide/vat-phou.jpg', page: 'https://commons.wikimedia.org/wiki/File:Main_Sanctuary,_Wat_Phou_20251229.jpg', credit: 'Supanut Arunoprayote', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }
  },
  '꽝시 폭포': {
    about: '루앙프라방 남쪽의 여러 단으로 이어지는 폭포입니다. 석회암 지형을 흐르는 물이 만든 맑고 푸른 웅덩이가 특징이에요.',
    look: '아래쪽 웅덩이에서 위쪽 큰 폭포까지 걸으며 물빛이 달라지는 모습을 보세요.',
    source: 'https://www.tourismlaos.org/waterfalls/',
    photo: { src: 'assets/laos-guide/kuang-si.jpg', page: 'https://commons.wikimedia.org/wiki/File:Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg', credit: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
  },
  '왓 씨엥통': {
    about: '루앙프라방의 오래된 불교 사원으로, 16세기에 세워졌습니다. 낮게 내려오는 지붕과 화려한 장식에서 이 지역의 전통 건축을 볼 수 있어요.',
    look: '본당의 여러 겹 지붕과 벽면 장식을 천천히 살펴보세요.',
    source: 'https://whc.unesco.org/en/list/479/',
    photo: { src: 'assets/laos-guide/xieng-thong.jpg', page: 'https://commons.wikimedia.org/wiki/File:Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg', credit: 'Basile Morin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
  },
  '오타루 운하': {
    about: '항구의 배에서 물건을 옮기려고 만든 운하입니다. 1923년에 완성됐고, 지금은 예전 창고 건물과 함께 걷기 좋은 거리로 남아 있어요.',
    look: '운하 옆 석조 창고와 가로등을 보며 옛 항구의 모습을 떠올려 보세요.',
    source: 'https://otaru.gr.jp/wp-content/themes/otaru/pdf/2023english_full-midium.pdf',
    photo: { file: 'Otaru_Canal_2009.jpg', credit: 'Komatta', license: '퍼블릭 도메인' }
  },
  '도쿄도청 전망대': {
    about: '도쿄도청 두 탑의 45층에 마련된 전망 공간입니다. 지상 약 202m 높이에서 도쿄의 넓은 시가지를 볼 수 있어요.',
    look: '창가를 따라 이동하며 신주쿠 고층 건물과 멀리 이어지는 도시 풍경을 비교해 보세요.',
    source: 'https://www.gotokyo.org/en/spot/74/',
    photo: { file: 'TokyoMetropolitanGovernmentBuilding.JPG', credit: 'Shoestring', license: '퍼블릭 도메인' }
  },
  '도미오카 하치만구': {
    about: '도쿄 후카가와 지역의 신토 신사입니다. 에도 시대부터 이어진 후카가와 하치만 축제로 유명하고, 스모와 관련된 기념물도 볼 수 있어요.',
    look: '본전으로 이어지는 길을 걸으며 신사의 장식과 경내의 스모 기념물을 찾아보세요.',
    source: 'https://www.gotokyo.org/book/wp-content/uploads/2025/06/2506_kotocity_official_touristmap_EN_low.pdf',
    photo: { file: 'Tomioka_Hachiman-gu_201708.jpg', credit: 'Tak1701d', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' }
  },
  '가르니 신전': {
    about: '아르메니아에 남아 있는 고대 신전입니다. 현지 박물관은 태양신 미흐르를 기리는 건물로, 1세기 후반에 세워졌다고 소개해요.',
    look: '기둥을 한 바퀴 돌아보고, 신전 뒤편의 계곡 풍경도 함께 살펴보세요.',
    source: 'https://garni.mus.am/en/',
    photo: { file: 'Garni_Temple.jpg', credit: 'Yakovlev Sergey', license: '퍼블릭 도메인' }
  },
  '메이든 타워': {
    about: '바쿠 구시가지의 상징적인 돌탑입니다. 현재 보이는 탑의 윗부분은 12세기에 지어졌으며, 구시가지·시르반샤 궁전과 함께 유네스코 세계유산에 속해요.',
    look: '구시가지의 좁은 길과 탑의 둥근 외벽이 만나는 모습을 살펴보세요.',
    source: 'https://whc.unesco.org/en/list/958/',
    photo: { file: 'Maiden_Tower_in_Baku,_Azerbaijan.jpg', credit: 'Razoler', license: '퍼블릭 도메인' }
  },
  '게르게티 삼위일체 성당': {
    about: '카즈베기 산 아래 높은 언덕에 자리한 14세기 성당입니다. 산악 풍경 속에 홀로 서 있는 모습으로 잘 알려져 있어요.',
    look: '성당을 가까이 본 뒤 조금 떨어져서 산과 함께 한 화면에 담아 보세요.',
    source: 'https://georgia.travel/gergeti-trinity-church',
    photo: { file: 'Gergeti_Trinity_Church,_Khevi,_Georgia.jpg', credit: 'Vyacheslav Argenberg', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' }
  },
  '차른캐니언': {
    about: '바람과 물이 오랜 시간 퇴적암을 깎아 만든 협곡입니다. 성벽처럼 보이는 바위들이 이어져 ‘성의 계곡’이라고 부르는 구간이 유명해요.',
    look: '걷는 위치에 따라 바위의 모양과 색이 어떻게 달라지는지 살펴보세요.',
    source: 'https://kazakhstan.travel/en/attractions/1026',
    photo: { file: 'Charyn_Canyon.jpg', credit: 'Peretz Partensky', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' }
  },
  '레기스탄 광장': {
    about: '사마르칸트의 옛 중심 광장입니다. 광장을 마주 보고 서 있는 세 건물은 모두 이슬람 교육기관인 마드라사였어요.',
    look: '세 건물의 입구 모양과 파란 타일 장식을 비교해 보세요.',
    source: 'https://uzbekistan.travel/en/o/registan/',
    photo: { file: 'RegistanSquare_Samarkand.jpg', credit: 'Gustavo Jeronimo / MrPanyGoff', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' }
  },
  '이식쿨 호수': {
    about: '톈산산맥 사이에 놓인 큰 고산 호수입니다. 주변의 산과 호수, 습지는 유네스코 생물권보전지역으로 지정되어 있어요.',
    look: '물가에서 호수 너머로 이어지는 톈산의 산줄기를 함께 보세요.',
    source: 'https://www.unesco.org/en/mab/issyk-kul',
    photo: { file: 'Lake_Issyk-Kul,_Kyrgyzstan.jpg', credit: 'Bgag', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' }
  },
  '다르바자 가스 분화구': {
    about: '카라쿰 사막 한가운데 있는 천연가스 분화구입니다. 땅속 가스가 타오르는 모습으로 알려졌지만, 최근에는 불길이 크게 줄었다고 투르크메니스탄 정부가 발표했어요.',
    look: '사진과 영상은 촬영 시점의 모습이에요. 현재 불길의 크기는 달라졌을 수 있으니 방문 전 최근 상태를 확인하세요.',
    source: 'https://turkmenistan.gov.tm/index.php/en/post/95714/turkmenistans-achievements-reducing-methane-emissions-announced-tesc-2025',
    photo: { file: 'Darvaza_Gas_Crater_(42435083112).jpg', credit: 'John Pavelka', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' }
  }
};

for (const story of Object.values(spotStoryInfo)) {
  if (!story.photo.file) continue;
  story.photo.page = 'https://commons.wikimedia.org/wiki/File:' + story.photo.file;
  story.photo.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(story.photo.file) + '?width=800';
}
