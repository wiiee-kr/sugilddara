// Naver Hotels listing names. Fukuoka addresses are from Naver details.
// Tokyo addresses were cross-checked on the hotels' official access pages.
const regionalStayLocations = {
  jp: {
    도쿄: [
      { name: '미쓰이 가든 호텔 니혼바시 프리미어 도쿄', englishName: 'Mitsui Garden Hotel Nihonbashi Premier', address: '3-4-4 Nihonbashi Muromachi, Chuo-ku, 도쿄, 일본' },
      { name: '미쓰이 가든 호텔 도요스 프리미어 도쿄', englishName: 'Mitsui Garden Hotel Toyosu Premier', address: '2-2-1 Toyosu, Koto-ku, 도쿄, 일본' },
      { name: '미쓰이 가든 호텔 긴자 고초메', englishName: 'Mitsui Garden Hotel Ginza Gochome', address: '5-13-15 Ginza, Chuo-ku, 도쿄, 일본' },
      { name: '더 프린스 파크 타워 도쿄', englishName: 'The Prince Park Tower Tokyo', address: '4-8-1 Shibakoen, Minato-ku, 도쿄, 일본' },
      { name: '시나가와 프린스 호텔', englishName: 'Shinagawa Prince Hotel', address: '4-10-30 Takanawa, Minato-ku, 도쿄, 일본' }
    ],
    후쿠오카: [
      { name: '하카타 아파트먼트 하카타 워드 후쿠오카', hotelId: '8661486420', englishName: 'Hakata Apartment', address: '3-12-3 Hakataekimae, Hakata-ku, 후쿠오카, 일본' },
      { name: '더 베이직스 후쿠오카', hotelId: '8960586337', englishName: 'The Basics Fukuoka', address: '2-14-1 Hakataeki Higashi, Hakata-ku, 후쿠오카, 일본' },
      { name: '더 로얄 파크 캔버스 후쿠오카 나카스', hotelId: '8982223356', englishName: 'The Royal Park Canvas Fukuoka Nakasu', address: '5-6-20 Nakasu, 후쿠오카, 일본' },
      { name: '미쓰이 가든 호텔 후쿠오카 나카스', hotelId: '8601210870', englishName: 'Mitsui Garden Hotel Fukuoka Nakasu', address: '5-5-1 Nakasu, Hakata-ku, 후쿠오카, 일본' }
    ]
  }
};
