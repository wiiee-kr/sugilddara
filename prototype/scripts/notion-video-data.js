// Source: Notion 영상 json, fetched 2026-12-14. Keep original extraction fields for audit.
const notionTravelVideos = [
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "YehVeHa93EU",
      "canonicalUrl": "https://www.youtube.com/watch?v=YehVeHa93EU",
      "title": "패키지 여행은 그만! 무작정 떠난 60대 부부의 도쿄 자유여행",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2026-12-11T23:00:08Z",
      "lengthSeconds": 2084,
      "thumbnailUrl": "https://i.ytimg.com/vi/YehVeHa93EU/maxresdefault.jpg",
      "summary": "60대 부부가 도쿄와 무사시노를 자유여행하며 전통 상점가와 시장, 사원, 전망대 등을 둘러보고 현지 음식을 맛봅니다. 일본어 대신 손짓과 짧은 표현으로 여행하며 도쿄의 거리 풍경과 문화를 소개합니다."
    },
    "itinerary": [
      {
        "city": "도쿄",
        "cityEn": "Tokyo",
        "countryCode": "JP",
        "fromSec": 0
      },
      {
        "city": "무사시노",
        "cityEn": "Musashino",
        "countryCode": "JP",
        "fromSec": 622
      },
      {
        "city": "도쿄",
        "cityEn": "Tokyo",
        "countryCode": "JP",
        "fromSec": 1184
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "도쿄",
          "ko": "도쿄",
          "en": "Tokyo"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "다카라초역 근처 호텔에 머물며 신주쿠와 도쿄역을 둘러보고 선술집에서 식사했다.",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tokyo, Japan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tokyo, Japan",
        "approxLocation": {
          "lat": 35.6764225,
          "lng": 139.650027
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "다카라초역",
          "ko": "다카라초역",
          "en": "Takaracho Station",
          "local": "宝町駅"
        },
        "category": "TRANSPORT",
        "timestampSec": 94,
        "summary": "다카라초역에 도착해 출구를 확인하고 호텔로 이동하려 합니다.",
        "area": "다카라초",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Takaracho Station, Tokyo",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "다카라초역에 왔어요. 다카라초역에 왔는데 여기서부터 호텔로 가야 되거든.",
            "timestampSec": 94
          }
        ],
        "geocodeQuery": "Takaracho Station, Tokyo",
        "mapName": "Takaracho Station",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 35.6756776,
          "lng": 139.7720146
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "오모이데요 코치코치",
          "ko": "오모이데 요코초",
          "en": "Omoide Yokocho",
          "local": "思い出横丁"
        },
        "category": "STREET",
        "timestampSec": 220,
        "summary": "선술집이 모인 골목을 둘러보고 그곳에서 저녁 식사를 합니다.",
        "area": "신주쿠",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Omoide Yokocho, Tokyo",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "오모이데요 코치코치라는 곳인데 어, 냄새 너무 좋다. 여기가 이게 다 선술집 같은 곳이야.",
            "timestampSec": 220
          }
        ],
        "geocodeQuery": "Omoide Yokocho, Tokyo",
        "mapName": "Omoide Yokocho Memory Lane",
        "mapNameScore": 0.71,
        "approxLocation": {
          "lat": 35.6927037,
          "lng": 139.6995778
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "도쿄역",
          "ko": "도쿄역",
          "en": "Tokyo Station",
          "local": "東京駅"
        },
        "category": "TRANSPORT",
        "timestampSec": 560,
        "summary": "도쿄역의 오래된 역사 건물과 단풍을 살펴봅니다.",
        "area": "마루노우치",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tokyo Station, Tokyo",
        "confidence": 1,
        "evidence": [
          {
            "quote": "도쿄역에 왔는데 아, 역사가 아주 멋지네.",
            "timestampSec": 560
          }
        ],
        "geocodeQuery": "Tokyo Station, Tokyo",
        "mapName": "Tokyo Station, 1-chōme Marunouchi, Chiyoda City, Tokyo, Japan",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 35.6812996,
          "lng": 139.7670658
        }
      },
      {
        "names": {
          "asShown": "무사시노",
          "ko": "무사시노",
          "en": "Musashino"
        },
        "category": "CITY",
        "timestampSec": 622,
        "summary": "기치조지 상점가와 하모니카 골목을 구경하고 이노카시라 공원에서 단풍을 즐겼다.",
        "city": "무사시노",
        "countryCode": "JP",
        "mapQuery": "Musashino, Japan",
        "confidence": 0.9,
        "order": 5,
        "geocodeQuery": "Musashino, Japan",
        "approxLocation": {
          "lat": 35.7176916,
          "lng": 139.5660882
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "기초지지 솔로도 상점가",
          "ko": "기치조지 선로드 상점가",
          "en": "Kichijoji Sunroad Shopping Street",
          "local": "吉祥寺サンロード商店街"
        },
        "category": "SHOPPING",
        "timestampSec": 622,
        "summary": "지붕이 있는 상점가를 걸으며 재래시장 같은 분위기와 가게들을 구경합니다.",
        "area": "기치조지",
        "city": "무사시노",
        "countryCode": "JP",
        "mapQuery": "Kichijoji Sunroad Shopping Street, Musashino",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "기초지지 솔로도 상점가라고 되어 있는데요. 이렇게 지붕이 씌워져 있는데 양 옆으로 다가 상점들이 있어요.",
            "timestampSec": 622
          }
        ],
        "geocodeQuery": "Kichijoji Sunroad Shopping Street, Musashino",
        "mapName": "Kichijoji SUNROAD shopping district",
        "mapNameScore": 0.83,
        "approxLocation": {
          "lat": 35.7038362,
          "lng": 139.5798441
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "하모니카 요코초",
          "ko": "하모니카 요코초",
          "en": "Harmonica Yokocho",
          "local": "ハモニカ横丁"
        },
        "category": "MARKET",
        "timestampSec": 807,
        "summary": "하모니카처럼 가게가 빽빽한 골목을 둘러보고 타코야키와 붕어빵을 맛봅니다.",
        "area": "기치조지",
        "city": "무사시노",
        "countryCode": "JP",
        "mapQuery": "Harmonica Yokocho, Musashino",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "하모니카 요코초라고 하는데. 하모니카? 하모니카 골목이야?",
            "timestampSec": 807
          }
        ],
        "geocodeQuery": "Harmonica Yokocho, Musashino",
        "mapName": "Harmonica Yokocyo",
        "mapNameScore": 0.87,
        "approxLocation": {
          "lat": 35.7037459,
          "lng": 139.5791738
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "시부야 스크램블 교차로",
          "ko": "시부야 스크램블 교차로",
          "en": "Shibuya Scramble Crossing",
          "local": "渋谷スクランブル交差点"
        },
        "category": "STREET",
        "timestampSec": 1184,
        "summary": "세계적으로 붐비는 교차로를 건너는 사람들의 규모를 살펴봅니다.",
        "area": "시부야",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Shibuya Scramble Crossing, Tokyo",
        "confidence": 1,
        "evidence": [
          {
            "quote": "전 세계에서 가장 붐빈다는 시부야 스크램블 교차로예요.",
            "timestampSec": 1184
          }
        ],
        "geocodeQuery": "Shibuya Scramble Crossing, Tokyo",
        "mapName": "Shibuya Scramble Crossing",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 35.659482,
          "lng": 139.7005596
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "충견 동상",
          "ko": "하치코 동상",
          "en": "Hachiko Statue",
          "local": "忠犬ハチ公像"
        },
        "category": "ATTRACTION",
        "timestampSec": 1246,
        "summary": "주인을 기다린 충견의 이야기를 소개하고 동상을 살펴봅니다.",
        "area": "시부야",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Hachiko Statue, Tokyo",
        "confidence": 0.88,
        "evidence": [
          {
            "quote": "주인이 죽은 걸 모르는 거지. 지키는 거야? 그래서 동상을 만들어 줬구나.",
            "timestampSec": 1246
          }
        ],
        "geocodeQuery": "Hachiko Statue, Tokyo",
        "mapName": "Hachiko Statue",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 35.6590552,
          "lng": 139.7006288
        }
      },
      {
        "order": 10,
        "names": {
          "asShown": "도쿄 도청 전망대",
          "ko": "도쿄도청 전망대",
          "en": "Tokyo Metropolitan Government Building Observatory",
          "local": "東京都庁展望室"
        },
        "category": "ATTRACTION",
        "timestampSec": 1307,
        "summary": "무료 전망대에 올라 도쿄 시내와 맑은 날 보이는 후지산을 소개합니다.",
        "area": "니시신주쿠",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tokyo Metropolitan Government Building Observatory, Tokyo",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "도쿄 도청 전망대를 보러 왔어요.",
            "timestampSec": 1307
          }
        ],
        "geocodeQuery": "Tokyo Metropolitan Government Building Observatory, Tokyo",
        "mapName": "South Observation Deck, Tokyo Metropolitan Government Building No. 1",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 35.6893249,
          "lng": 139.6918129
        }
      },
      {
        "order": 11,
        "names": {
          "asShown": "도쿄역 마루노우치 광장",
          "ko": "도쿄역 마루노우치 광장",
          "en": "Tokyo Station Marunouchi Plaza",
          "local": "東京駅丸の内駅前広場"
        },
        "category": "ATTRACTION",
        "timestampSec": 1369,
        "summary": "야경을 보러 다시 찾아와 조명이 켜진 광장과 주변 건물의 풍경을 감상합니다.",
        "area": "마루노우치",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tokyo Station Marunouchi Plaza, Tokyo",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "도쿄역 마루노우치 광장이라고 하더라고요. 아침에 왔었는데 여기 야경이 너무 좋다 그래서 다시 왔어요.",
            "timestampSec": 1369
          }
        ],
        "geocodeQuery": "Tokyo Station Marunouchi Plaza, Tokyo",
        "mapName": "Marunouchi Tokyo Station Square",
        "mapNameScore": 0.75,
        "approxLocation": {
          "lat": 35.6815604,
          "lng": 139.7654768
        }
      },
      {
        "order": 12,
        "names": {
          "asShown": "스키지 시장",
          "ko": "쓰키지 장외시장",
          "en": "Tsukiji Outer Market",
          "local": "築地場外市場"
        },
        "category": "MARKET",
        "timestampSec": 1434,
        "summary": "이른 아침 시장의 긴 줄을 구경하고 계란말이와 여러 해산물 음식을 맛봅니다.",
        "area": "쓰키지",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tsukiji Outer Market, Tokyo",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "지금 우리가 어디를 가고 있냐면 스키지 시장을 가고 있어.",
            "timestampSec": 1434
          }
        ],
        "geocodeQuery": "Tsukiji Outer Market, Tokyo",
        "mapName": "Fish Market Tsukiji Outer Market",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 35.6647703,
          "lng": 139.7702515
        }
      },
      {
        "order": 13,
        "names": {
          "asShown": "후카가와 후도당",
          "ko": "후카가와 후도당",
          "en": "Fukagawa Fudodo",
          "local": "深川不動堂"
        },
        "category": "RELIGIOUS",
        "timestampSec": 1664,
        "summary": "오래된 절을 방문해 불과 북을 사용하는 특별한 기도 의식을 소개합니다.",
        "area": "몬젠나카초",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Fukagawa Fudodo, Tokyo",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "지금 저희가 온 곳은 후카가와 후도당이라고 하는 1,700년도에 지어진 절인데요.",
            "timestampSec": 1664
          }
        ],
        "geocodeQuery": "Fukagawa Fudodo, Tokyo",
        "mapName": "Fukagawa Fudou-dō (Naritasan Tokyo branch temple)",
        "mapNameScore": 0.89,
        "approxLocation": {
          "lat": 35.6728891,
          "lng": 139.7983222
        }
      },
      {
        "order": 14,
        "names": {
          "asShown": "도미오카 하치만궁",
          "ko": "도미오카 하치만구",
          "en": "Tomioka Hachimangu",
          "local": "富岡八幡宮"
        },
        "category": "RELIGIOUS",
        "timestampSec": 1727,
        "summary": "신사와 도리이를 둘러보고 스모 요코즈나의 이름이 새겨진 비석을 소개합니다.",
        "area": "몬젠나카초",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Tomioka Hachimangu, Tokyo",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "도미오카 하치만궁이야, 여기가. 신토를 모신 거야.",
            "timestampSec": 1727
          }
        ],
        "geocodeQuery": "Tomioka Hachimangu, Tokyo",
        "mapName": "Tomioka Hachiman Shrine",
        "mapNameScore": 0.78,
        "approxLocation": {
          "lat": 35.6717809,
          "lng": 139.799519
        }
      },
      {
        "order": 15,
        "names": {
          "asShown": "우에노 야메요코",
          "ko": "아메요코 상점가",
          "en": "Ameyoko Shopping Street",
          "local": "アメ横"
        },
        "category": "MARKET",
        "timestampSec": 1853,
        "summary": "철길 아래 이어진 시장을 둘러보며 전후 암시장으로 시작한 역사를 이야기합니다.",
        "area": "우에노",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Ameyoko Shopping Street, Tokyo",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "우에노 야메요코 라고 하는 시장인데 네. 철길 밑에 상가가 쭉 있는 거야.",
            "timestampSec": 1853
          }
        ],
        "geocodeQuery": "Ameyoko Shopping Street, Tokyo",
        "mapName": "우에노 아메요코 상점가",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 35.7100682,
          "lng": 139.7746009
        }
      },
      {
        "order": 16,
        "names": {
          "asShown": "긴자 찬스 센터",
          "ko": "긴자 찬스 센터",
          "en": "Ginza Chance Center",
          "local": "銀座チャンスセンター"
        },
        "category": "SHOPPING",
        "timestampSec": 1977,
        "summary": "당첨으로 유명한 복권 판매소에서 줄을 서서 일본 복권을 구입합니다.",
        "area": "긴자",
        "city": "도쿄",
        "countryCode": "JP",
        "mapQuery": "Ginza Chance Center, Tokyo",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "저희가 지금 어디 와 있냐면 긴자 찬스 센터라고 와 있어요.",
            "timestampSec": 1977
          }
        ],
        "geocodeQuery": "Ginza Chance Center, Tokyo",
        "mapName": "Nishi Ginza Chance Center",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 35.6729846,
          "lng": 139.7633343
        }
      }
    ],
    "foods": [
      {
        "name": "닭날개 구이",
        "timestampSec": 252,
        "summary": "오모이데 요코초의 선술집에서 주문해 먹은 치킨 윙입니다.",
        "eatenAt": "오모이데 요코초"
      },
      {
        "name": "야키토리",
        "timestampSec": 252,
        "summary": "간장과 소금 양념으로 주문한 꼬치구이를 맥주와 함께 맛봅니다.",
        "eatenAt": "오모이데 요코초"
      },
      {
        "name": "덴푸라 소바",
        "timestampSec": 528,
        "summary": "따뜻한 국수에 덴푸라와 파를 곁들여 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "군고구마",
        "timestampSec": 744,
        "summary": "상점가에서 산 따뜻하고 단 일본 고구마를 맛봅니다.",
        "eatenAt": "기치조지 선로드 상점가"
      },
      {
        "name": "타코야키",
        "timestampSec": 838,
        "summary": "하모니카 요코초에서 본토의 타코야키를 사서 맛봅니다.",
        "eatenAt": "하모니카 요코초"
      },
      {
        "name": "밤 붕어빵",
        "timestampSec": 873,
        "summary": "밤을 넣은 붕어빵을 골라 먹어 봅니다.",
        "eatenAt": "하모니카 요코초"
      },
      {
        "name": "계란말이",
        "timestampSec": 1497,
        "summary": "긴 줄을 서서 산 계란말이를 먹고 꿀이 들어간 맛을 이야기합니다.",
        "eatenAt": "쓰키지 장외시장"
      },
      {
        "name": "게맛살",
        "timestampSec": 1561,
        "summary": "대신 사 먹은 게맛살을 맛보고 맛있다고 말합니다.",
        "eatenAt": "쓰키지 장외시장"
      },
      {
        "name": "참치 요리",
        "timestampSec": 1632,
        "summary": "시장 노점에서 참치 음식을 먹으며 맛있다고 이야기합니다.",
        "eatenAt": "쓰키지 장외시장"
      },
      {
        "name": "케밥",
        "timestampSec": 1915,
        "summary": "아메요코에서 터키 상인과 대화하며 케밥을 맛봅니다.",
        "eatenAt": "아메요코 상점가"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "QFav5NcG-wY",
      "canonicalUrl": "https://www.youtube.com/watch?v=QFav5NcG-wY",
      "title": "[은퇴 후 코카서스3국] 아르메니아(1)전쟁 중에도 여행자를 반겨주는 아르메니아",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-12-09T08:33:20Z",
      "lengthSeconds": 1498,
      "thumbnailUrl": "https://i.ytimg.com/vi/QFav5NcG-wY/maxresdefault.jpg",
      "summary": "예레반의 공화국 광장과 아르메니아 대학살 추모관, 캐스케이드와 승리 공원을 둘러보고 GUM 시장에서 현지 식품과 과일을 살펴봅니다. 식당에서 치즈빵 하차푸리와 통닭을 주문해 맛봅니다."
    },
    "itinerary": [
      {
        "city": "예레반",
        "cityEn": "Yerevan",
        "countryCode": "AM",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "예레반",
          "ko": "예레반",
          "en": "Yerevan"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "공화국 광장과 학살 추모관, 캐스케이드, 승리 공원과 현지 시장을 둘러봤다.",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Yerevan, Armenia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Yerevan, Armenia",
        "approxLocation": {
          "lat": 40.1872023,
          "lng": 44.515209
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "공화국 광장",
          "ko": "공화국 광장",
          "en": "Republic Square",
          "local": "Հանրապետության հրապարակ"
        },
        "category": "ATTRACTION",
        "timestampSec": 123,
        "summary": "현수막을 든 사람들이 정책에 반대하며 모여 있는 광장을 소개합니다.",
        "area": "켄트론",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Republic Square, Yerevan",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "아 공화국 광장에 지금 현수산 정책에 대해서 반대하는를고 있고요",
            "timestampSec": 123
          }
        ],
        "geocodeQuery": "Republic Square, Yerevan",
        "mapName": "Republic Square",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1776945,
          "lng": 44.5126511
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "아르메니아 학살 추억관",
          "ko": "치체르나카베르드 아르메니아 대학살 추모관",
          "en": "Tsitsernakaberd Armenian Genocide Memorial Complex",
          "local": "Հայոց ցեղասպանության հուշահամալիր"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 326,
        "summary": "대학살 희생자를 기리는 꺼지지 않는 불 앞에서 추모하며 아픈 역사를 되새깁니다.",
        "area": "치체르나카베르드",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Tsitsernakaberd Armenian Genocide Memorial Complex, Yerevan",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "아 이곳은 아르메니아 학살 추억관 있데요",
            "timestampSec": 326
          },
          {
            "quote": "모가으로 들어오면 이렇게 꺼지지 않는 불에다가 많은 분들이 이제 화를 한 것을 보고 있고 묵령을 하고 계시네요",
            "timestampSec": 357
          }
        ],
        "geocodeQuery": "Tsitsernakaberd Armenian Genocide Memorial Complex, Yerevan",
        "mapName": "Tsitsernakaberd Armenian Genocide Memorial Complex",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1857877,
          "lng": 44.4904934
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "캐시 케이드",
          "ko": "예레반 캐스케이드",
          "en": "Yerevan Cascade",
          "local": "Կասկադ"
        },
        "category": "ATTRACTION",
        "timestampSec": 389,
        "summary": "캐스케이드를 둘러보고 위쪽에서 예레반 시내 전망을 감상합니다.",
        "area": "켄트론",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Yerevan Cascade, Yerevan",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "저는 지금 캐시 케이드라고 하는 그 건축물 앞에 와 있는데요",
            "timestampSec": 419
          },
          {
            "quote": "아 다 올라왔는데요 레반 시내가 잘 보이죠",
            "timestampSec": 483
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 5,
        "names": {
          "asShown": "승리 공원",
          "ko": "승리 공원",
          "en": "Victory Park",
          "local": "Հաղթանակի զբոսայգի"
        },
        "category": "PARK",
        "timestampSec": 777,
        "summary": "공원을 둘러보고 곳곳에 설치된 식수대에서 물을 마십니다.",
        "area": null,
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Victory Park, Yerevan",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "승리 공원이라고 하는 곳에 왔어요 들리가 보겠습니다",
            "timestampSec": 777
          },
          {
            "quote": "아르메니아는 이렇게 곳곳에 그 물을 마실 수 있게 만들어 놨어요",
            "timestampSec": 807
          }
        ],
        "geocodeQuery": "Victory Park, Yerevan",
        "mapName": "Victory Park",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1956696,
          "lng": 44.5202988
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "아르메니아 어머니 상",
          "ko": "어머니 아르메니아상",
          "en": "Mother Armenia",
          "local": "Մայր Հայաստան"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 837,
        "summary": "칼을 든 여성상과 옆에서 타오르는 불길을 보며 아르메니아인의 강한 의지를 이야기합니다.",
        "area": null,
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Mother Armenia, Yerevan",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "옆에는 이렇게 아르메니아 어머니 상이 있는데요 큰 칼을 들고서 있는 여성의 모습입니다",
            "timestampSec": 837
          }
        ],
        "geocodeQuery": "Mother Armenia, Yerevan",
        "mapName": "Mother Armenia Monument",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 40.1951425,
          "lng": 44.5246767
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "제리 시장",
          "ko": "GUM 시장",
          "en": "GUM Market",
          "local": "ԳՈՒՄ շուկա"
        },
        "category": "MARKET",
        "timestampSec": 871,
        "summary": "시장 안에서 브랜디와 건과일, 절임 식품, 과일 등을 살펴보고 시식합니다.",
        "area": "켄트론",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "GUM Market, Yerevan",
        "confidence": 0.72,
        "evidence": [
          {
            "quote": "여기는 지금 현지인들이 사는 데데 그래서 제리 시장이 있거든요",
            "timestampSec": 871
          },
          {
            "quote": "아르메니안 마트라고 해가지고 그 제리 시장을 제가 보고 싶어 가지고 와 여기 오니까 진짜 제리 시창 맛이 나네",
            "timestampSec": 871
          }
        ],
        "locationNote": "위치 미확인"
      }
    ],
    "foods": [
      {
        "name": "하차푸리",
        "timestampSec": 547,
        "summary": "치즈가 든 빵으로, 담백한 치즈가 풍부하고 갓 구워 따뜻하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "통닭",
        "timestampSec": 547,
        "summary": "하차푸리와 함께 반 마리를 주문해 먹습니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "yLYBBacD5jA",
      "canonicalUrl": "https://www.youtube.com/watch?v=yLYBBacD5jA",
      "title": "[은퇴 후 코카서스3국] 아르메니아(2)아르메니아는 어떤 나라인가?",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-12-16T00:30:33Z",
      "lengthSeconds": 1629,
      "thumbnailUrl": "https://i.ytimg.com/vi/yLYBBacD5jA/maxresdefault.jpg",
      "summary": "가르니의 고대 신전과 주상절리, 수도원을 둘러본 뒤 세반 호수와 수도원을 방문합니다. 딜리잔을 지나 예레반의 대학에서 한국어를 가르치는 현지인과 학생들을 만나 아르메니아의 문화와 생활에 대해 이야기합니다."
    },
    "itinerary": [
      {
        "city": "가르니",
        "cityEn": "Garni",
        "countryCode": "AM",
        "fromSec": 0
      },
      {
        "city": "세반",
        "cityEn": "Sevan",
        "countryCode": "AM",
        "fromSec": 339
      },
      {
        "city": "딜리잔",
        "cityEn": "Dilijan",
        "countryCode": "AM",
        "fromSec": 529
      },
      {
        "city": "예레반",
        "cityEn": "Yerevan",
        "countryCode": "AM",
        "fromSec": 683
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "가르니",
          "ko": "가르니",
          "en": "Garni"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "가르니 신전과 주변 계곡·주상절리, 게하르드 수도원을 둘러봤다.",
        "city": "가르니",
        "countryCode": "AM",
        "mapQuery": "Garni, Armenia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Garni, Armenia",
        "approxLocation": {
          "lat": 40.1175792,
          "lng": 44.730097
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "가르니 신전",
          "ko": "가르니 신전",
          "en": "Garni Temple",
          "local": "Գառնիի տաճար"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 92,
        "summary": "기독교가 전해지기 전인 기원전 1세기에 세워졌고 파르테논 신전과 닮았다며 소개합니다.",
        "area": null,
        "city": "가르니",
        "countryCode": "AM",
        "mapQuery": "Garni Temple, Garni",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "아 지금 보여지는 것이 이제 가르니 신전인데 이것이 지어진 것은 BC 1세기경 이더라고요",
            "timestampSec": 92
          }
        ],
        "geocodeQuery": "Garni Temple, Garni",
        "mapName": "Garni temple",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1123623,
          "lng": 44.7302858
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "주상 전리",
          "ko": "가르니 협곡의 주상절리(돌의 교향곡)",
          "en": "Symphony of Stones",
          "local": "Քարերի սիմֆոնիա"
        },
        "category": "NATURE",
        "timestampSec": 152,
        "summary": "파이프 오르간처럼 보이는 바위기둥을 보여 주며 자연의 하모니 같다고 감탄합니다.",
        "area": null,
        "city": "가르니",
        "countryCode": "AM",
        "mapQuery": "Symphony of Stones, Garni",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "마치 파이프 오르간 같아요 파이프 오르간 어떤 자연의 하모니가 들려오는 거 같은 착각에 빠질 수 있는 주상 리입니다",
            "timestampSec": 152
          }
        ],
        "geocodeQuery": "Symphony of Stones, Garni",
        "mapName": "Symphony of Stones",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1159132,
          "lng": 44.7413945
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "가르드 수도원",
          "ko": "게가르드 수도원",
          "en": "Geghard Monastery",
          "local": "Գեղարդի վանք"
        },
        "category": "RELIGIOUS",
        "timestampSec": 245,
        "summary": "절벽에 자리한 수도원을 둘러보고 내부에서 초기 기독교의 모습을 볼 수 있다고 소개합니다.",
        "area": null,
        "city": "가르니",
        "countryCode": "AM",
        "mapQuery": "Geghard Monastery, Garni",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "아하 가르드 수도원이라고 하는데요 들어가는에 또 이렇게 전기를는네 지어졌다고 하니까 상당히 빠른 겁니다",
            "timestampSec": 245
          },
          {
            "quote": "수도 원래 이제 아이리 방크 수도원이라고 이름이 명명되었고 아르드 수도원으로 다 개명이 되었다고 합니다",
            "timestampSec": 276
          }
        ],
        "geocodeQuery": "Geghard Monastery, Garni",
        "mapName": "Geghard Monastery",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1404545,
          "lng": 44.8186149
        }
      },
      {
        "names": {
          "asShown": "세반",
          "ko": "세반",
          "en": "Sevan"
        },
        "category": "CITY",
        "timestampSec": 339,
        "summary": "세반 호수를 찾아 호수 풍경을 감상하고 현지에서 잡은 생선을 먹었다.",
        "city": "세반",
        "countryCode": "AM",
        "mapQuery": "Sevan, Armenia",
        "confidence": 0.9,
        "order": 5,
        "geocodeQuery": "Sevan, Armenia",
        "approxLocation": {
          "lat": 40.5484721,
          "lng": 44.9618132
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "세반 호수",
          "ko": "세반 호수",
          "en": "Lake Sevan",
          "local": "Սևանա լիճ"
        },
        "category": "NATURE",
        "timestampSec": 339,
        "summary": "호수 면적이 제주도의 약 3분의 1이고 바다처럼 파도가 친다며 풍경을 소개합니다.",
        "area": null,
        "city": "세반",
        "countryCode": "AM",
        "mapQuery": "Lake Sevan, Sevan",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "아드 호수에 왔는데요 아 세반 호수의 크기는요 제주도 크기 면적에 약 3분 정도가 되거든요",
            "timestampSec": 339
          },
          {
            "quote": "호수가 워낙 커 가지고요 바다 같아요 이게 지금 파도가 치는 모습이 꼭 바다에서 파도가 치는 것 같습니다",
            "timestampSec": 369
          }
        ],
        "geocodeQuery": "Lake Sevan, Sevan",
        "mapName": "Lake Sevan",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3449984,
          "lng": 45.3351942
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "아르메니아 사도 교회",
          "ko": "세바나반크 수도원",
          "en": "Sevanavank",
          "local": "Սևանավանք"
        },
        "category": "RELIGIOUS",
        "timestampSec": 497,
        "summary": "세반 호수가 내려다보이는 언덕의 검은 벽돌 교회를 보여 주며 바람이 차다고 말합니다.",
        "area": null,
        "city": "세반",
        "countryCode": "AM",
        "mapQuery": "Sevanavank, Sevan",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "아 세반 호수가 보이는이 언덕위에는 아르메니아 사도 교회가 이렇게 있어요 정말 화려하지 않고 검은 벽돌로 돼 있는데",
            "timestampSec": 497
          }
        ],
        "geocodeQuery": "Sevanavank, Sevan",
        "mapName": "Sevanavank",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.5638675,
          "lng": 45.0110434
        }
      },
      {
        "names": {
          "asShown": "딜리잔",
          "ko": "딜리잔",
          "en": "Dilijan"
        },
        "category": "CITY",
        "timestampSec": 529,
        "summary": "옛 도시 모습을 간직한 동네를 걷고 목각 기념품 가게와 사진 명소를 구경했다.",
        "city": "딜리잔",
        "countryCode": "AM",
        "mapQuery": "Dilijan, Armenia",
        "confidence": 0.9,
        "order": 8,
        "geocodeQuery": "Dilijan, Armenia",
        "approxLocation": {
          "lat": 40.7404216,
          "lng": 44.8655235
        }
      },
      {
        "names": {
          "asShown": "예레반",
          "ko": "예레반",
          "en": "Yerevan"
        },
        "category": "CITY",
        "timestampSec": 683,
        "summary": "머물던 아파트 호스트와 작별하고 대학을 방문해 한국어 교사와 학생들을 만났다.",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Yerevan, Armenia",
        "confidence": 0.9,
        "order": 9,
        "geocodeQuery": "Yerevan, Armenia",
        "approxLocation": {
          "lat": 40.1872023,
          "lng": 44.515209
        }
      },
      {
        "order": 10,
        "names": {
          "asShown": "언어 국립대학교",
          "ko": "예레반 브루소프 국립언어사회과학대학교",
          "en": "Brusov State University",
          "local": "Երևանի Վ. Բրյուսովի անվան պետական համալսարան"
        },
        "category": "INSTITUTION",
        "timestampSec": 777,
        "summary": "한국어를 가르치는 교수를 만나 아르메니아의 한국어 교육과 생활에 관해 이야기하고 학생들과 대화합니다.",
        "area": null,
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Brusov State University, Yerevan",
        "confidence": 0.66,
        "evidence": [
          {
            "quote": "오늘 레반의 그 오너 대학이라고 어떤 분한테 소개를 받아 가지고 왔어요 한국어를 너무 잘하시는 거예요",
            "timestampSec": 747
          },
          {
            "quote": "일반 언어 국립대학교에서 한국어를 가르치고 있습니다",
            "timestampSec": 777
          },
          {
            "quote": "안녕하세요 학생들이에요네 제 학생 안녕하세요 안녕하세요 학생들하고 이제 얘기하고 싶어서 오늘 왔어요",
            "timestampSec": 1209
          }
        ],
        "geocodeQuery": "Brusov State University, Yerevan",
        "mapName": "Brusov State University",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.1875564,
          "lng": 44.5106316
        }
      }
    ],
    "foods": [
      {
        "name": "세반 호수 생선",
        "timestampSec": 400,
        "summary": "세반 호수에서 잡은 생선을 먹으며 연어 같은 맛이라고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "아르메니아 전통 쿠키",
        "timestampSec": 1521,
        "summary": "전통 쿠키를 맛보고 달다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "P_kHMDe9Ufo",
      "canonicalUrl": "https://www.youtube.com/watch?v=P_kHMDe9Ufo",
      "title": "[은퇴 후 코카서스3국] 아제르바이잔(1) 중세와 미래의 도시 아제르바이잔 바쿠에 반하다.",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-09-09T00:34:42Z",
      "lengthSeconds": 1888,
      "thumbnailUrl": "https://i.ytimg.com/vi/P_kHMDe9Ufo/maxresdefault.jpg",
      "summary": "바쿠에 도착해 올드 시티와 시르반샤 궁전, 메이든 타워를 둘러보고 불꽃 타워와 하이랜드 파크에서 도시와 카스피해 풍경을 감상합니다. 현지 식당에서 소고기를 넣은 가지 요리도 맛봅니다."
    },
    "itinerary": [
      {
        "city": "바쿠",
        "cityEn": "Baku",
        "countryCode": "AZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "바쿠",
          "ko": "바쿠",
          "en": "Baku"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "올드 시티와 궁전을 둘러보고, 불꽃 타워와 하이랜드 파크 전망을 즐기며 현지 음식을 맛봤다.",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Baku, Azerbaijan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Baku, Azerbaijan",
        "approxLocation": {
          "lat": 40.4092617,
          "lng": 49.8670924
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "바쿠 공항",
          "ko": "바쿠 공항",
          "en": "Baku Airport",
          "local": null
        },
        "category": "TRANSPORT",
        "timestampSec": 298,
        "summary": "특별한 모양의 공항이라며 바쿠에 도착한 첫인상을 전합니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Baku Airport, Baku",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "아제르바이잔에 있는 바쿠 공항인데 좀 특별하게 생겼네요",
            "timestampSec": 298
          }
        ],
        "geocodeQuery": "Baku Airport, Baku",
        "mapName": "Baku International Airport",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 40.4626554,
          "lng": 50.0498787
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "센터호텔",
          "ko": "센터 호텔 바쿠",
          "en": "Center Hotel Baku",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 423,
        "summary": "호텔을 찾아 체크인하고 유심 가격이 비싸다며 안내 데스크와 흥정합니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Center Hotel Baku, Baku",
        "confidence": 0.68,
        "evidence": [
          {
            "quote": "센 터텔텔 아 찾았네요 아이고 센터호텔",
            "timestampSec": 423
          }
        ],
        "geocodeQuery": "Center Hotel Baku, Baku",
        "mapName": "Center City Hotel Baku",
        "mapNameScore": 0.86,
        "approxLocation": {
          "lat": 40.3693862,
          "lng": 49.8368129
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "올드 시티",
          "ko": "바쿠 구시가지",
          "en": "Baku Old City",
          "local": "İçərişəhər"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 549,
        "summary": "올드 시티 입구에서 중세 골목을 걷고 유적과 거리를 둘러봅니다.",
        "area": "이체리셰헤르",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Baku Old City, Baku",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "여기 근사하게 보이는 이 성이 있는데 올드 시티 입구랍니다",
            "timestampSec": 549
          },
          {
            "quote": "지금 제가 걷는 것이 그 올드 시티를 걷고 있습니다",
            "timestampSec": 671
          }
        ],
        "geocodeQuery": "Baku Old City, Baku",
        "mapName": "Old city baku",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3679733,
          "lng": 49.8340684
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "쉐르단 show 궁전",
          "ko": "시르반샤 궁전",
          "en": "Palace of the Shirvanshahs",
          "local": "Şirvanşahlar Sarayı"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 795,
        "summary": "옛 왕조의 거주지였던 궁전을 관람하고 내부 전시와 궁중 생활상을 소개합니다.",
        "area": "이체리셰헤르",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Palace of the Shirvanshahs, Baku",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "쉐르단 show 궁전이 나오는데요 이게 세기의 체르 반사 왕조의 거주지였다 하는데요",
            "timestampSec": 795
          },
          {
            "quote": "지금은 이제 박물관으로 사용하고 있는데요",
            "timestampSec": 858
          }
        ],
        "geocodeQuery": "Palace of the Shirvanshahs, Baku",
        "mapName": "Palace of the Shirvanshahs",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3665603,
          "lng": 49.8330421
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "불꽃 타워",
          "ko": "불꽃 타워",
          "en": "Flame Towers",
          "local": "Alov qüllələri"
        },
        "category": "ATTRACTION",
        "timestampSec": 827,
        "summary": "바쿠의 랜드마크라며 멀리서 바라본 뒤 직접 가까이 올라가 둘러봅니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Flame Towers, Baku",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "저멀리 보이는 빌딩이 두 개가 보이는데 불꽃 타워라고 그래 가지고요 바쿠의 랜드마크",
            "timestampSec": 827
          },
          {
            "quote": "플레임 타워라고 하는 곳에 지금 직접 올라가 보려는데",
            "timestampSec": 1625
          }
        ],
        "geocodeQuery": "Flame Towers, Baku",
        "mapName": "Flame Towers",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3594918,
          "lng": 49.8267401
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "메이든 타워",
          "ko": "메이든 타워",
          "en": "Maiden Tower",
          "local": "Qız qalası"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 987,
        "summary": "12세기에 세워진 탑이라며 석유 산업의 역사를 전시하는 박물관으로 쓰인다고 소개합니다.",
        "area": "이체리셰헤르",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Maiden Tower, Baku",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "메이든 타워데미지 그나 한 빌딩은 아닌데요 이게 12세기에 만들어졌답니다",
            "timestampSec": 987
          },
          {
            "quote": "석유 산업의 어떤 발전상 역사 이런 것을 전시하고 있는 박물관으로 사용되고 있다고 합니다",
            "timestampSec": 987
          }
        ],
        "geocodeQuery": "Maiden Tower, Baku",
        "mapName": "Qız Qalası",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3661802,
          "lng": 49.8372461
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "하이랜드 파",
          "ko": "하이랜드 파크",
          "en": "Highland Park",
          "local": "Dağüstü Parkı"
        },
        "category": "PARK",
        "timestampSec": 1688,
        "summary": "공원에서 바쿠 시내와 카스피해를 조망하고 바람이 시원하다며 추천합니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Highland Park, Baku",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "바쿠에 가장 높은 곳에 하이랜드 파이라는 공원이 있어요",
            "timestampSec": 1688
          },
          {
            "quote": "바쿠 시내를 전체를 조망할 수 있습니다",
            "timestampSec": 1688
          },
          {
            "quote": "바쿠에 오시면은 하이랜드 파 꼭 와 보셔야 됩니다",
            "timestampSec": 1721
          }
        ],
        "geocodeQuery": "Highland Park, Baku",
        "mapName": "Highland Park",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3583718,
          "lng": 49.8298987
        }
      }
    ],
    "foods": [
      {
        "name": "소고기 가지 돌마",
        "timestampSec": 1563,
        "summary": "가지에 다진 소고기를 넣은 요리로, 유튜버는 만두처럼 생겼다며 맛있다고 합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "cZ3kz-QuxJQ",
      "canonicalUrl": "https://www.youtube.com/watch?v=cZ3kz-QuxJQ",
      "title": "[은퇴 후 코카서스3국] 아제르바이잔(2) 인심 좋은 시골마을에 방문하다.",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-09-19T01:02:20Z",
      "lengthSeconds": 2070,
      "thumbnailUrl": "https://i.ytimg.com/vi/cZ3kz-QuxJQ/maxresdefault.jpg",
      "summary": "바쿠의 야실 바자르와 헤이다르 모스크, 헤이다르 알리예프 센터를 둘러본 뒤 숨가이트 시골마을에서 현지 주민들의 환대를 받습니다. 기차로 바쿠에 돌아와 거리와 식당에서 음식과 도시 분위기를 소개합니다."
    },
    "itinerary": [
      {
        "city": "바쿠",
        "cityEn": "Baku",
        "countryCode": "AZ",
        "fromSec": 0
      },
      {
        "city": "숨가이트",
        "cityEn": "Sumqayit",
        "countryCode": "AZ",
        "fromSec": 833
      },
      {
        "city": "바쿠",
        "cityEn": "Baku",
        "countryCode": "AZ",
        "fromSec": 1793
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "바쿠",
          "ko": "바쿠",
          "en": "Baku"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "야실 바자르 시장과 헤이다르 모스크, 헤이다르 알리예프 센터를 둘러본다.",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Baku, Azerbaijan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Baku, Azerbaijan",
        "approxLocation": {
          "lat": 40.4092617,
          "lng": 49.8670924
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "야실 바자르",
          "ko": "야실 바자르",
          "en": "Yashil Bazaar",
          "local": "Yaşıl Bazar"
        },
        "category": "MARKET",
        "timestampSec": 62,
        "summary": "아제르바이잔에서 가장 큰 재래시장이라며 과일과 로쿰 등을 살펴보고 맛봅니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Yashil Bazaar, Baku",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "야실 바자르라고 하는 곳인데요 아제르바이잔에서 가장 큰 재래시장이래요",
            "timestampSec": 62
          },
          {
            "quote": "자 여긴 다 이제 그 로쿰이라고 하는 것들을 파는 것인데요",
            "timestampSec": 248
          }
        ],
        "geocodeQuery": "Yashil Bazaar, Baku",
        "mapName": "Yaşıl Bazar",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.385301,
          "lng": 49.8542713
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "헤이다를 모스크",
          "ko": "헤이다르 모스크",
          "en": "Heydar Mosque",
          "local": "Heydər məscidi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 411,
        "summary": "코카서스에서 가장 큰 모스크라고 소개하며 내부와 기도하는 모습을 둘러봅니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Heydar Mosque, Baku",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "헤이다를 모스크에 왔는데요",
            "timestampSec": 411
          },
          {
            "quote": "헤이다르 모스크인데요 이게 이제 코카서스인 나라들 중에서는 가장 큰 모스크고요",
            "timestampSec": 579
          }
        ],
        "geocodeQuery": "Heydar Mosque, Baku",
        "mapName": "Heydar Mosque",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.4287837,
          "lng": 49.8242054
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "헤이다를 REF 센터",
          "ko": "헤이다르 알리예프 센터",
          "en": "Heydar Aliyev Center",
          "local": "Heydər Əliyev Mərkəzi"
        },
        "category": "ATTRACTION",
        "timestampSec": 670,
        "summary": "자하 하디드가 설계한 곡선형 건물을 둘러보고 아제르바이잔 건축물 모형을 관람합니다.",
        "area": null,
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Heydar Aliyev Center, Baku",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "이 앞에 보이는이 멋진 건물이 헤이다를 REF 센터인데요",
            "timestampSec": 670
          },
          {
            "quote": "아제르바이잔의 유명한 건축물들은 모두 여기서 모형을 만들어 놨어요",
            "timestampSec": 731
          }
        ],
        "geocodeQuery": "Heydar Aliyev Center, Baku",
        "mapName": "Heydar Aliyev Center",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.3958984,
          "lng": 49.8678151
        }
      },
      {
        "names": {
          "asShown": "숨가이트",
          "ko": "숨가이트",
          "en": "Sumqayit"
        },
        "category": "CITY",
        "timestampSec": 833,
        "summary": "시골에서 현지 가정들을 방문해 환대와 전통 음식을 경험한다.",
        "city": "숨가이트",
        "countryCode": "AZ",
        "mapQuery": "Sumqayit, Azerbaijan",
        "confidence": 0.9,
        "order": 5,
        "geocodeQuery": "Sumqayit, Azerbaijan",
        "approxLocation": {
          "lat": 40.5854765,
          "lng": 49.6317411
        }
      }
    ],
    "foods": [
      {
        "name": "로쿰",
        "timestampSec": 248,
        "summary": "달콤하고 과일 씨앗이 들어 있어 고소하다고 맛을 설명합니다.",
        "eatenAt": "야실 바자르"
      },
      {
        "name": "차",
        "timestampSec": 344,
        "summary": "더운 날씨에도 시장에서 뜨거운 차를 마시며 함께 먹으면 맛있다고 합니다.",
        "eatenAt": "야실 바자르"
      },
      {
        "name": "빵",
        "timestampSec": 442,
        "summary": "모스크에서 건네받아 먹고 맛있다고 말합니다.",
        "eatenAt": "헤이다르 모스크"
      },
      {
        "name": "청포도",
        "timestampSec": 969,
        "summary": "시골에서 싱싱한 포도를 받아 먹고 한국 포도보다 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "사프란 차",
        "timestampSec": 1371,
        "summary": "귀한 차라며 현지 가족에게 대접받습니다.",
        "eatenAt": null
      },
      {
        "name": "아프가니스탄 가정식",
        "timestampSec": 1403,
        "summary": "아프가니스탄 음식을 처음 먹으며 쌀알이 한국 쌀보다 길쭉하다고 설명합니다.",
        "eatenAt": null
      },
      {
        "name": "수박과 포도",
        "timestampSec": 1496,
        "summary": "다른 가정에 방문하며 선물할 과일을 사고, 주민들이 과일을 내어 줍니다.",
        "eatenAt": null
      },
      {
        "name": "호두와 설탕을 넣은 전병 과자",
        "timestampSec": 1590,
        "summary": "전병에 설탕과 호두 등 견과류를 섞어 만든 전통 과자를 차와 함께 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "석류 주스",
        "timestampSec": 1856,
        "summary": "석류를 바로 짜 만든 시원한 주스를 마십니다.",
        "eatenAt": null
      },
      {
        "name": "케밥",
        "timestampSec": 1980,
        "summary": "저녁 식사로 케밥을 먹으며 치즈가 든 큰 빵도 맛봅니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "4mSZILigoH8",
      "canonicalUrl": "https://www.youtube.com/watch?v=4mSZILigoH8",
      "title": "[은퇴 후 코카서스 3국] 아제르바이잔(3) 시골 마을 쉐키에 가면 생기는 일",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-09-27T03:08:35Z",
      "lengthSeconds": 2129,
      "thumbnailUrl": "https://i.ytimg.com/vi/4mSZILigoH8/maxresdefault.jpg",
      "summary": "바쿠에서 버스로 셰키에 도착해 현지 식당과 시장을 둘러보고, 셰키 칸 궁전과 카라반사라이를 방문합니다. 현지인들과 어울리며 음식을 맛보고 셰키 여행을 마무리합니다."
    },
    "itinerary": [
      {
        "city": "바쿠",
        "cityEn": "Baku",
        "countryCode": "AZ",
        "fromSec": 0
      },
      {
        "city": "셰키",
        "cityEn": "Sheki",
        "countryCode": "AZ",
        "fromSec": 227
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "바쿠",
          "ko": "바쿠",
          "en": "Baku"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "버스 터미널에서 표를 사고 쉐키로 향하는 장거리 버스에 올랐다.",
        "city": "바쿠",
        "countryCode": "AZ",
        "mapQuery": "Baku, Azerbaijan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Baku, Azerbaijan",
        "approxLocation": {
          "lat": 40.4092617,
          "lng": 49.8670924
        }
      },
      {
        "names": {
          "asShown": "셰키",
          "ko": "셰키",
          "en": "Sheki"
        },
        "category": "CITY",
        "timestampSec": 227,
        "summary": "칸의 여름 궁전과 카라반사라이, 시장을 둘러보고 현지 음식과 차를 즐겼다.",
        "city": "셰키",
        "countryCode": "AZ",
        "mapQuery": "Sheki, Azerbaijan",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Sheki, Azerbaijan",
        "approxLocation": {
          "lat": 41.1974753,
          "lng": 47.1571241
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "카라반 레스토랑",
          "ko": "카라반 레스토랑",
          "en": "Caravan Restaurant",
          "local": null
        },
        "category": "FOOD",
        "timestampSec": 573,
        "summary": "전통 음식을 먹으며 물담배를 피우는 사람들과 현지 가수들을 만납니다.",
        "area": null,
        "city": "셰키",
        "countryCode": "AZ",
        "mapQuery": "Caravan Restaurant, Sheki",
        "confidence": 0.74,
        "evidence": [
          {
            "quote": "이 동네에서 가장 유명한 음식점이래 전통음식을 파는 카라반 레스토랑이라고 하는데요",
            "timestampSec": 573
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "칸 공전",
          "ko": "셰키 칸 궁전",
          "en": "Palace of Shaki Khans",
          "local": "Şəki xanlarının sarayı"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 994,
        "summary": "칸의 여름 궁전을 둘러보고, 내부 촬영이 금지돼 있어 장식과 구조를 설명합니다.",
        "area": "유카리 바시",
        "city": "셰키",
        "countryCode": "AZ",
        "mapQuery": "Palace of Shaki Khans, Sheki",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "아 드디어 이제 칸 공전에 왔습니다 칸이 여름 궁전으로 사용했던 곳인데요",
            "timestampSec": 994
          },
          {
            "quote": "궁전 내부에는 일체 촬영 못하게 해서요",
            "timestampSec": 1057
          }
        ],
        "geocodeQuery": "Palace of Shaki Khans, Sheki",
        "mapName": "Şəki Xan Sarayı (The Palace of Shaki Khans)",
        "mapNameScore": 0.77,
        "approxLocation": {
          "lat": 41.2044097,
          "lng": 47.1976291
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "카라반 사나이",
          "ko": "셰키 카라반사라이",
          "en": "Sheki Caravanserai",
          "local": "Yuxarı Karvansaray"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1088,
        "summary": "실크로드 상인들의 숙소였던 곳에서 우물과 마구간, 창고, 객실의 용도를 설명합니다.",
        "area": "유카리 바시",
        "city": "셰키",
        "countryCode": "AZ",
        "mapQuery": "Sheki Caravanserai, Sheki",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "카라반 사나이인데요 동서무역을 할 때에 실크로드로 오고 갔던 그 상인들의 숙소였습니다",
            "timestampSec": 1088
          },
          {
            "quote": "1층은 마구간으로 사용했다는 것과 그 다음에 이제 물품 창고",
            "timestampSec": 1120
          }
        ],
        "geocodeQuery": "Sheki Caravanserai, Sheki",
        "mapName": "Karvansaray",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 41.2010549,
          "lng": 47.1933601
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "레자뜨",
          "ko": "레자트 레스토랑",
          "en": "Lezzet Restaurant",
          "local": "Ləzzət"
        },
        "category": "FOOD",
        "timestampSec": 1586,
        "summary": "시장 안 식당에서 빵과 밥을 대접받고 음식이 맛있다며 추천합니다.",
        "area": null,
        "city": "셰키",
        "countryCode": "AZ",
        "mapQuery": "Lezzet Restaurant, Sheki",
        "confidence": 0.62,
        "evidence": [
          {
            "quote": "시장 오기에 있는 식당인데요 여기서 좀 여기를 좀 해야 되겠어",
            "timestampSec": 1586
          },
          {
            "quote": "원래 레저 야 레자뜨라고 여기 시장 한강 북한에 있는데 음식도 맛있으니까 여기 찾아오세요",
            "timestampSec": 1801
          }
        ],
        "geocodeQuery": "Lezzet Restaurant, Sheki",
        "mapName": "Ləzzət",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.1995641,
          "lng": 47.1755837
        }
      }
    ],
    "foods": [
      {
        "name": "양고기 케밥",
        "timestampSec": 159,
        "summary": "휴게소에서 구운 양고기 케밥을 먹으며, 곁들인 음식은 짜고 시큼하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "약과",
        "timestampSec": 476,
        "summary": "한국 약과를 현지 차와 함께 먹으면 궁합이 잘 맞는다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "빵을 넣어 먹는 전통 음식",
        "timestampSec": 745,
        "summary": "빵을 썰어 넣어 먹으며 맛이 기가 막히다고 감탄합니다.",
        "eatenAt": "카라반 레스토랑"
      },
      {
        "name": "알랑미 밥",
        "timestampSec": 1676,
        "summary": "시장 식당에서 밥과 빵을 대접받고, 쌀이 알랑미라고 소개합니다.",
        "eatenAt": "레자트 레스토랑"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "hdQG2K79H3E",
      "canonicalUrl": "https://www.youtube.com/watch?v=hdQG2K79H3E",
      "title": "[은퇴 후 코카서스 3국] 조지아(1) 나홀로 걸어서 조지아 국경 넘다!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-10-05T00:17:30Z",
      "lengthSeconds": 1641,
      "thumbnailUrl": "https://i.ytimg.com/vi/hdQG2K79H3E/maxresdefault.jpg",
      "summary": "아제르바이잔에서 조지아로 국경을 넘어 시그나기에 도착해 보드베 수도원을 둘러보고, 카페와 성벽을 방문합니다. 현지 와인과 차차, 돼지고기 샤슬릭 등을 소개합니다."
    },
    "itinerary": [
      {
        "city": "시그나기",
        "cityEn": "Sighnaghi",
        "countryCode": "GE",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "시그나기",
          "ko": "시그나기",
          "en": "Sighnaghi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "게스트하우스에 머물며 보드베 수도원과 시그나기의 성벽·골목을 둘러보고 현지 와인과 음식을 즐겼다.",
        "city": "시그나기",
        "countryCode": "GE",
        "mapQuery": "Sighnaghi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Sighnaghi, Georgia",
        "approxLocation": {
          "lat": 41.6200278,
          "lng": 45.922355
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "보드배 수도원",
          "ko": "보드베 수도원",
          "en": "Bodbe Monastery",
          "local": "ბოდბის მონასტერი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 405,
        "summary": "성 니노의 무덤이 있어 조지아 사람들에게 역사적 의미가 깊은 수도원이라며 둘러봅니다.",
        "area": null,
        "city": "시그나기",
        "countryCode": "GE",
        "mapQuery": "Bodbe Monastery, Sighnaghi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "수도원이 굉장히 유명하거든요 우리 호스트가 차로 태워서 주겠다고 여기 먼저 알아서 왔습니다",
            "timestampSec": 405
          },
          {
            "quote": "보드백 수도원이었습니다",
            "timestampSec": 473
          }
        ],
        "geocodeQuery": "Bodbe Monastery, Sighnaghi",
        "mapName": "Bodbe Monastery Complex",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 41.6063387,
          "lng": 45.9324862
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "뷰티뷰",
          "ko": "뷰티 뷰 카페",
          "en": "Beauty View",
          "local": null
        },
        "category": "CAFE",
        "timestampSec": 1100,
        "summary": "비를 피해 쉬며 카페 주인과 손님들을 만나고 주변 풍경을 소개합니다.",
        "area": null,
        "city": "시그나기",
        "countryCode": "GE",
        "mapQuery": "Beauty View, Sighnaghi",
        "confidence": 0.72,
        "evidence": [
          {
            "quote": "뷰티뷰라는 카페인데요",
            "timestampSec": 1100
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "성",
          "ko": "시그나기 성벽",
          "en": "Sighnaghi City Wall",
          "local": "სიღნაღის გალავანი"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1397,
        "summary": "주변의 침입을 막으려고 만든 약 5km 길이의 성벽에 올라 걸으며 기념사진을 찍습니다.",
        "area": null,
        "city": "시그나기",
        "countryCode": "GE",
        "mapQuery": "Sighnaghi City Wall, Sighnaghi",
        "confidence": 0.89,
        "evidence": [
          {
            "quote": "이 성은 있잖아요이 주변에서 자꾸 여기 시그널을 침범을 해서 그걸 막기 위해서 만들어졌다고 하는데요 한 5km 정도 된다고 합니다",
            "timestampSec": 1397
          },
          {
            "quote": "아 성벽에 올라왔어요 길이 좁구나",
            "timestampSec": 1427
          }
        ],
        "geocodeQuery": "Sighnaghi City Wall, Sighnaghi",
        "mapName": "Sighnaghi Wall",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 41.6234773,
          "lng": 45.9242027
        }
      }
    ],
    "foods": [
      {
        "name": "조지아 와인",
        "timestampSec": 507,
        "summary": "포도뿐 아니라 잎과 뿌리도 넣어 항아리에서 발효해 다양한 향이 난다고 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "차차",
        "timestampSec": 786,
        "summary": "도수가 52도인 조지아 술로, 향이 좋다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "빵, 야채 샐러드, 꿀",
        "timestampSec": 786,
        "summary": "아침 식사로 빵과 야채 샐러드, 꿀을 받았다고 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "돼지고기 샤슬릭",
        "timestampSec": 1488,
        "summary": "포도나무 줄기로 구운 돼지고기 샤슬릭에 고춧가루를 뿌려 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "치즈를 넣은 양송이 요리",
        "timestampSec": 1488,
        "summary": "치즈가 들어가 다소 느끼하다며 한국에서 가져온 고춧가루를 곁들입니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "uv_1R_nca6g",
      "canonicalUrl": "https://www.youtube.com/watch?v=uv_1R_nca6g",
      "title": "[은퇴 후 코카서스 3국] 조지아(2) 와인의 본고장 조지아 텔라비!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-10-11T09:00:18Z",
      "lengthSeconds": 1430,
      "thumbnailUrl": "https://i.ytimg.com/vi/uv_1R_nca6g/maxresdefault.jpg",
      "summary": "텔라비의 시장과 요새를 둘러보고, 알라베르디 성당과 이칼토 수도원을 거쳐 슈미 와이너리에서 조지아의 크베브리 와인 제조 과정을 살펴봅니다. 현지 음식과 와인도 맛봅니다."
    },
    "itinerary": [
      {
        "city": "텔라비",
        "cityEn": "Telavi",
        "countryCode": "GE",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "텔라비",
          "ko": "텔라비",
          "en": "Telavi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "시장과 요새를 둘러보고 알라베르디 성당·이칼토 수도원과 슈미 와이너리를 방문했다.",
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Telavi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Telavi, Georgia",
        "approxLocation": {
          "lat": 41.9196978,
          "lng": 45.4701905
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "텔라비 요새",
          "ko": "바토니스 치헤",
          "en": "Batonis Tsikhe",
          "local": "ბატონის ციხე"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 478,
        "summary": "1664년에 지어졌다는 요새를 둘러보고 내부 박물관은 관람 시간이 끝나 들어가지 못했다며 텔라비 전경을 살펴봅니다.",
        "area": null,
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Batonis Tsikhe, Telavi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "텔라비 요새는 1664년 카이티 왕 아 7 2세에 의해서 지어졌다고 하는데요",
            "timestampSec": 478
          },
          {
            "quote": "아 요새에서 내려다 보면 텔라비 전경 있데요",
            "timestampSec": 541
          }
        ],
        "geocodeQuery": "Batonis Tsikhe, Telavi",
        "mapName": "Batonistsikhe",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.9173052,
          "lng": 45.4760277
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "알베르디 성당",
          "ko": "알라베르디 수도원",
          "en": "Alaverdi Monastery",
          "local": "ალავერდის მონასტერი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 799,
        "summary": "성당의 건립과 파괴·재건 역사를 설명하고, 내부에 들어갈 수 없어 아쉬워합니다.",
        "area": null,
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Alaverdi Monastery, Telavi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "알베르디 성당인데요 11세기에 조지아의 왕인 그 바그라 3세 의해서 지어졌다고 하는데요",
            "timestampSec": 799
          },
          {
            "quote": "지금 들어갈 수가 없네요",
            "timestampSec": 829
          }
        ],
        "geocodeQuery": "Alaverdi Monastery, Telavi",
        "mapName": "Alaverdi Monastery",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.032484,
          "lng": 45.3772068
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "이칼 수도원",
          "ko": "이칼토 수도원",
          "en": "Ikalto Monastery",
          "local": "იყალთოს მონასტერი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 924,
        "summary": "6세기에 세워진 조지아 정교회 수도원이라며 침략으로 파괴된 뒤 복원됐지만 완전하지는 않다고 설명합니다.",
        "area": null,
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Ikalto Monastery, Telavi",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "아 드디어 이칼 수도원에 왔는데요 조지아 정의 수도원이에요",
            "timestampSec": 924
          },
          {
            "quote": "이 수도원은 6세기에 조지아의 그 수도사 이갈로에게 of 수도원입니다",
            "timestampSec": 924
          }
        ],
        "geocodeQuery": "Ikalto Monastery, Telavi",
        "mapName": "Ikalto Monastery",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.9373621,
          "lng": 45.3811438
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "슈미 와이너리",
          "ko": "슈미 와이너리",
          "en": "Shumi Winery",
          "local": "შუმი"
        },
        "category": "OTHER",
        "timestampSec": 987,
        "summary": "포도를 으깨는 수확철 작업을 보고 크베브리 항아리 숙성 방식과 조지아 와인의 특징을 소개합니다.",
        "area": null,
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Shumi Winery, Telavi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "다음은 슈미 와이너리라고 아주 이여서 제일 큰 와이너리가 있는데 거기 가려고 하는데",
            "timestampSec": 987
          },
          {
            "quote": "와 이런 포데 이걸 갖다 지금 진 밟으니까 너무 아까 어 미끄럽다",
            "timestampSec": 1187
          },
          {
            "quote": "항아리거미 그어 같은 항아리인 여기다 숙성을 시키는 겁니다",
            "timestampSec": 1121
          }
        ],
        "geocodeQuery": "Shumi Winery, Telavi",
        "mapName": "Shumi Estate",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 41.8997429,
          "lng": 45.569015
        }
      }
    ],
    "foods": [
      {
        "name": "처치켈라",
        "timestampSec": 164,
        "summary": "견과류를 포도즙으로 감싸 만든 간식으로, 달지 않고 쫄깃하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "하차푸리",
        "timestampSec": 381,
        "summary": "달걀과 치즈가 들어간 조지아식 빵을 맛있게 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "조지아 와인",
        "timestampSec": 414,
        "summary": "식사와 함께 와인을 주문해 마시고, 이전에 맛본 와인보다 더 좋다고 평합니다.",
        "eatenAt": null
      },
      {
        "name": "하르초",
        "timestampSec": 448,
        "summary": "쌀과 부드러운 송아지고기가 들어간 국물 요리를 맛봅니다.",
        "eatenAt": null
      },
      {
        "name": "크베브리 와인",
        "timestampSec": 1282,
        "summary": "와이너리에서 항아리 숙성 와인을 맛봅니다.",
        "eatenAt": "슈미 와이너리"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "CCVLEmDsO8M",
      "canonicalUrl": "https://www.youtube.com/watch?v=CCVLEmDsO8M",
      "title": "[은퇴 후 코카서스3국] 조지아(3) 수도 트빌리시 여행 1편",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-10-17T06:09:43Z",
      "lengthSeconds": 1321,
      "thumbnailUrl": "https://i.ytimg.com/vi/CCVLEmDsO8M/maxresdefault.jpg",
      "summary": "텔라비에서 트빌리시로 이동한 뒤 구도심을 둘러보고, 벼룩시장과 조지아 국회의사당을 소개합니다. 이어 성삼위일체 대성당을 방문하고 게스트하우스에서 우크라이나 난민의 이야기를 듣습니다."
    },
    "itinerary": [
      {
        "city": "텔라비",
        "cityEn": "Telavi",
        "countryCode": "GE",
        "fromSec": 0
      },
      {
        "city": "트빌리시",
        "cityEn": "Tbilisi",
        "countryCode": "GE",
        "fromSec": 169
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "텔라비",
          "ko": "텔라비",
          "en": "Telavi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "여행을 마치고 공유 택시를 기다려 트빌리시로 출발했다.",
        "city": "텔라비",
        "countryCode": "GE",
        "mapQuery": "Telavi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Telavi, Georgia",
        "approxLocation": {
          "lat": 41.9196978,
          "lng": 45.4701905
        }
      },
      {
        "names": {
          "asShown": "트빌리시",
          "ko": "트빌리시",
          "en": "Tbilisi"
        },
        "category": "CITY",
        "timestampSec": 169,
        "summary": "숙소를 찾아 헤맨 뒤 구도심 시장과 성삼위일체 대성당을 둘러봤다.",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Tbilisi, Georgia",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Tbilisi, Georgia",
        "approxLocation": {
          "lat": 41.6938026,
          "lng": 44.8015168
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "국회의사당",
          "ko": "조지아 국회의사당",
          "en": "Parliament of Georgia",
          "local": "საქართველოს პარლამენტი"
        },
        "category": "INSTITUTION",
        "timestampSec": 777,
        "summary": "길가의 멋진 건물을 학생에게 물어 조지아 국회의사당이라고 소개합니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Parliament of Georgia, Tbilisi",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "이 멋진 건물이 있어요 그랬더니 이게 뭐냐고 학생한테 물어봤더니 이게 국회의사당이 하네요",
            "timestampSec": 777
          }
        ],
        "geocodeQuery": "Parliament of Georgia, Tbilisi",
        "mapName": "Parliament of Georgia",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6967766,
          "lng": 44.7985218
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "육 시장",
          "ko": "드라이 브리지 마켓",
          "en": "Dry Bridge Market",
          "local": "მშრალი ხიდის ბაზრობა"
        },
        "category": "MARKET",
        "timestampSec": 807,
        "summary": "세계 지도와 오래된 생활용품을 파는 상인들을 둘러보며 시장을 소개합니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Dry Bridge Market, Tbilisi",
        "confidence": 0.88,
        "evidence": [
          {
            "quote": "결국 시장을 찾아가는데요",
            "timestampSec": 777
          },
          {
            "quote": "육 시장에 왔데요 아 이분은 또지도 세계 지도를 하시는데요",
            "timestampSec": 807
          }
        ],
        "geocodeQuery": "Dry Bridge Market, Tbilisi",
        "mapName": "Dry Bridge Market",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.7009962,
          "lng": 44.8031177
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "3위일체 대성당",
          "ko": "트빌리시 성삼위일체 대성당",
          "en": "Holy Trinity Cathedral of Tbilisi",
          "local": "თბილისის წმინდა სამების საკათედრო ტაძარი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 867,
        "summary": "멀리서 성삼위일체 대성당을 가리킨 뒤 찾아가 규모와 건축, 내부의 성화를 소개합니다.",
        "area": "아블라바리",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Holy Trinity Cathedral of Tbilisi, Tbilisi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "멀리 성당이 하나 보이는데 3위일체 대성당입니다",
            "timestampSec": 867
          },
          {
            "quote": "조지아 트리빌 시에 있는 성삼위일체 대성당에 와 있는데요",
            "timestampSec": 897
          }
        ],
        "geocodeQuery": "Holy Trinity Cathedral of Tbilisi, Tbilisi",
        "mapName": "Holy Trinity Cathedral of Tbilisi",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6976625,
          "lng": 44.8164531
        }
      }
    ],
    "foods": []
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "5UPxHhrMd4A",
      "canonicalUrl": "https://www.youtube.com/watch?v=5UPxHhrMd4A",
      "title": "[은퇴 후 코카서스 3국] 조지아(4) 지금 당장 트빌리시에 가야하는 이유 #조지아 #트빌리시",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-10-24T12:29:18Z",
      "lengthSeconds": 1611,
      "thumbnailUrl": "https://i.ytimg.com/vi/5UPxHhrMd4A/maxresdefault.jpg",
      "summary": "트빌리시의 루스타벨리 거리와 구시가지 명소를 둘러보고, 지하철을 타고 대형 재래시장을 방문해 현지인들과 음식을 나눕니다. 유황 온천과 메이다니 바자르, 메테히 교회, 나리칼라 요새와 조지아의 어머니상까지 찾아갑니다."
    },
    "itinerary": [
      {
        "city": "트빌리시",
        "cityEn": "Tbilisi",
        "countryCode": "GE",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "트빌리시",
          "ko": "트빌리시",
          "en": "Tbilisi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "시내 거리와 시장을 둘러보고 조지아 음식과 와인을 맛본 뒤 온천과 유적, 야경을 즐겼다.",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Tbilisi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tbilisi, Georgia",
        "approxLocation": {
          "lat": 41.6938026,
          "lng": 44.8015168
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "루스타 밸리 스트리트",
          "ko": "쇼타 루스타벨리 거리",
          "en": "Shota Rustaveli Avenue",
          "local": "შოთა რუსთაველის გამზირი"
        },
        "category": "STREET",
        "timestampSec": 63,
        "summary": "트빌리시에서 쇼핑몰과 레스토랑, 카페가 모여 있는 번화한 거리라며 걷습니다.",
        "area": "루스타벨리",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Shota Rustaveli Avenue, Tbilisi",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "루스타 밸리 스트리트 루스타 밸리 거리를 걷고 있는데요 여기가 태블리 시에서 가장 좀 핫한 곳 쇼핑몰이라 그가 레스토랑 카페가 이제 모여 있는 곳인데요",
            "timestampSec": 63
          }
        ],
        "geocodeQuery": "Shota Rustaveli Avenue, Tbilisi",
        "mapName": "Shota Rustaveli Ave",
        "mapNameScore": 0.91,
        "approxLocation": {
          "lat": 41.6997954,
          "lng": 44.7968214
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "평화의 다리",
          "ko": "평화의 다리",
          "en": "Bridge of Peace",
          "local": "მშვიდობის ხიდი"
        },
        "category": "ATTRACTION",
        "timestampSec": 95,
        "summary": "2010년에 지어진 다리라며 2008년 조지아 전쟁 이후의 배경을 설명합니다.",
        "area": "구시가지",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Bridge of Peace, Tbilisi",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "평화의 다리인데요 2010년도에 만들어졌습니다",
            "timestampSec": 95
          }
        ],
        "geocodeQuery": "Bridge of Peace, Tbilisi",
        "mapName": "Bridge of Peace",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6930019,
          "lng": 44.8082861
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "시온 대성당",
          "ko": "시오니 대성당",
          "en": "Sioni Cathedral",
          "local": "სიონის ტაძარი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 195,
        "summary": "평화의 다리 근처에 있는 오래된 성당이라며 약 1500년 전에 지어졌다고 소개합니다.",
        "area": "구시가지",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Sioni Cathedral, Tbilisi",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "평화의 다리 근처인데요 시온 대성당입니다 이것이 지어진 것은 6세기형이라고 하는데요 지금으로부터 약 1500년 전에 지어진 것이니까",
            "timestampSec": 195
          }
        ],
        "geocodeQuery": "Sioni Cathedral, Tbilisi",
        "mapName": "트빌리시의 시온 대성당",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 41.6913375,
          "lng": 44.8075334
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "스타밸리 메로",
          "ko": "루스타벨리 지하철역",
          "en": "Rustaveli Metro Station",
          "local": "რუსთაველი"
        },
        "category": "TRANSPORT",
        "timestampSec": 360,
        "summary": "재래시장에 가려고 지하철을 타며 역의 깊은 에스컬레이터와 역사에 관해 말합니다.",
        "area": "루스타벨리",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Rustaveli Metro Station, Tbilisi",
        "confidence": 0.72,
        "evidence": [
          {
            "quote": "아 스타밸리 메로라 돼 있네요 메트로 메트로 그이 철 깊이 좀 보세요 진짜 까맣게 깊어",
            "timestampSec": 360
          }
        ],
        "geocodeQuery": "루스타벨리 지하철역 트빌리시",
        "mapName": "Rustaveli M/S",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 41.7041587,
          "lng": 44.789576
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "제대 시장",
          "ko": "데저터 바자르",
          "en": "Dezerter Bazaar",
          "local": "დეზერტირების ბაზარი"
        },
        "category": "MARKET",
        "timestampSec": 426,
        "summary": "의류와 신발, 식재료, 과일 등을 파는 규모가 큰 재래시장이라며 구경합니다.",
        "area": "스테이션 스퀘어",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Dezerter Bazaar, Tbilisi",
        "confidence": 0.84,
        "evidence": [
          {
            "quote": "아 여기 제대 시장인데요 노점 상이네 완전히 옷가지를 파는 사람들",
            "timestampSec": 426
          },
          {
            "quote": "여기 스테이션 스퀘어에 있는 시장 한 어기에 있는 환전소가 가장 좋네요",
            "timestampSec": 487
          },
          {
            "quote": "이 제리 시장이 여러 섹션으로 나눠져 있는데요 옷을 파는 것 그리고 지금처럼 뭐 빵을 넣거나 식료품을 파는 거 그다음에 과일을 파는 것",
            "timestampSec": 899
          }
        ],
        "geocodeQuery": "Dezerter Bazaar, Tbilisi",
        "mapName": "Dezerter Bazaar",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.7213493,
          "lng": 44.7941502
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "로얄 베",
          "ko": "로열 바스",
          "en": "Royal Bath",
          "local": null
        },
        "category": "ACTIVITY",
        "timestampSec": 1061,
        "summary": "온천 시설을 둘러보지만 한 시간 이용료가 비싸다며 다른 곳으로 이동합니다.",
        "area": "아바노투바니",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Royal Bath, Tbilisi",
        "confidence": 0.58,
        "evidence": [
          {
            "quote": "로얄 베라고 돼 있네요 나이스 굿",
            "timestampSec": 1061
          },
          {
            "quote": "값이 너무 비싸 12만 5천원이야 한 시간에 아이고 오마이갓",
            "timestampSec": 1125
          }
        ],
        "geocodeQuery": "Royal Bath, Tbilisi",
        "mapName": "Royal Bath • სამეფო აბანო",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 41.6881989,
          "lng": 44.8109246
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "메일단 바자르",
          "ko": "메이다니 바자르",
          "en": "Meidan Bazaar",
          "local": "მეიდან ბაზარი"
        },
        "category": "MARKET",
        "timestampSec": 1188,
        "summary": "관광객을 위해 정돈된 지하 시장이라며 꿀 등 기념품을 구경합니다.",
        "area": "구시가지",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Meidan Bazaar, Tbilisi",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "메이단 바자라 그요 한국분들이 여기 많이 고론 했더라고요 아 여기는 보니깐 아주 깔끔하고 정돈이 잘돼 있어요",
            "timestampSec": 1188
          },
          {
            "quote": "지하에 돼 있는데요 네 꿀도 아주 이쁘게 포장이 돼 있어요 조지아 꿀이 정말 좋다고 하더라고요 메일단 바자르 있습니다",
            "timestampSec": 1218
          }
        ],
        "geocodeQuery": "Meidan Bazaar, Tbilisi",
        "mapName": "Meidan Bazar",
        "mapNameScore": 0.95,
        "approxLocation": {
          "lat": 41.6897108,
          "lng": 44.8090951
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "메테히 송모 교회",
          "ko": "메테히 교회",
          "en": "Metekhi Church",
          "local": "მეტეხის ღვთისმშობლის შობის ტაძარი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 1218,
        "summary": "절벽 위에 아슬아슬하게 자리한 13세기 교회라고 소개합니다.",
        "area": "메테히",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Metekhi Church, Tbilisi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "메테히 송모 교회인데요 13세기에 지어졌다고 합니다 알강 절벽위에 아주 아슬아슬하게 지어져 있네요",
            "timestampSec": 1218
          }
        ],
        "geocodeQuery": "Metekhi Church, Tbilisi",
        "mapName": "Metekhi church of the Nativity of the Mother of God",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 41.6902072,
          "lng": 44.8111695
        }
      },
      {
        "order": 10,
        "names": {
          "asShown": "나리칼라 요새",
          "ko": "나리칼라 요새",
          "en": "Narikala Fortress",
          "local": "ნარიყალას ციხე"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1248,
        "summary": "케이블카를 타고 올라가며 요새의 역사와 폐허를 둘러봅니다.",
        "area": "구시가지",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Narikala Fortress, Tbilisi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "저 언덕 위에 선 같은 것이 하나 보이는데요 나리칼라 요새라고 합니다",
            "timestampSec": 1218
          },
          {
            "quote": "나리칼라 요새인데 4세기경에 지어졌고 13세기 때에 몽골에 의해서 파괴됐다고 합니다",
            "timestampSec": 1468
          }
        ],
        "geocodeQuery": "Narikala Fortress, Tbilisi",
        "mapName": "Narikala Fortress",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6880478,
          "lng": 44.808764
        }
      },
      {
        "order": 11,
        "names": {
          "asShown": "조재 어머니 상",
          "ko": "조지아의 어머니상",
          "en": "Kartlis Deda",
          "local": "ქართლის დედა"
        },
        "category": "ATTRACTION",
        "timestampSec": 1468,
        "summary": "와인잔과 칼을 든 동상의 상징과 조지아 여성을 기리는 의미를 설명합니다.",
        "area": "솔로라키 언덕",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Kartlis Deda, Tbilisi",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "또 높은 곳에는 조재 어머니 상이 있는데요 왼쪽에는 포도주 잔을 들고 있는데 그 포도주의 의미는 풍요와 다산을 의미하고요",
            "timestampSec": 1468
          }
        ],
        "geocodeQuery": "Kartlis Deda, Tbilisi",
        "mapName": "조지아의 어머니",
        "mapNameScore": 0.92,
        "approxLocation": {
          "lat": 41.6881503,
          "lng": 44.8045239
        }
      }
    ],
    "foods": [
      {
        "name": "커피",
        "timestampSec": 63,
        "summary": "길거리에서 500원가량 내고 마신 커피가 진하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "조지아 와인",
        "timestampSec": 164,
        "summary": "식당에서 큰 와인 한 병을 선물로 받아 돼지고기와 함께 마십니다.",
        "eatenAt": null
      },
      {
        "name": "돼지고기 샤슬릭",
        "timestampSec": 195,
        "summary": "주문한 돼지고기 꼬치구이를 점심으로 먹으며 돼지고기를 먹을 수 있어 좋다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "빵",
        "timestampSec": 548,
        "summary": "시장 빵집에서 큰 빵을 맛보고 맛있다고 말합니다.",
        "eatenAt": "데저터 바자르"
      },
      {
        "name": "치즈",
        "timestampSec": 613,
        "summary": "시장 사람들에게 권유받아 안주로 치즈를 맛봅니다.",
        "eatenAt": "데저터 바자르"
      },
      {
        "name": "통닭",
        "timestampSec": 613,
        "summary": "시장 사람들에게 통닭도 먹으라는 권유를 받으며 음식을 나눠 먹습니다.",
        "eatenAt": "데저터 바자르"
      },
      {
        "name": "산딸기",
        "timestampSec": 965,
        "summary": "시장 과일을 사서 맛보고 자두 맛도 나며 약간 새콤달콤하다고 합니다.",
        "eatenAt": "데저터 바자르"
      },
      {
        "name": "과일",
        "timestampSec": 997,
        "summary": "시장 과일을 맛보며 신맛이 난다고 말합니다.",
        "eatenAt": "데저터 바자르"
      },
      {
        "name": "터키식 커피",
        "timestampSec": 1406,
        "summary": "불로 가열해 만드는 방식과 터키에서 마셨을 때 맛있었던 기억을 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "과일 아이스크림",
        "timestampSec": 1437,
        "summary": "초콜릿과 과일을 넣은 아이스크림을 보며 달 것 같다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "7N7mXMoD_w4",
      "canonicalUrl": "https://www.youtube.com/watch?v=7N7mXMoD_w4",
      "title": "[은퇴  후 코카서스 3국] 조지아(5) 길위에서 만난 친구들과 웃고 울며 추억을 남기다.",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-11-04T00:07:38Z",
      "lengthSeconds": 1526,
      "thumbnailUrl": "https://i.ytimg.com/vi/7N7mXMoD_w4/maxresdefault.jpg",
      "summary": "트빌리시에서 카즈베기 방향으로 이동하며 진발리 호수와 성을 둘러보고 게르게티 성삼위일체 성당을 방문합니다. 여행 중 만난 사람들과 추억을 나눈 뒤 주타 트레킹에 나서 차우키 호수까지 걷습니다."
    },
    "itinerary": [
      {
        "city": "트빌리시",
        "cityEn": "Tbilisi",
        "countryCode": "GE",
        "fromSec": 0
      },
      {
        "city": "스테판츠민다",
        "cityEn": "Stepantsminda",
        "countryCode": "GE",
        "fromSec": 427
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "트빌리시",
          "ko": "트빌리시",
          "en": "Tbilisi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "시내 여행사에서 카즈베기 등으로 가는 여행 상품을 알아보고 출발했다.",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Tbilisi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tbilisi, Georgia",
        "approxLocation": {
          "lat": 41.6938026,
          "lng": 44.8015168
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "진발 호수",
          "ko": "진발리 저수지",
          "en": "Zhinvali Reservoir",
          "local": "ჟინვალის წყალსაცავი"
        },
        "category": "NATURE",
        "timestampSec": 68,
        "summary": "아라그비강을 막아 만든 조지아 최대 호수라며 옥빛 물을 보여줍니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Zhinvali Reservoir, Tbilisi",
        "confidence": 0.88,
        "evidence": [
          {
            "quote": "첫 번째 들린 곳이 이제 발이라는 곳인데요 진발 호수라는 것인데요 여기가 이제 인공 호로 만들어졌어요",
            "timestampSec": 68
          }
        ],
        "geocodeQuery": "Zhinvali Reservoir, Tbilisi",
        "mapName": "Zhinvali Reservoir",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.1523241,
          "lng": 44.7680639
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "아성",
          "ko": "아나누리 요새",
          "en": "Ananuri Fortress",
          "local": "ანანურის ციხე"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 137,
        "summary": "17세기에 지어진 성으로 소개하며 호수와 어우러진 풍경과 내부를 보여줍니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Ananuri Fortress, Tbilisi",
        "confidence": 0.68,
        "evidence": [
          {
            "quote": "17세기에 지어졌다고 하니까 지금으로부터 한 400년 정도 됐고요",
            "timestampSec": 137
          },
          {
            "quote": "아름다운 성도요 17세기에 또 페르시아의 침략을 받아서 파괴됐다고 합니다",
            "timestampSec": 175
          }
        ],
        "geocodeQuery": "Ananuri Fortress, Tbilisi",
        "mapName": "Ananuri Fortress Complex",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 42.1638157,
          "lng": 44.7029898
        }
      },
      {
        "names": {
          "asShown": "스테판츠민다",
          "ko": "스테판츠민다",
          "en": "Stepantsminda"
        },
        "category": "CITY",
        "timestampSec": 427,
        "summary": "게르게티 삼위일체 성당을 방문하고 1박한 뒤 주타에서 트레킹을 즐겼다.",
        "city": "스테판츠민다",
        "countryCode": "GE",
        "mapQuery": "Stepantsminda, Georgia",
        "confidence": 0.9,
        "order": 4,
        "geocodeQuery": "Stepantsminda, Georgia",
        "approxLocation": {
          "lat": 42.6583174,
          "lng": 44.6409521
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "게르게티 성삼위일체 성당",
          "ko": "게르게티 삼위일체 성당",
          "en": "Gergeti Trinity Church",
          "local": "გერგეტის სამება"
        },
        "category": "RELIGIOUS",
        "timestampSec": 427,
        "summary": "성당을 찾아 올라가 내부를 둘러보고 장모님의 안식을 빌며 기도합니다.",
        "area": "게르게티",
        "city": "스테판츠민다",
        "countryCode": "GE",
        "mapQuery": "Gergeti Trinity Church, Stepantsminda",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "저기 멀리 게르게티 성삼위일체 성당이 보이는데요 저기로 이제 가려고 해요",
            "timestampSec": 427
          },
          {
            "quote": "장모님이 하늘마 편안하게 쉬기를 기원하면서 기도를 봅니다",
            "timestampSec": 565
          }
        ],
        "geocodeQuery": "Gergeti Trinity Church, Stepantsminda",
        "mapName": "Gergeti Trinity Church",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.6622002,
          "lng": 44.6202573
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "주타",
          "ko": "주타",
          "en": "Juta",
          "local": "ჯუთა"
        },
        "category": "ACTIVITY",
        "timestampSec": 1045,
        "summary": "주타 트레킹을 시작해 여유로운 속도로 산길을 걸으며 주변 풍경을 감상합니다.",
        "area": null,
        "city": "스테판츠민다",
        "countryCode": "GE",
        "mapQuery": "Juta, Stepantsminda",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "주타 트레킹을 가는데요 나 같은 경우에는 좀 걸음이 느리니까",
            "timestampSec": 1045
          }
        ],
        "geocodeQuery": "Juta, Stepantsminda",
        "mapName": "Juta",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.5788813,
          "lng": 44.7465104
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "차우키 레이크",
          "ko": "차우키 호수",
          "en": "Chaukhi Lake",
          "local": "ჭაუხის ტბა"
        },
        "category": "NATURE",
        "timestampSec": 1199,
        "summary": "호수까지 힘들게 올라와 만년설을 바라보며 쉬고, 함께 온 여행자들과 차가운 물에 들어갑니다.",
        "area": null,
        "city": "스테판츠민다",
        "countryCode": "GE",
        "mapQuery": "Chaukhi Lake, Stepantsminda",
        "confidence": 0.84,
        "evidence": [
          {
            "quote": "지쳤네 벌써 차우키 레이크",
            "timestampSec": 1199
          },
          {
            "quote": "호수가 엄청 큰 줄 알았더니 조금 맞구나 야 아 정말 힘들게 그러나 즐겁게 올라왔어요",
            "timestampSec": 1361
          }
        ],
        "locationNote": "위치 미확인"
      }
    ],
    "foods": [
      {
        "name": "따뜻한 와인",
        "timestampSec": 241,
        "summary": "현지 여성이 건넨 와인을 따뜻하게 데워 마시며 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "꿀",
        "timestampSec": 331,
        "summary": "판매자가 권한 꿀을 맛보고 맛있다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "토마토·오이 샐러드",
        "timestampSec": 783,
        "summary": "저녁 식사로 토마토와 오이가 들어간 샐러드를 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "닭고기 요리",
        "timestampSec": 783,
        "summary": "닭도리탕처럼 빨갛게 보이지만 맵지는 않은 요리라고 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "진라면",
        "timestampSec": 1013,
        "summary": "산을 바라보며 컵라면을 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "빵과 커피",
        "timestampSec": 1013,
        "summary": "주인이 구워 준 따끈한 빵과 커피를 먹고 출발하려 합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "PeT2CBXfJxg",
      "canonicalUrl": "https://www.youtube.com/watch?v=PeT2CBXfJxg",
      "title": "[은퇴 후 코카서스3국] 조지아(6) 조지아 제2의 도시 쿠타이시 바디랭귀지로 여행하기!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-11-11T09:00:26Z",
      "lengthSeconds": 1711,
      "thumbnailUrl": "https://i.ytimg.com/vi/PeT2CBXfJxg/maxresdefault.jpg",
      "summary": "트빌리시를 떠나 쿠타이시로 이동해 그린 바자르를 둘러보고 현지 음식들을 맛봅니다. 이어 프로메테우스 동굴과 오카체 협곡을 관광하고, 숙소에서 라면을 끓여 먹습니다."
    },
    "itinerary": [
      {
        "city": "트빌리시",
        "cityEn": "Tbilisi",
        "countryCode": "GE",
        "fromSec": 0
      },
      {
        "city": "쿠타이시",
        "cityEn": "Kutaisi",
        "countryCode": "GE",
        "fromSec": 268
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "트빌리시",
          "ko": "트빌리시",
          "en": "Tbilisi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "지하철과 기차를 이용해 트빌리시를 떠나 쿠타이시로 이동했다.",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Tbilisi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tbilisi, Georgia",
        "approxLocation": {
          "lat": 41.6938026,
          "lng": 44.8015168
        }
      },
      {
        "names": {
          "asShown": "쿠타이시",
          "ko": "쿠타이시",
          "en": "Kutaisi"
        },
        "category": "CITY",
        "timestampSec": 268,
        "summary": "숙소에 머물며 시장과 시내를 둘러보고, 오카체 계곡과 프로메테우스 동굴을 여행했다.",
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Kutaisi, Georgia",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Kutaisi, Georgia",
        "approxLocation": {
          "lat": 42.2718339,
          "lng": 42.7059437
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "그린 바자르",
          "ko": "쿠타이시 그린 바자르",
          "en": "Kutaisi Green Bazaar",
          "local": "ქუთაისის მწვანე ბაზარი"
        },
        "category": "MARKET",
        "timestampSec": 426,
        "summary": "쿠타이시에서 가장 크다고 소개하며 과일과 견과류 등을 구경하고 상인들과 대화합니다.",
        "area": null,
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Kutaisi Green Bazaar, Kutaisi",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "꾸타 씨 제일 처음에 와서 방문하는 곳이 시장인데요 그린 바자르 하더라고요 가장 크대요",
            "timestampSec": 426
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "프로메우스 동굴",
          "ko": "프로메테우스 동굴",
          "en": "Prometheus Cave",
          "local": "პრომეთეს მღვიმე"
        },
        "category": "NATURE",
        "timestampSec": 958,
        "summary": "투어로 동굴을 찾아 보트를 타고 들어가며 내부의 거대한 바위와 동굴 방을 구경합니다.",
        "area": "츠칼투보",
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Prometheus Cave, Kutaisi",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "오늘은 그 프로메우스 동굴이라고 하고",
            "timestampSec": 928
          },
          {
            "quote": "자 이제 동굴로 들어갑니다이 동굴의 바위가 어찌나 큰지요",
            "timestampSec": 1434
          }
        ],
        "geocodeQuery": "Prometheus Cave, Kutaisi",
        "mapName": "Prometheus Cave Natural Monument",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 42.3768725,
          "lng": 42.6005189
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "오카츠 계곡",
          "ko": "오카체 협곡",
          "en": "Okatse Canyon",
          "local": "ოკაცეს კანიონი"
        },
        "category": "NATURE",
        "timestampSec": 1183,
        "summary": "오카체 협곡의 길과 전망대에 대해 설명하며 협곡을 따라 걸어 풍경을 감상합니다.",
        "area": "고르디",
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Okatse Canyon, Kutaisi",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "오카츠 계곡인데 쿠라강 해서 이제 형성되었다고 하는데 길이가 약 16km 정도 된다고 하더라고요",
            "timestampSec": 1183
          },
          {
            "quote": "드디어 이제 뷰포인트에 왔는데요 계을 쫙 볼 수 있고요",
            "timestampSec": 1245
          }
        ],
        "geocodeQuery": "Okatse Canyon, Kutaisi",
        "mapName": "Okatse Canyon Visitor Center",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 42.4557279,
          "lng": 42.5274375
        }
      }
    ],
    "foods": [
      {
        "name": "빵에 든 파이",
        "timestampSec": 70,
        "summary": "기차에서 아침 겸 점심으로 빵 안에 파이가 든 음식을 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "추르치헬라",
        "timestampSec": 582,
        "summary": "포도즙을 졸여 굳힌 뒤 견과류를 넣어 만든 음식으로, 맛을 보고 지나치게 달지 않다고 말합니다.",
        "eatenAt": "쿠타이시 그린 바자르"
      },
      {
        "name": "치즈",
        "timestampSec": 736,
        "summary": "우유 냄새가 강한 치즈를 맛보고 치즈를 좋아하는 사람에게 괜찮을 것 같다고 말합니다.",
        "eatenAt": "쿠타이시 그린 바자르"
      },
      {
        "name": "훈제 돼지고기",
        "timestampSec": 831,
        "summary": "훈제하거나 절인 듯한 돼지고기를 맛봅니다.",
        "eatenAt": "쿠타이시 그린 바자르"
      },
      {
        "name": "치킨 수프",
        "timestampSec": 862,
        "summary": "시장 안 식당에서 치킨 수프를 주문해 먹으며, 얼큰한 맛이 나고 빵을 찍어 먹는다고 설명합니다.",
        "eatenAt": null
      },
      {
        "name": "버섯 요리",
        "timestampSec": 1372,
        "summary": "저녁 식사로 나온 버섯 요리에서 버섯 향이 좋다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "라면",
        "timestampSec": 1657,
        "summary": "숙소에서 고추를 넣어 라면을 끓여 먹습니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "066krh23xe8",
      "canonicalUrl": "https://www.youtube.com/watch?v=066krh23xe8",
      "title": "[은퇴 후 코카서스 3국] 조지아(7) 쿠타이시 사람 사는 이야기",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-11-17T08:42:00Z",
      "lengthSeconds": 914,
      "thumbnailUrl": "https://i.ytimg.com/vi/066krh23xe8/maxresdefault.jpg",
      "summary": "쿠타이시에서 바그라티 대성당과 리오니강을 둘러보고, 동네 풍경과 주민들의 일상을 소개합니다. 현지 음식을 맛본 뒤 택시를 타고 터미널로 향합니다."
    },
    "itinerary": [
      {
        "city": "쿠타이시",
        "cityEn": "Kutaisi",
        "countryCode": "GE",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "쿠타이시",
          "ko": "쿠타이시",
          "en": "Kutaisi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "바그라티 대성당과 시내를 둘러보고 시장과 동네를 구경한 뒤 현지 식당에서 식사했다.",
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Kutaisi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Kutaisi, Georgia",
        "approxLocation": {
          "lat": 42.2718339,
          "lng": 42.7059437
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "바그라티 대성당",
          "ko": "바그라티 대성당",
          "en": "Bagrati Cathedral",
          "local": "ბაგრატის ტაძარი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 0,
        "summary": "바그라티 3세가 지었다는 성당을 둘러보고, 쿠타이시 시내를 한눈에 바라봅니다.",
        "area": null,
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Bagrati Cathedral, Kutaisi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "바그라티 대성당이라고 있는데 그 대성당 하고 시내를 좀 둘러 보려고 합니다",
            "timestampSec": 0
          },
          {
            "quote": "바그라 대성당은 바그라 3세에 의해서 지어졌다고 합니다",
            "timestampSec": 109
          },
          {
            "quote": "이 대성당에서 바라다 보게 되면은 쿠타이시 전체를 한눈에 볼 수가 있네요",
            "timestampSec": 208
          }
        ],
        "geocodeQuery": "Bagrati Cathedral, Kutaisi",
        "mapName": "Bagrati Cathedral",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.2772334,
          "lng": 42.7042973
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "리온이 강",
          "ko": "리오니강",
          "en": "Rioni River",
          "local": "რიონი"
        },
        "category": "NATURE",
        "timestampSec": 301,
        "summary": "코카서스산맥에서 발원해 흑해로 흐르는 강이라고 설명합니다.",
        "area": null,
        "city": "쿠타이시",
        "countryCode": "GE",
        "mapQuery": "Rioni River, Kutaisi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "리온이 강인데 코카서스 산에서 발언해서 33km 나 흐르는 아주 긴 강이라고 합니다",
            "timestampSec": 301
          },
          {
            "quote": "이게 흘러서 이제 그 흑해로 들어간다고 하는데요",
            "timestampSec": 301
          }
        ],
        "geocodeQuery": "Rioni River, Kutaisi",
        "mapName": "Rioni River",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.5633934,
          "lng": 43.2701147
        }
      }
    ],
    "foods": [
      {
        "name": "아이스크림",
        "timestampSec": 301,
        "summary": "가게에서 아이스크림을 사 먹으며 가격이 한국과 비슷하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "샐러드",
        "timestampSec": 675,
        "summary": "식당에서 샐러드를 주문해 가격을 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "된장 같은 현지 음식",
        "timestampSec": 675,
        "summary": "된장처럼 보인다며 짭짤하고 맛있다고 설명합니다.",
        "eatenAt": null
      },
      {
        "name": "돼지고기 바비큐",
        "timestampSec": 675,
        "summary": "토마토소스를 곁들여 먹으며 육즙이 풍부하고 아주 맛있다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "y__QYwzBgAw",
      "canonicalUrl": "https://www.youtube.com/watch?v=y__QYwzBgAw",
      "title": "[은퇴 후 코카서스3국] 조지아(8) 베테랑 여행자가 추천한 한달살기 최고의 도시 바투미",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-11-24T23:04:20Z",
      "lengthSeconds": 1685,
      "thumbnailUrl": "https://i.ytimg.com/vi/y__QYwzBgAw/maxresdefault.jpg",
      "summary": "바투미에 머물며 유럽 광장과 해변 산책로, 알파벳 타워와 알리·니노 동상 등을 둘러봅니다. 수산시장에서 생선을 사고, 돌고래 수족관과 식물원을 방문한 뒤 흑해의 일몰을 감상합니다."
    },
    "itinerary": [
      {
        "city": "바투미",
        "cityEn": "Batumi",
        "countryCode": "GE",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "바투미",
          "ko": "바투미",
          "en": "Batumi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "숙소에 머물며 구시가지와 해변, 식물원 등을 둘러보고 현지 음식을 맛봤다.",
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Batumi, Georgia",
        "approxLocation": {
          "lat": 41.6460978,
          "lng": 41.6404899
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "유럽 광장",
          "ko": "유럽 광장",
          "en": "Europe Square",
          "local": "ევროპის მოედანი"
        },
        "category": "ATTRACTION",
        "timestampSec": 319,
        "summary": "이곳이 유럽 광장이라며 주변의 분수와 아열대 나무를 소개합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Europe Square, Batumi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "제가서 있는 이것은 유럽 광장이라고 하는데요",
            "timestampSec": 319
          }
        ],
        "geocodeQuery": "Europe Square, Batumi",
        "mapName": "Europe Square",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6510391,
          "lng": 41.6360588
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "바텀이 여름 극장",
          "ko": "바투미 여름 극장",
          "en": "Batumi Summer Theatre",
          "local": "ბათუმის საზაფხულო თეატრი"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 356,
        "summary": "여름 극장이자 콘서트홀이라며 공연이 열리고 독특한 건축 양식이라고 소개합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi Summer Theatre, Batumi",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "바텀이 여름 극장이라고 하는데요 콘서트 홀이라고 하는데",
            "timestampSec": 356
          },
          {
            "quote": "1881년에 지어졌다고 하고요 아주 색다른 건축 양식을 보여주고 있습니다",
            "timestampSec": 356
          }
        ],
        "geocodeQuery": "Batumi Summer Theatre, Batumi",
        "mapName": "Batumi Summer Theater",
        "mapNameScore": 0.89,
        "approxLocation": {
          "lat": 41.6535738,
          "lng": 41.6329145
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "볼리바드 공",
          "ko": "바투미 불바르",
          "en": "Batumi Boulevard",
          "local": "ბათუმის ბულვარი"
        },
        "category": "PARK",
        "timestampSec": 387,
        "summary": "흑해를 따라 이어지는 길이 7km의 공원이라며 산책로와 주변 풍경을 보여줍니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi Boulevard, Batumi",
        "confidence": 0.86,
        "evidence": [
          {
            "quote": "아이 공원을 볼리바드 공이라고 하는데요 길이가 무려 7km 나 된답니다",
            "timestampSec": 387
          }
        ],
        "geocodeQuery": "Batumi Boulevard, Batumi",
        "mapName": "Batumi Boulevard, Nikoloz Baratashvili Street 1, Batumi, Georgia",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6537937,
          "lng": 41.6353763
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "알파벳 타워",
          "ko": "알파벳 타워",
          "en": "Alphabetic Tower",
          "local": "ანბანის კოშკი"
        },
        "category": "ATTRACTION",
        "timestampSec": 765,
        "summary": "조지아 문자 모양을 담은 타워라며 전망대와 레스토랑이 있다고 소개합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Alphabetic Tower, Batumi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "알파벳 타워인 중간중간에이 가 있잖아요 조지아의 알파벳 시아예요",
            "timestampSec": 765
          },
          {
            "quote": "꼭대기 전망대도 있고 레스토랑도 있다고 합니다",
            "timestampSec": 765
          }
        ],
        "geocodeQuery": "Alphabetic Tower, Batumi",
        "mapName": "Alphabetic Tower",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6560405,
          "lng": 41.639461
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "알리와 노라 동상",
          "ko": "알리와 니노 동상",
          "en": "Ali and Nino Statue",
          "local": "ალი და ნინოს ქანდაკება"
        },
        "category": "ATTRACTION",
        "timestampSec": 826,
        "summary": "알리와 니노의 비극적인 사랑을 표현한 움직이는 동상이라며 이야기를 설명합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Ali and Nino Statue, Batumi",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "이 동상은 알리와 노라는 동상인데 작가 코르반 사이가 1937년에 쓴 소설의 주인공입니다",
            "timestampSec": 826
          },
          {
            "quote": "가까워지는데 더 모양도 바뀌면서 가까워지고 마치 키스를 할 것 같은",
            "timestampSec": 826
          }
        ],
        "geocodeQuery": "Ali and Nino Statue, Batumi",
        "mapName": "Ali & Nino Statue",
        "mapNameScore": 0.86,
        "approxLocation": {
          "lat": 41.6555588,
          "lng": 41.6430338
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "피아자 광장",
          "ko": "피아차 광장",
          "en": "Piazza Square",
          "local": "ბათუმის პიაცა"
        },
        "category": "ATTRACTION",
        "timestampSec": 917,
        "summary": "1880년대에 조성된 광장이라며 주변의 레스토랑과 호텔, 문화행사를 소개합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Piazza Square, Batumi",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "피아자 광장인데 국물이 아주 이쁘죠",
            "timestampSec": 917
          },
          {
            "quote": "이 광장은 1880년대에 건설되었다고 하는데요",
            "timestampSec": 917
          }
        ],
        "geocodeQuery": "Piazza Square, Batumi",
        "mapName": "Batumi Piazza Square, Parnavaz Mepe St 12, Batumi, Georgia",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 41.6495415,
          "lng": 41.6411823
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "마켓",
          "ko": "바투미 수산시장",
          "en": "Batumi Fish Market",
          "local": "ბათუმის თევზის ბაზარი"
        },
        "category": "MARKET",
        "timestampSec": 950,
        "summary": "수산시장을 둘러보며 가오리와 살아 있는 철갑상어를 보고 생선을 구입합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi Fish Market, Batumi",
        "confidence": 0.75,
        "evidence": [
          {
            "quote": "마켓이라 해가지고 우리나라 같은 시장 같은데요",
            "timestampSec": 950
          },
          {
            "quote": "다른데는 장 하 없 게 어시장 있어요 와 가오리도 있고요",
            "timestampSec": 980
          },
          {
            "quote": "여긴 철갑상 원데 진짜 살아 있어",
            "timestampSec": 980
          }
        ],
        "geocodeQuery": "Batumi Fish Market, Batumi",
        "mapName": "Fish market",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 41.6491489,
          "lng": 41.6633813
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "바미 돌고래쇼",
          "ko": "바투미 돌고래 수족관",
          "en": "Batumi Dolphinarium",
          "local": "ბათუმის დელფინარიუმი"
        },
        "category": "ATTRACTION",
        "timestampSec": 1172,
        "summary": "돌고래 쇼를 보러 들어와 좌석이 가득 찬 모습을 보여줍니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi Dolphinarium, Batumi",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "바미 돌고래쇼를 잘한다고 했어요 들어왔는데 자석을 꽉 매우고 있는데",
            "timestampSec": 1172
          }
        ],
        "geocodeQuery": "Batumi Dolphinarium, Batumi",
        "mapName": "Batumi Dolphinarium",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6476964,
          "lng": 41.6234574
        }
      },
      {
        "order": 10,
        "names": {
          "asShown": "바투미 보테니컬 가도",
          "ko": "바투미 식물원",
          "en": "Batumi Botanical Garden",
          "local": "ბათუმის ბოტანიკური ბაღი"
        },
        "category": "NATURE",
        "timestampSec": 1376,
        "summary": "넓은 식물원의 숲길을 걸으며 흑해 바람과 그늘진 트레킹 코스를 즐깁니다.",
        "area": "므츠바네 콘츠키",
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Batumi Botanical Garden, Batumi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "세계 최대 식물원이라고 하는 바투미 보테니컬 가도에 왔습니다",
            "timestampSec": 1376
          },
          {
            "quote": "트레킹 코스가 햇빛을 전혀 받지 않고 아주 쾌척한 분위기에서 걸어다닐 수 있어요",
            "timestampSec": 1439
          }
        ],
        "geocodeQuery": "Batumi Botanical Garden, Batumi",
        "mapName": "Batumi Botanical Garden",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6881269,
          "lng": 41.7050773
        }
      },
      {
        "order": 11,
        "names": {
          "asShown": "흑해",
          "ko": "흑해",
          "en": "Black Sea",
          "local": "შავი ზღვა"
        },
        "category": "NATURE",
        "timestampSec": 1564,
        "summary": "흑해 해변에서 자갈 해변과 많은 사람들이 즐기는 일몰 풍경을 감상합니다.",
        "area": null,
        "city": "바투미",
        "countryCode": "GE",
        "mapQuery": "Black Sea, Batumi",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "흑해에 석양을 보려고 지금 나왔는데요",
            "timestampSec": 1564
          },
          {
            "quote": "그 일몰 관경이 정말 장관입니다",
            "timestampSec": 1596
          }
        ],
        "geocodeQuery": "Black Sea, Batumi",
        "mapName": "\"Black Sea\", Andria Pirveltsodebuli Highway 78, Kvariati, Georgia",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.5502409,
          "lng": 41.5642163
        }
      }
    ],
    "foods": [
      {
        "name": "삶은 옥수수",
        "timestampSec": 418,
        "summary": "물에 삶은 흰 옥수수를 사 먹으며 다른 나라에서 먹는 옥수수 맛과 비교합니다.",
        "eatenAt": "바투미 불바르"
      },
      {
        "name": "샐러드",
        "timestampSec": 1112,
        "summary": "해변가 식당에서 샐러드를 주문해 가격과 함께 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "연어구이",
        "timestampSec": 1142,
        "summary": "살살 녹는 식감이라며 지금까지 먹어 본 연어구이 중 가장 맛있다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "gzkSw2Fp7tQ",
      "canonicalUrl": "https://www.youtube.com/watch?v=gzkSw2Fp7tQ",
      "title": "[은퇴 후 코카서스3국] 조지아(9) 트빌리시 노래에 살고 사랑에 살고..",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-12-01T23:50:02Z",
      "lengthSeconds": 1086,
      "thumbnailUrl": "https://i.ytimg.com/vi/gzkSw2Fp7tQ/maxresdefault.jpg",
      "summary": "트빌리시에서 뉴로얄 호텔에 묵고 식당에서 음악과 식사를 즐긴 뒤, 버스를 타고 아르메니아 예레반으로 이동합니다. 이동 중 휴게소에서 버섯과 치즈가 들어간 음식을 먹습니다."
    },
    "itinerary": [
      {
        "city": "트빌리시",
        "cityEn": "Tbilisi",
        "countryCode": "GE",
        "fromSec": 0
      },
      {
        "city": "예레반",
        "cityEn": "Yerevan",
        "countryCode": "AM",
        "fromSec": 783
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "트빌리시",
          "ko": "트빌리시",
          "en": "Tbilisi"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "호텔에 묵으며 예레반행 버스표를 알아보고 거리 음악을 듣고 식사했다.",
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Tbilisi, Georgia",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tbilisi, Georgia",
        "approxLocation": {
          "lat": 41.6938026,
          "lng": 44.8015168
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "뉴로얄 호텔",
          "ko": "뉴 로열 호텔",
          "en": "New Royal Hotel",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 108,
        "summary": "예레반행 버스 정류장과 가깝고 혼자 묵기 괜찮은 방이라며 소개합니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "New Royal Hotel, Tbilisi",
        "confidence": 0.82,
        "evidence": [
          {
            "quote": "호텔이 뉴로얄 호텔이라는 것이에요 건물 3층을 개조해 가지고 이렇게 만든 거거든요",
            "timestampSec": 108
          },
          {
            "quote": "성삼위 일체 성당인데 바로 앞에 있습니다 위치도 상당히 좋네요",
            "timestampSec": 108
          }
        ],
        "geocodeQuery": "New Royal Hotel, Tbilisi",
        "mapName": "Hotel New Royal",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6933529,
          "lng": 44.8145242
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "성삼위 일체 성당",
          "ko": "트빌리시 성삼위일체 대성당",
          "en": "Holy Trinity Cathedral of Tbilisi",
          "local": "სამების საკათედრო ტაძარი"
        },
        "category": "RELIGIOUS",
        "timestampSec": 108,
        "summary": "숙소 바로 앞에 있어 위치가 좋다고 말합니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Holy Trinity Cathedral of Tbilisi, Tbilisi",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "성삼위 일체 성당인데 바로 앞에 있습니다 위치도 상당히 좋네요",
            "timestampSec": 108
          }
        ],
        "geocodeQuery": "Holy Trinity Cathedral of Tbilisi, Tbilisi",
        "mapName": "Holy Trinity Cathedral of Tbilisi",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.6976625,
          "lng": 44.8164531
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "자라",
          "ko": "자라",
          "en": "Zara",
          "local": null
        },
        "category": "FOOD",
        "timestampSec": 503,
        "summary": "음악을 들으며 식사하고 와인을 마신 뒤 식사비가 89.68이라고 말합니다.",
        "area": null,
        "city": "트빌리시",
        "countryCode": "GE",
        "mapQuery": "Zara, Tbilisi",
        "confidence": 0.68,
        "evidence": [
          {
            "quote": "레스토랑 이름이 자라 있니다 자라",
            "timestampSec": 503
          },
          {
            "quote": "식사비가 89.68 이니깐 45,000원 나왔어요",
            "timestampSec": 503
          }
        ],
        "geocodeQuery": "Zara, Tbilisi",
        "mapName": "ZARA",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.81641,
          "lng": 44.77212
        }
      },
      {
        "names": {
          "asShown": "예레반",
          "ko": "예레반",
          "en": "Yerevan"
        },
        "category": "CITY",
        "timestampSec": 783,
        "summary": "예레반에 도착해 현지인의 도움으로 숙소를 찾고 유심과 택시를 해결했다.",
        "city": "예레반",
        "countryCode": "AM",
        "mapQuery": "Yerevan, Armenia",
        "confidence": 0.9,
        "order": 5,
        "geocodeQuery": "Yerevan, Armenia",
        "approxLocation": {
          "lat": 40.1872023,
          "lng": 44.515209
        }
      }
    ],
    "foods": [
      {
        "name": "버섯 치즈 페이스트리",
        "timestampSec": 723,
        "summary": "버섯과 치즈를 함께 넣어 만들었으며 바삭한 식감은 아니지만 맛있다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "dq0dr-jB9as",
      "canonicalUrl": "https://www.youtube.com/watch?v=dq0dr-jB9as",
      "title": "[은퇴 후 카자흐스탄] (1)카자흐스탄 30초만에 입국!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-05-12T01:00:14Z",
      "lengthSeconds": 1566,
      "thumbnailUrl": "https://i.ytimg.com/vi/dq0dr-jB9as/maxresdefault.jpg",
      "summary": "카자흐스탄 알마티에 도착해 재래시장에서 현지 음식과 고려인 문화를 살펴보고, 아르바트 거리를 걸은 뒤 콕토베 전망대에서 만년설과 도시 전경을 감상합니다."
    },
    "itinerary": [
      {
        "city": "알마티",
        "cityEn": "Almaty",
        "countryCode": "KZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "알마티",
          "ko": "알마티",
          "en": "Almaty"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "캡슐 숙소에 묵고 그린 바자르와 아르바트 거리를 둘러본 뒤 천산 전망을 감상했다.",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Almaty, Kazakhstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Almaty, Kazakhstan",
        "approxLocation": {
          "lat": 43.2379761,
          "lng": 76.8828618
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "진료의 바자르",
          "ko": "그린 바자르",
          "en": "Green Bazaar",
          "local": "Зелёный базар"
        },
        "category": "MARKET",
        "timestampSec": 423,
        "summary": "알마티에서 가장 큰 재래시장이라며 고려인이 만든 김치와 여러 식재료를 살펴보고 맛봅니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Green Bazaar, Almaty",
        "confidence": 0.86,
        "evidence": [
          {
            "quote": "진료의 바자르라는 곳인데 우리나라 재래시장 같은 곳이에요 이 알마티에서 가장 큰 재래시장인데요",
            "timestampSec": 423
          },
          {
            "quote": "당근으로 만든 김치에요 우리 김치마다 같아요 짜지도 않고",
            "timestampSec": 771
          }
        ],
        "geocodeQuery": "Green Bazaar, Almaty",
        "mapName": "Green Bazaar",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 43.26423,
          "lng": 76.9547506
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "아르바트 거리",
          "ko": "아르바트 거리",
          "en": "Arbat Street",
          "local": "Арбат"
        },
        "category": "STREET",
        "timestampSec": 1000,
        "summary": "젊은이와 예술가의 거리라며 거리 연주와 그림을 구경하고, 주변 식당에서 점심을 먹습니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Arbat Street, Almaty",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "여기가 이제 알마티에 있는 아르바트 거리라는 데인데요 젊은이들의 거리 예술가의 거리",
            "timestampSec": 1000
          },
          {
            "quote": "카자흐스탄 아르바트 거리가 아기자기한 분위기예요",
            "timestampSec": 1166
          }
        ],
        "geocodeQuery": "아르바트 거리 알마티",
        "mapName": "Arbat Almaty",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 43.2618204,
          "lng": 76.9429197
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "국토배 전망대",
          "ko": "콕토베",
          "en": "Kok Tobe",
          "local": "Көк-Төбе"
        },
        "category": "ATTRACTION",
        "timestampSec": 1389,
        "summary": "곤돌라를 타고 올라가 만년설을 가까이서 보고 알마티 시내 전경을 감상합니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Kok Tobe, Almaty",
        "confidence": 0.66,
        "evidence": [
          {
            "quote": "국토부에는 곤돌라 타고 올라가게 돼 있어요",
            "timestampSec": 1389
          },
          {
            "quote": "국토배 전망대에서 보는 알마티 전경인데요",
            "timestampSec": 1505
          }
        ],
        "geocodeQuery": "Kok Tobe, Almaty",
        "mapName": "Kok Tobe",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 43.129806,
          "lng": 76.905056
        }
      }
    ],
    "foods": [
      {
        "name": "당근김치",
        "timestampSec": 771,
        "summary": "당근으로 담근 김치를 맛보며 한국 김치와 비슷하고 짜지 않다고 말합니다.",
        "eatenAt": "그린 바자르"
      },
      {
        "name": "소보로빵",
        "timestampSec": 660,
        "summary": "달짝지근한 맛이라 커피와 함께 먹으면 좋겠다고 합니다.",
        "eatenAt": "그린 바자르"
      },
      {
        "name": "함박스테이크처럼 생긴 요리",
        "timestampSec": 1229,
        "summary": "함박스테이크와는 다른 요리지만 맛있다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "kCg7bYxotcI",
      "canonicalUrl": "https://www.youtube.com/watch?v=kCg7bYxotcI",
      "title": "[은퇴 후 카자흐스탄] (2)카자흐스탄 알마티 이렇게 아름다운 도시였다니!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-05-18T01:31:04Z",
      "lengthSeconds": 1468,
      "thumbnailUrl": "https://i.ytimg.com/vi/kCg7bYxotcI/maxresdefault.jpg",
      "summary": "알마티의 거리와 공원을 걸으며 젠코프 대성당과 악기 박물관을 둘러보고, 현지 빵과 카자흐 전통 음식을 맛봅니다."
    },
    "itinerary": [
      {
        "city": "알마티",
        "cityEn": "Almaty",
        "countryCode": "KZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "알마티",
          "ko": "알마티",
          "en": "Almaty"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "공원과 젠코프 대성당, 반필로프 공원을 둘러보고 현지 빵과 전통 음식을 맛봤다.",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Almaty, Kazakhstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Almaty, Kazakhstan",
        "approxLocation": {
          "lat": 43.2379761,
          "lng": 76.8828618
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "사이란",
          "ko": "사이란 버스터미널",
          "en": "Sairan Bus Station",
          "local": "Сайран"
        },
        "category": "TRANSPORT",
        "timestampSec": 282,
        "summary": "키르기스스탄행 버스표를 미리 예매하려고 터미널에 왔다고 합니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Sairan Bus Station, Almaty",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "여기서 버스표를 미리 예매하려고 사이란이라는 버스 터미널에 왔어요",
            "timestampSec": 282
          }
        ],
        "geocodeQuery": "Sairan Bus Station, Almaty",
        "mapName": "Bus station “Sayran”",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 43.2436548,
          "lng": 76.8584992
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "반피 스트리트",
          "ko": "판필로프 거리",
          "en": "Panfilov Street",
          "local": null
        },
        "category": "STREET",
        "timestampSec": 651,
        "summary": "거리에서 사람들이 음악을 듣고 차를 마시며 일요일을 즐긴다고 소개합니다.",
        "area": "알말리구",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Panfilov Street, Almaty",
        "confidence": 0.65,
        "evidence": [
          {
            "quote": "오페라하우스의 길을 건너면 반피 스트리트라는 것이 있는데요 이렇게 많은 사람들이 나와서 음악도 듣고 한가롭게 차도 마시고",
            "timestampSec": 651
          },
          {
            "quote": "어제 아르바트 거리에서 거리 연주자의 할머니인데 그분의 그 음악을 듣고 깜짝 놀랐어요",
            "timestampSec": 1164
          }
        ],
        "geocodeQuery": "Panfilov Street, Almaty",
        "mapName": "Panfilov St",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 43.251415,
          "lng": 76.9453016
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "젠스키 성당",
          "ko": "젠코프 대성당",
          "en": "Ascension Cathedral",
          "local": "Вознесенский собор"
        },
        "category": "RELIGIOUS",
        "timestampSec": 900,
        "summary": "나무로 지어 못을 쓰지 않았고 큰 지진에도 무사했던 성당이라고 설명합니다.",
        "area": "메데우구",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Ascension Cathedral, Almaty",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "젠스키 성당인데요",
            "timestampSec": 900
          },
          {
            "quote": "이 젠코프 성당은 있잖아요 1907년도에 이제 지었다고 하는데 특징이 뭐냐면 나무로 지었어요",
            "timestampSec": 933
          }
        ],
        "geocodeQuery": "Ascension Cathedral, Almaty",
        "mapName": "Ascension Cathedral",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 43.2587359,
          "lng": 76.952867
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "반팔로프 공원",
          "ko": "판필로프 공원",
          "en": "Panfilov Park",
          "local": "28 гвардияшы-панфиловшылар саябағы"
        },
        "category": "PARK",
        "timestampSec": 933,
        "summary": "성당과 공원을 둘러보고, 전사한 군인들을 기리는 꺼지지 않는 불을 소개합니다.",
        "area": "메데우구",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Panfilov Park, Almaty",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "반필로 공원 옆에 있는 젠코쿠 성당인데요",
            "timestampSec": 933
          },
          {
            "quote": "지금 쭉 돌아다본 곳이 이제 반팔로프 공원이라고 하는데요",
            "timestampSec": 1069
          }
        ],
        "geocodeQuery": "Panfilov Park, Almaty",
        "mapName": "28 Panfilov Guardsmen Park",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 43.2588333,
          "lng": 76.9541316
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "악기 박물관",
          "ko": "이흘라스 민속악기 박물관",
          "en": "Ykhlas Museum of Folk Musical Instruments",
          "local": "Ықылас атындағы халық музыкалық аспаптар музейі"
        },
        "category": "MUSEUM",
        "timestampSec": 1164,
        "summary": "카자흐 악기와 한국 악기를 전시한 박물관을 둘러봅니다.",
        "area": "메데우구",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Ykhlas Museum of Folk Musical Instruments, Almaty",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "반팔로프 바로 옆에 있는 여긴 악기 박물관이라고 해요",
            "timestampSec": 1164
          },
          {
            "quote": "놀랍게도 여기는 우리나라 악기를 다 와다 놨어요",
            "timestampSec": 1227
          }
        ],
        "geocodeQuery": "Ykhlas Museum of Folk Musical Instruments, Almaty",
        "mapName": "Museum of Musical Instruments",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 43.2594249,
          "lng": 76.956777
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "나벗",
          "ko": "나바트",
          "en": "Navat",
          "local": "Нават"
        },
        "category": "FOOD",
        "timestampSec": 1299,
        "summary": "전통 음식을 먹으려고 한 시간 넘게 기다린 뒤 식사합니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Navat, Almaty",
        "confidence": 0.86,
        "evidence": [
          {
            "quote": "지금 저녁 식사 하러 왔는데요 나벗이라고 써 있거든요",
            "timestampSec": 1299
          },
          {
            "quote": "1시간을 기다렸어 드디어 자리가 났어요",
            "timestampSec": 1330
          }
        ],
        "geocodeQuery": "Navat, Almaty",
        "mapName": "Navat",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 43.2462968,
          "lng": 76.9569232
        }
      }
    ],
    "foods": [
      {
        "name": "화덕빵",
        "timestampSec": 222,
        "summary": "화덕에서 구운 빵으로, 짭짤하고 쫀득하다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "고기 속을 넣은 빵",
        "timestampSec": 549,
        "summary": "속에 고기가 들어 있고 누린내가 없어 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "양갈비",
        "timestampSec": 549,
        "summary": "양고기 갈비를 주문했지만 사진과 달리 한 대만 나왔다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "쿠미스(말젖 발효유)",
        "timestampSec": 1361,
        "summary": "말젖을 발효한 음료로 술이 아니라 요구르트라고 설명합니다.",
        "eatenAt": "나바트"
      },
      {
        "name": "카지(말고기 소시지)",
        "timestampSec": 1392,
        "summary": "말고기를 넣어 만든 전통 순대 같은 음식이라고 합니다.",
        "eatenAt": "나바트"
      },
      {
        "name": "말고기 수육",
        "timestampSec": 1392,
        "summary": "순수한 말고기를 삶은 음식으로, 수육처럼 먹는다고 합니다.",
        "eatenAt": "나바트"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "3AAJkai9-ww",
      "canonicalUrl": "https://www.youtube.com/watch?v=3AAJkai9-ww",
      "title": "[은퇴 후 카자흐스탄] (3)카자흐스탄 미녀와 차른캐니언 트레킹",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-05-27T05:52:23Z",
      "lengthSeconds": 714,
      "thumbnailUrl": "https://i.ytimg.com/vi/3AAJkai9-ww/maxresdefault.jpg",
      "summary": "차른캐니언에서 약 세 시간 동안 트레킹하며 샘물과 강을 보고, 알마티의 아라산 사우나에서 목욕을 합니다."
    },
    "itinerary": [
      {
        "city": "알마티",
        "cityEn": "Almaty",
        "countryCode": "KZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "알마티",
          "ko": "알마티",
          "en": "Almaty"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "알마티에서 출발해 차른캐니언을 트레킹한 뒤 돌아와 사우나를 체험했다.",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Almaty, Kazakhstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Almaty, Kazakhstan",
        "approxLocation": {
          "lat": 43.2379761,
          "lng": 76.8828618
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "차는 협곡",
          "ko": "차른캐니언",
          "en": "Charyn Canyon",
          "local": "Шарын шатқалы"
        },
        "category": "NATURE",
        "timestampSec": 146,
        "summary": "차른캐니언에 도착해 트레킹하며 샘물과 강, 독수리처럼 생긴 바위를 봅니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Charyn Canyon, Almaty",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "드디어 이제 차는 협곡에 왔어요",
            "timestampSec": 146
          },
          {
            "quote": "여기서 바위에서 물이 나온다네",
            "timestampSec": 322
          },
          {
            "quote": "오늘 그 트레킹이 끝났고요",
            "timestampSec": 393
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 3,
        "names": {
          "asShown": "아랏산",
          "ko": "아라산 목욕탕",
          "en": "Arasan Baths",
          "local": "Арасан"
        },
        "category": "ACTIVITY",
        "timestampSec": 521,
        "summary": "아라산 사우나에서 시간제 목욕을 하고, 입장료와 수건 별도 요금에 대해 이야기합니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Arasan Baths, Almaty",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "제가 여기 이제 사우나인데요 우리나라 말하면 아랏산이라고 되어 있고",
            "timestampSec": 521
          },
          {
            "quote": "제가 내일 또이 나라를 떠나야 되거든요 짐 싸야 되기 때문에 더 못 입고 나왔어요",
            "timestampSec": 649
          }
        ],
        "geocodeQuery": "Arasan Baths, Almaty",
        "mapName": "아라산 스파",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 43.259153,
          "lng": 76.948594
        }
      }
    ],
    "foods": []
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "5BQTteWjfvE",
      "canonicalUrl": "https://www.youtube.com/watch?v=5BQTteWjfvE",
      "title": "[은퇴 후 우즈베키스탄] (1) 키르키즈에서 우즈벡 국경 도시를 가다.",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-07-01T00:15:12Z",
      "lengthSeconds": 1482,
      "thumbnailUrl": "https://i.ytimg.com/vi/5BQTteWjfvE/maxresdefault.jpg",
      "summary": "키르기스스탄 오시에서 술레이만 산을 둘러본 뒤 도스투크 국경을 넘어 우즈베키스탄 안디잔으로 이동합니다. 현지 음식과 과일을 맛보고 나브루즈 몰에서 스테이크를 먹습니다."
    },
    "itinerary": [
      {
        "city": "오시",
        "cityEn": "Osh",
        "countryCode": "KG",
        "fromSec": 0
      },
      {
        "city": "도스투크",
        "cityEn": "Dostuk",
        "countryCode": "KG",
        "fromSec": 586
      },
      {
        "city": "안디잔",
        "cityEn": "Andijan",
        "countryCode": "UZ",
        "fromSec": 844
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "오시",
          "ko": "오시",
          "en": "Osh"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "숙소에 머물며 술레이만산과 박물관을 둘러보고 이발소도 체험했다.",
        "city": "오시",
        "countryCode": "KG",
        "mapQuery": "Osh, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Osh, Kyrgyzstan",
        "approxLocation": {
          "lat": 40.5165129,
          "lng": 72.8033585
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "오씨 공항",
          "ko": "오시 국제공항",
          "en": "Osh International Airport",
          "local": "Ош эл аралык аэропорту"
        },
        "category": "TRANSPORT",
        "timestampSec": 42,
        "summary": "오시 공항에서 택시를 타고 숙소로 가려 한다고 말합니다.",
        "area": null,
        "city": "오시",
        "countryCode": "KG",
        "mapQuery": "Osh International Airport, Osh",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "아 오씨 공항에 들어가지고 택시로 숙소까지 가려고 하는데",
            "timestampSec": 42
          }
        ],
        "geocodeQuery": "Osh International Airport, Osh",
        "mapName": "Osh International Airport",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.6081832,
          "lng": 72.7866051
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "파커 호스텔",
          "ko": "파커 호스텔",
          "en": "Parker Hostel",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 42,
        "summary": "택시 기사에게 파커 호스텔까지 가는 비용을 물어봅니다.",
        "area": null,
        "city": "오시",
        "countryCode": "KG",
        "mapQuery": "Parker Hostel, Osh",
        "confidence": 0.66,
        "evidence": [
          {
            "quote": "아 오씨 공항에 들어가지고 택시로 숙소까지 가려고 하는데 한국 사람 한국 사람 파커 호스텔 50 얼마라고요",
            "timestampSec": 42
          }
        ],
        "geocodeQuery": "Parker Hostel, Osh",
        "mapName": "Park Hostel Osh",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 40.5308784,
          "lng": 72.7973191
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "술래만두라는 산",
          "ko": "술레이만 산",
          "en": "Sulayman-Too",
          "local": "Сулайман-Тоо"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 235,
        "summary": "계단을 올라 산을 둘러보며 실크로드의 이정표였고 순례 스팟였다고 설명합니다.",
        "area": null,
        "city": "오시",
        "countryCode": "KG",
        "mapQuery": "Sulayman-Too, Osh",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "제가 이제 술래만두라는 산을 가는데 입구를 못 찾겠어요",
            "timestampSec": 235
          },
          {
            "quote": "이것이 실크로드를 왔다갔다 하는 사람들의 이정표가 되었다고 합니다",
            "timestampSec": 327
          }
        ],
        "geocodeQuery": "Sulayman-Too, Osh",
        "mapName": "Сулайман Тоо",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.5302519,
          "lng": 72.7850744
        }
      },
      {
        "names": {
          "asShown": "도스투크",
          "ko": "도스투크",
          "en": "Dostuk"
        },
        "category": "CITY",
        "timestampSec": 586,
        "summary": "택시로 국경 도시까지 이동해 키르기스스탄에서 우즈베키스탄으로 넘어갔다.",
        "city": "도스투크",
        "countryCode": "KG",
        "mapQuery": "Dostuk, Kyrgyzstan",
        "confidence": 0.9,
        "order": 5,
        "geocodeQuery": "Dostuk, Kyrgyzstan",
        "approxLocation": {
          "lat": 41.3784405,
          "lng": 75.6426296
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "도스토크 국경",
          "ko": "도스투크 국경 검문소",
          "en": "Dostuk Border Crossing",
          "local": "Достук"
        },
        "category": "TRANSPORT",
        "timestampSec": 586,
        "summary": "도스투크 국경에 도착해 키르기스스탄에서 우즈베키스탄으로 넘어갑니다.",
        "area": null,
        "city": "오시",
        "countryCode": "KG",
        "mapQuery": "Dostuk Border Crossing, Dostuk",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "아 제가 이제 국경을 넘기 위해서 도스토리라고 하는 도시에 왔어요",
            "timestampSec": 586
          },
          {
            "quote": "도스토크 국경은 통과하도록 하겠습니다",
            "timestampSec": 586
          },
          {
            "quote": "한 10분 정도면 키르키스탄에서 우즈베키스탄으로 넘어올 수 있어요",
            "timestampSec": 618
          }
        ],
        "cityAdjustedFrom": "도스투크",
        "geocodeQuery": "Dostuk Border Crossing, Dostuk",
        "mapName": "Dostuk KGZ-UZ Border",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 40.5710549,
          "lng": 72.7618795
        }
      },
      {
        "names": {
          "asShown": "안디잔",
          "ko": "안디잔",
          "en": "Andijan"
        },
        "category": "CITY",
        "timestampSec": 844,
        "summary": "숙소에 머물며 현지 식당과 시장, 쇼핑몰을 둘러보고 음식을 맛봤다.",
        "city": "안디잔",
        "countryCode": "UZ",
        "mapQuery": "Andijan, Uzbekistan",
        "confidence": 0.9,
        "order": 7,
        "geocodeQuery": "Andijan, Uzbekistan",
        "approxLocation": {
          "lat": 40.8153561,
          "lng": 72.28375
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "나바루주 몰",
          "ko": "나브루즈 몰",
          "en": "Navruz Mall",
          "local": "Навруз"
        },
        "category": "SHOPPING",
        "timestampSec": 1411,
        "summary": "안디잔의 대형 쇼핑몰을 둘러보고 2층 푸드코트의 스테이크 식당에서 식사합니다.",
        "area": null,
        "city": "안디잔",
        "countryCode": "UZ",
        "mapQuery": "Navruz Mall, Andijan",
        "confidence": 0.89,
        "evidence": [
          {
            "quote": "나바루주 몰이라고요 다시 대형몰인데 여기는 이제 아주 현대화돼 있어요",
            "timestampSec": 1411
          },
          {
            "quote": "2층에 올라오니까 소드코트가 있는데 와 엄청 크네",
            "timestampSec": 1411
          }
        ],
        "geocodeQuery": "Navruz Mall, Andijan",
        "mapName": "Navruz Mall",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 40.7524758,
          "lng": 72.3637995
        }
      }
    ],
    "foods": [
      {
        "name": "고기 국물(자막에서는 갈비탕으로 표현)",
        "timestampSec": 923,
        "summary": "국물이 고소하다고 말하며 빵, 차와 함께 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "난",
        "timestampSec": 923,
        "summary": "식사에 곁들이는 우즈베키스탄식 빵이라고 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "살구",
        "timestampSec": 984,
        "summary": "복숭아와 자두 맛이 난다며 싱싱하고 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "체리와 수박",
        "timestampSec": 1185,
        "summary": "시장에 많이 보이는 체리와 수박을 맛보고 맛있다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "땅콩",
        "timestampSec": 1250,
        "summary": "현지인이 권한 땅콩을 얻어먹습니다.",
        "eatenAt": null
      },
      {
        "name": "소고기 스테이크",
        "timestampSec": 1441,
        "summary": "저렴한 가격에 놀라며 먹고 맛있다고 합니다.",
        "eatenAt": "나브루즈 몰"
      },
      {
        "name": "양고기 스테이크",
        "timestampSec": 1441,
        "summary": "소고기 스테이크와 함께 저렴한 메뉴로 소개합니다.",
        "eatenAt": "나브루즈 몰"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "s5_Bl6wzh9c",
      "canonicalUrl": "https://www.youtube.com/watch?v=s5_Bl6wzh9c",
      "title": "[은퇴 후 우즈베키스탄] (2) 한국어로 여행이 가능한 우즈베키스탄 타슈켄트!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-07-12T10:47:36Z",
      "lengthSeconds": 1097,
      "thumbnailUrl": "https://i.ytimg.com/vi/s5_Bl6wzh9c/maxresdefault.jpg",
      "summary": "타슈켄트에 도착해 현지 과일과 거리를 둘러보고, 우연히 초대받은 결혼식에서 현지인들과 시간을 보냅니다. 현대식 모스크와 한국어를 하는 사람들의 이야기도 소개합니다."
    },
    "itinerary": [
      {
        "city": "타슈켄트",
        "cityEn": "Tashkent",
        "countryCode": "UZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "타슈켄트",
          "ko": "타슈켄트",
          "en": "Tashkent"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "도착 후 거리를 걸으며 시장 과일과 빵을 맛보고, 현지인들과 교류하며 결혼식과 모스크를 방문했다.",
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Tashkent, Uzbekistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tashkent, Uzbekistan",
        "approxLocation": {
          "lat": 41.2982211,
          "lng": 69.2385223
        }
      }
    ],
    "foods": [
      {
        "name": "살구",
        "timestampSec": 422,
        "summary": "현지에서 맛본 살구가 꿀맛이라며 매우 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "자두처럼 생긴 과일",
        "timestampSec": 574,
        "summary": "자두처럼 생겼지만 복숭아 맛이 나고 당도가 높다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "오디",
        "timestampSec": 574,
        "summary": "왕오디라며 맛을 궁금해하고 직접 먹어봅니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "JOrpIw2ecLs",
      "canonicalUrl": "https://www.youtube.com/watch?v=JOrpIw2ecLs",
      "title": "[은퇴 후 우즈베키스탄] (3)우주베키스탄 미녀들의 꿈은 한국에 가보는 것!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-07-15T00:30:36Z",
      "lengthSeconds": 1416,
      "thumbnailUrl": "https://i.ytimg.com/vi/JOrpIw2ecLs/maxresdefault.jpg",
      "summary": "타슈켄트의 아미르 티무르 광장과 박물관, 독립 광장을 둘러보고 브로드웨이에서 현지 학생들과 교류하며 식사와 산책을 합니다."
    },
    "itinerary": [
      {
        "city": "타슈켄트",
        "cityEn": "Tashkent",
        "countryCode": "UZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "타슈켄트",
          "ko": "타슈켄트",
          "en": "Tashkent"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "아무르 티무르 박물관과 브로드웨이, 독립광장을 둘러보고 현지 학생들과 식사했다.",
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Tashkent, Uzbekistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tashkent, Uzbekistan",
        "approxLocation": {
          "lat": 41.2982211,
          "lng": 69.2385223
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "아무리 팀으로의 동상",
          "ko": "아미르 티무르 광장",
          "en": "Amir Timur Square",
          "local": "Amir Temur xiyoboni"
        },
        "category": "ATTRACTION",
        "timestampSec": 0,
        "summary": "동상 앞에서 아미르 티무르의 역사와 우즈베키스탄의 민족 영웅으로서의 위상을 설명합니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Amir Timur Square, Tashkent",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "아무리 팀으로의 동상 앞에서 있어요 여기가 타슈켄트의 가장 센터인 거 같아요",
            "timestampSec": 0
          }
        ],
        "geocodeQuery": "Amir Timur Square, Tashkent",
        "mapName": "Amir Temur Square",
        "mapNameScore": 0.86,
        "approxLocation": {
          "lat": 41.3111391,
          "lng": 69.2795927
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "팀으로 박물관",
          "ko": "아미르 티무르 박물관",
          "en": "Amir Timur Museum",
          "local": "Amir Temur muzeyi"
        },
        "category": "MUSEUM",
        "timestampSec": 63,
        "summary": "티무르 시대의 생활상과 도자기, 전쟁 관련 유물 등을 전시한 박물관을 관람합니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Amir Timur Museum, Tashkent",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "팀으로 박물관이 있는데 문을 열었나 모르겠네",
            "timestampSec": 63
          },
          {
            "quote": "14세기 또 팀으로 시대에 그때 생활상이라든가 도자기 또는 전쟁을 어떻게 했는지 등을 볼 수 있도록 그림과 각종 유물들을 전시해 놨습니다",
            "timestampSec": 125
          }
        ],
        "geocodeQuery": "Amir Timur Museum, Tashkent",
        "mapName": "아미르 티무르 박물관",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.313626,
          "lng": 69.2789568
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "브로드웨이",
          "ko": "브로드웨이 거리",
          "en": "Broadway Street",
          "local": "Sayilgoh ko‘chasi"
        },
        "category": "STREET",
        "timestampSec": 155,
        "summary": "도시의 대학로 같은 곳이라 소개하고, 저녁에는 아이스크림을 먹으며 거리를 걸어봅니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Broadway Street, Tashkent",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "여기 이제 브로드웨이라고 해서 우리나라의 대학로 같은 도시인가 봐요",
            "timestampSec": 155
          },
          {
            "quote": "아이스크림 하나 입에 물고 브로드웨이가 어떤 곳인지 한번 걸어 보도록 하겠습니다",
            "timestampSec": 862
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 5,
        "names": {
          "asShown": "무스타켈리 광장",
          "ko": "무스타킬릭 광장",
          "en": "Mustaqillik Square",
          "local": "Mustaqillik maydoni"
        },
        "category": "ATTRACTION",
        "timestampSec": 247,
        "summary": "독립을 뜻하는 광장이라며 소련 독립을 기념한 동상과 광장의 의미를 설명합니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Mustaqillik Square, Tashkent",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "무스타켈리 광장인데요 무스타킬릭은이 나라 말로 이제 독립을 뜻한다고 하더라구요",
            "timestampSec": 247
          },
          {
            "quote": "1991년 소련으로부터 독립을 하게 되는데 독립을 기념하기 위해서 만들었던 줬다고 하더라구요",
            "timestampSec": 277
          }
        ],
        "geocodeQuery": "Mustaqillik Square, Tashkent",
        "mapName": "Mustaqillik Maydoni",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 41.3152564,
          "lng": 69.2666269
        }
      }
    ],
    "foods": [
      {
        "name": "요거트",
        "timestampSec": 632,
        "summary": "유튜버가 요거트를 좋아한다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "말고기 또는 양고기 순대",
        "timestampSec": 662,
        "summary": "돼지고기 대신 말이나 양의 내장을 쓰는 음식으로, 한국 순대와 맛이 거의 비슷하다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "아이스크림",
        "timestampSec": 862,
        "summary": "브로드웨이를 걸으며 아이스크림을 먹습니다.",
        "eatenAt": "브로드웨이 거리"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "XVDvKemNlyI",
      "canonicalUrl": "https://www.youtube.com/watch?v=XVDvKemNlyI",
      "title": "[은퇴 후 우즈베키스탄] (4) 우즈베키스탄 기차에서 만난 천사들",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-07-21T07:00:25Z",
      "lengthSeconds": 1391,
      "thumbnailUrl": "https://i.ytimg.com/vi/XVDvKemNlyI/maxresdefault.jpg",
      "summary": "타슈켄트의 초르수 바자르를 둘러보며 과일과 빵 등을 맛보고, 매직시티를 산책합니다. 이후 부하라행 기차에 올라 현지 아이들과 즐거운 시간을 보냅니다."
    },
    "itinerary": [
      {
        "city": "타슈켄트",
        "cityEn": "Tashkent",
        "countryCode": "UZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "타슈켄트",
          "ko": "타슈켄트",
          "en": "Tashkent"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "초르수 시장과 전통 음식점, 공방, 매직시티를 둘러본 뒤 부하라행 기차에 올랐다.",
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Tashkent, Uzbekistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Tashkent, Uzbekistan",
        "approxLocation": {
          "lat": 41.2982211,
          "lng": 69.2385223
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "초록수 바자르",
          "ko": "초르수 바자르",
          "en": "Chorsu Bazaar",
          "local": "Чорсу бозори"
        },
        "category": "MARKET",
        "timestampSec": 0,
        "summary": "중앙아시아에서 가장 큰 재래시장이라고 소개하며 과일과 채소, 고기 등을 구경합니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Chorsu Bazaar, Tashkent",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "초록수 바자르라는 중앙아시아에서 가장 큰 재래시장이라고 하는데요",
            "timestampSec": 0
          },
          {
            "quote": "아 여기는 주로 고기류를 파네요",
            "timestampSec": 194
          }
        ],
        "geocodeQuery": "Chorsu Bazaar, Tashkent",
        "mapName": "Chorsu Bozor",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 41.3267357,
          "lng": 69.2350318
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "매직시티",
          "ko": "매직시티",
          "en": "Magic City",
          "local": null
        },
        "category": "PARK",
        "timestampSec": 657,
        "summary": "아름답게 조성된 공원을 거닐며 시민에게 무료로 개방된 공간과 분수쇼를 소개합니다.",
        "area": null,
        "city": "타슈켄트",
        "countryCode": "UZ",
        "mapQuery": "Magic City, Tashkent",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "매직시티라고 하는 곳인데요 공원이 너무너무 잘 구성이 되어 있어요",
            "timestampSec": 657
          },
          {
            "quote": "이런 좋은 공간이 있잖아요 시민들에게 무료로 개방이 되더라구요",
            "timestampSec": 719
          }
        ],
        "geocodeQuery": "Magic City, Tashkent",
        "mapName": "Magic City Park",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 41.3040548,
          "lng": 69.2446519
        }
      }
    ],
    "foods": [
      {
        "name": "체리",
        "timestampSec": 30,
        "summary": "바자르 입구에서 맛본 체리가 아주 달다고 합니다.",
        "eatenAt": "초르수 바자르"
      },
      {
        "name": "살구",
        "timestampSec": 30,
        "summary": "바자르에서 맛보며 과일이 정말 달다고 감탄합니다.",
        "eatenAt": "초르수 바자르"
      },
      {
        "name": "빵",
        "timestampSec": 164,
        "summary": "갓 구운 빵을 먹으며 바삭바삭하고 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "꿀",
        "timestampSec": 305,
        "summary": "시장 상인이 맛보게 해준 꿀의 진한 맛을 소개합니다.",
        "eatenAt": "초르수 바자르"
      },
      {
        "name": "플로프(오시)",
        "timestampSec": 503,
        "summary": "고기와 채소를 넣고 기름에 지은 밥을 먹으며 고소하다고 합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "HtJZ5ijfEfw",
      "canonicalUrl": "https://www.youtube.com/watch?v=HtJZ5ijfEfw",
      "title": "[은퇴 후 우즈베키스탄] (5)실크로드의 도시, 우즈베키스탄 부하라 이야기",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-07-28T04:03:10Z",
      "lengthSeconds": 1551,
      "thumbnailUrl": "https://i.ytimg.com/vi/HtJZ5ijfEfw/maxresdefault.jpg",
      "summary": "부하라의 게스트하우스에 머물며 아르크 성채와 여러 역사 유적을 둘러보고, 구시가지 라비하우스에서 전통 공연과 식사를 즐깁니다."
    },
    "itinerary": [
      {
        "city": "부하라",
        "cityEn": "Bukhara",
        "countryCode": "UZ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "부하라",
          "ko": "부하라",
          "en": "Bukhara"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "아르크성, 이스마일 사마니 묘, 칼란 모스크와 구도심을 둘러보고 전통 공연을 관람했다.",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Bukhara, Uzbekistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bukhara, Uzbekistan",
        "approxLocation": {
          "lat": 39.7682591,
          "lng": 64.4568648
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "알마존",
          "ko": "알마존 게스트하우스",
          "en": "Almazon Guest House",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 31,
        "summary": "가정집을 개조한 게스트하우스에 도착해 숙소와 아침 식사를 소개합니다.",
        "area": null,
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Almazon Guest House, Bukhara",
        "confidence": 0.62,
        "evidence": [
          {
            "quote": "게스트하우스인데요 그 가정집을 개조해서 이렇게 만드신 거 같은데",
            "timestampSec": 31
          }
        ],
        "geocodeQuery": "Almazon Guest House, Bukhara",
        "mapName": "Guest house AL RAXMON",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 39.7751863,
          "lng": 64.4142107
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "아크라성",
          "ko": "부하라 아르크 성채",
          "en": "Ark of Bukhara",
          "local": "Buxoro Arki"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 279,
        "summary": "아르크 성채 앞에서 부하라의 역사와 성채의 건축 시기를 소개한 뒤 안으로 들어갑니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Ark of Bukhara, Bukhara",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "저는 그 아크라성이라고 하는이 성 앞에 와 있습니다",
            "timestampSec": 279
          },
          {
            "quote": "들어가 보도록 하겠습니다 입장료가 좀 세네요",
            "timestampSec": 312
          }
        ],
        "geocodeQuery": "Ark of Bukhara, Bukhara",
        "mapName": "Ark of Bukhara",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 39.7777969,
          "lng": 64.4095071
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "차시마 아이유",
          "ko": "차슈마 아유브 영묘",
          "en": "Chashma-Ayub Mausoleum",
          "local": "Chashma-Ayub maqbarasi"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 487,
        "summary": "욥의 샘물 전설을 설명하고 성소 안에서 샘물을 마셔봅니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Chashma-Ayub Mausoleum, Bukhara",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "차시마 아이유라는 건물인데요 사시마 아이브 욥의 샘물 이런 성소에 나오는 거니까 제가 한번 들어가 보도록 하겠습니다",
            "timestampSec": 519
          },
          {
            "quote": "여기 오면은 그 욥의 샘물을 마실 수 있게 하는 거 같아요",
            "timestampSec": 519
          }
        ],
        "geocodeQuery": "Chashma-Ayub Mausoleum, Bukhara",
        "mapName": "Chashmai Ayub Mausoleum",
        "mapNameScore": 0.92,
        "approxLocation": {
          "lat": 39.7782919,
          "lng": 64.4023922
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "이스마엘 사만이",
          "ko": "이스마일 사마니 영묘",
          "en": "Samanid Mausoleum",
          "local": "Ismoil Somoniy maqbarasi"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 549,
        "summary": "사마니 왕조의 영묘를 둘러보며 건물의 역사와 보존 상태를 설명합니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Samanid Mausoleum, Bukhara",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "이스마엘 사만이 모여 왔는데요 사만조의 임금이었던 것 같아요",
            "timestampSec": 549
          },
          {
            "quote": "보여지는 것이 이스마일 삼한 묘인 것입니다",
            "timestampSec": 581
          }
        ],
        "geocodeQuery": "Samanid Mausoleum, Bukhara",
        "mapName": "Ismail Samani Mausoleum",
        "mapNameScore": 0.74,
        "approxLocation": {
          "lat": 39.7770133,
          "lng": 64.4005925
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "칼란 모스크",
          "ko": "칼론 모스크",
          "en": "Kalon Mosque",
          "local": "Masjidi Kalon"
        },
        "category": "RELIGIOUS",
        "timestampSec": 618,
        "summary": "중앙아시아에서 큰 모스크 중 하나라며 한 번에 많은 사람이 예배할 수 있다고 소개합니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Kalon Mosque, Bukhara",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "칼란 모스크가 있고요 그 다음에 칼란 미나레시 있는데",
            "timestampSec": 618
          },
          {
            "quote": "그리고 우측에 보여지는 것이 칼란 모습입니다",
            "timestampSec": 650
          }
        ],
        "geocodeQuery": "Kalon Mosque, Bukhara",
        "mapName": "Kalan Mosque",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 39.7760138,
          "lng": 64.4147743
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "칼란 비나렛",
          "ko": "칼론 미나레트",
          "en": "Kalon Minaret",
          "local": "Minora-i Kalon"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 618,
        "summary": "미나레트의 높이와 예배 시간 알림, 길잡이, 감시탑 등 여러 용도를 설명합니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Kalon Minaret, Bukhara",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "삐죽하게 솟아나는 것이 이제 칼란 비나렛이라는 것이고요",
            "timestampSec": 618
          },
          {
            "quote": "이 높이가 46m라고 하더라고요",
            "timestampSec": 681
          }
        ],
        "geocodeQuery": "Kalon Minaret, Bukhara",
        "mapName": "Kalan Minaret",
        "mapNameScore": 0.82,
        "approxLocation": {
          "lat": 39.7757123,
          "lng": 64.41512
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "미르 아랍",
          "ko": "미르아랍 마드라사",
          "en": "Mir-i-Arab Madrasah",
          "local": "Mir Arab madrasasi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 650,
        "summary": "현재도 학생들이 신학을 공부하는 마드라사라고 소개합니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Mir-i-Arab Madrasah, Bukhara",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "좌측에 보이는 것이 신학교인 미르 아랍이라는 것인데요 저 신학교는 지금도 학생들이 신학 공부를 하고 있다고 합니다",
            "timestampSec": 650
          }
        ],
        "geocodeQuery": "Mir-i-Arab Madrasah, Bukhara",
        "mapName": "Mir-i-Arab Madrasa",
        "mapNameScore": 0.97,
        "approxLocation": {
          "lat": 39.7760272,
          "lng": 64.4153701
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "라비하우스",
          "ko": "라비하우즈",
          "en": "Lyabi-Hauz",
          "local": "Labi Hovuz"
        },
        "category": "ATTRACTION",
        "timestampSec": 1205,
        "summary": "카라반 상인들이 쉬고 식사하던 연못 주변의 역사적 스팟과 나스레진 호자 동상을 소개합니다.",
        "area": "구시가지",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Lyabi-Hauz, Bukhara",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "여기에 이제 맨 마지막에 들린 것이 라비하우스라는 겁니다",
            "timestampSec": 1205
          },
          {
            "quote": "카라반 상인들이 쉼을 얻고 와서 식사도 하고 그랬던 역사적인 스팟라고 하고요",
            "timestampSec": 1205
          }
        ],
        "geocodeQuery": "Lyabi-Hauz, Bukhara",
        "mapName": "Labi Hovuz",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 39.7729781,
          "lng": 64.4204278
        }
      }
    ],
    "foods": [
      {
        "name": "살구와 빵, 카이막",
        "timestampSec": 92,
        "summary": "신선한 살구와 빵에 카이막을 곁들여 먹으며 고소하고 맛있다고 합니다.",
        "eatenAt": "알마존 게스트하우스"
      },
      {
        "name": "꽃차와 말린 과일",
        "timestampSec": 1140,
        "summary": "꽃으로 만든 향긋한 차에 곁들여 먹을 말린 과일을 함께 내줍니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "L2eEsmlSsAI",
      "canonicalUrl": "https://www.youtube.com/watch?v=L2eEsmlSsAI",
      "title": "[은퇴 후 우주베키스탄] (6)죽기 전에 꼭 가봐야 할 우즈베키스탄 사마르칸트",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-08-02T00:39:42Z",
      "lengthSeconds": 1529,
      "thumbnailUrl": "https://i.ytimg.com/vi/L2eEsmlSsAI/maxresdefault.jpg",
      "summary": "부하라 외곽을 호스트와 둘러보고 체리 농장에서 체리를 맛본 뒤, 사마르칸트로 이동해 비비하눔 모스크와 레기스탄 광장, 구르에미르 영묘를 소개합니다."
    },
    "itinerary": [
      {
        "city": "부하라",
        "cityEn": "Bukhara",
        "countryCode": "UZ",
        "fromSec": 0
      },
      {
        "city": "사마르칸트",
        "cityEn": "Samarkand",
        "countryCode": "UZ",
        "fromSec": 682
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "부하라",
          "ko": "부하라",
          "en": "Bukhara"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "호스트와 외곽 모스크·체리 농장·여름 별장을 둘러보고 현지 음식을 먹었다.",
        "city": "부하라",
        "countryCode": "UZ",
        "mapQuery": "Bukhara, Uzbekistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bukhara, Uzbekistan",
        "approxLocation": {
          "lat": 39.7682591,
          "lng": 64.4568648
        }
      },
      {
        "names": {
          "asShown": "사마르칸트",
          "ko": "사마르칸트",
          "en": "Samarkand"
        },
        "category": "CITY",
        "timestampSec": 682,
        "summary": "비비하눔 모스크와 레기스탄 광장, 구르 아미르 묘를 둘러봤다.",
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Samarkand, Uzbekistan",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Samarkand, Uzbekistan",
        "approxLocation": {
          "lat": 39.6507963,
          "lng": 66.9653502
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "비비한 온 모스크",
          "ko": "비비하눔 모스크",
          "en": "Bibi-Khanym Mosque",
          "local": "Bibixonim masjidi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 783,
        "summary": "팀루르가 세웠다고 소개하며 모스크의 규모와 쿠란 전시물을 보여줍니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Bibi-Khanym Mosque, Samarkand",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "여행은 비비하는 모습 그라고 해서요 가장 사랑했던 그 부인가 지었다는 리뷰하는 모습 그부터 시작하려고 합니다",
            "timestampSec": 783
          },
          {
            "quote": "비비한 온 모스크는요 중앙아시아의 모스크 중에서 가장 크고 가장 아름답다고 합니다",
            "timestampSec": 783
          }
        ],
        "geocodeQuery": "Bibi-Khanym Mosque, Samarkand",
        "mapName": "Bibi-Khanym Mosque",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 39.6607343,
          "lng": 66.9802003
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "레지스티안 광장",
          "ko": "레기스탄 광장",
          "en": "Registan",
          "local": "Registon"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 844,
        "summary": "사마르칸트의 중심이자 역사적 중심지라며 광장과 주변 마드라사를 소개합니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Registan, Samarkand",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "비비하는 모스크에서 약 10분 정도 더 걸어왔더니 여기에 메기스탄 광장이 있는데요",
            "timestampSec": 844
          },
          {
            "quote": "사마르칸트의 아마 가장 중심이 되는 것 또 팀으로 시대에 그 역사의 중심에 있었던 곳이 에리스탄 광장이라고 합니다",
            "timestampSec": 874
          }
        ],
        "geocodeQuery": "Registan, Samarkand",
        "mapName": "Registan Square",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 39.6546466,
          "lng": 66.9757669
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "틸라 코리마 드레스",
          "ko": "틸라코리 마드라사",
          "en": "Tilya-Kori Madrasah",
          "local": "Tillakori madrasasi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 996,
        "summary": "레기스탄 광장 중앙의 마드라사라며 안쪽의 넓은 정원과 황금빛 장식을 보여줍니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Tilya-Kori Madrasah, Samarkand",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "저 가운데 있는 것이 틸라 코리마 드레스 하고요",
            "timestampSec": 996
          },
          {
            "quote": "가운데 있는 칠레 쿄리 아들이 차로 들어와 봤는데요 여기도 안에 보면 이렇게 충전 같이 넓은 정원이 있고요",
            "timestampSec": 1104
          }
        ],
        "geocodeQuery": "Tilya-Kori Madrasah, Samarkand",
        "mapName": "Tilya-Kori Madrasa",
        "mapNameScore": 0.97,
        "approxLocation": {
          "lat": 39.6553779,
          "lng": 66.9756083
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "울루브백 마드리사",
          "ko": "울루그베그 마드라사",
          "en": "Ulugh Beg Madrasah",
          "local": "Ulugʻbek madrasasi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 996,
        "summary": "마드라사 안 박물관에서 과거 교과서와 수학자·신학자 울루그베그를 소개합니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Ulugh Beg Madrasah, Samarkand",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "왼쪽에 보여지는 것이 울루브백 마드리사인데요",
            "timestampSec": 996
          },
          {
            "quote": "물류백 마드레스 안에 들어오면 여기에 이제 박물관이 있어요",
            "timestampSec": 1027
          }
        ],
        "geocodeQuery": "Ulugh Beg Madrasah, Samarkand",
        "mapName": "Ulugh Beg Madrasah",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 39.6546615,
          "lng": 66.974787
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "세류돌",
          "ko": "셰르도르 마드라사",
          "en": "Sher-Dor Madrasah",
          "local": "Sherdor madrasasi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 996,
        "summary": "광장 오른쪽에 있는 마드라사로 소개합니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Sher-Dor Madrasah, Samarkand",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "그리고 우측에 보여지는 것이 세류돌을 만들어서 물론 마들의 사로 들어와 봤는데요",
            "timestampSec": 996
          }
        ],
        "geocodeQuery": "Sher-Dor Madrasah, Samarkand",
        "mapName": "Sherdor Madrasa",
        "mapNameScore": 0.96,
        "approxLocation": {
          "lat": 39.6548637,
          "lng": 66.9763004
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "그루 아메리주",
          "ko": "구르에미르 영묘",
          "en": "Gur-e-Amir Mausoleum",
          "local": "Goʻri Amir maqbarasi"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1174,
        "summary": "티무르와 그의 가족, 스승이 묻힌 곳이라며 영묘와 지하 묘실을 둘러봅니다.",
        "area": null,
        "city": "사마르칸트",
        "countryCode": "UZ",
        "mapQuery": "Gur-e-Amir Mausoleum, Samarkand",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "그루 아메리주라는 것인데요 구르는이 나라 말로다 묘라는 뜻이고요 암으로는 지배자란 뜻이래요",
            "timestampSec": 1174
          },
          {
            "quote": "여기 지하로 들어가면 여기 진짜 아무런 팀을 위해 아 묘가 여기 있다고 합니다",
            "timestampSec": 1341
          }
        ],
        "geocodeQuery": "Gur-e-Amir Mausoleum, Samarkand",
        "mapName": "Amir Temur Mausoleum Gur-i Amir Сomplex",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 39.6485469,
          "lng": 66.9692492
        }
      }
    ],
    "foods": [
      {
        "name": "체리",
        "timestampSec": 163,
        "summary": "농장에서 직접 딴 체리를 맛보고 아주 맛있다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "빵과 생야채",
        "timestampSec": 468,
        "summary": "빵과 야채를 받고 생파를 소스에 찍어 먹으며 치즈 같은 맛이라고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "5TEmu-WmcWM",
      "canonicalUrl": "https://www.youtube.com/watch?v=5TEmu-WmcWM",
      "title": "[은퇴 후 키르기스스탄] (1)걸어서 키르기스스탄 국경 넘기!",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-06-02T04:55:02Z",
      "lengthSeconds": 1097,
      "thumbnailUrl": "https://i.ytimg.com/vi/5TEmu-WmcWM/maxresdefault.jpg",
      "summary": "알마티에서 버스를 타고 키르기스스탄으로 이동해 걸어서 국경을 넘고 비슈케크에 도착합니다. 현지 음식을 맛보고, 낯선 여행자를 도와준 사람들의 따뜻한 마음을 이야기합니다."
    },
    "itinerary": [
      {
        "city": "알마티",
        "cityEn": "Almaty",
        "countryCode": "KZ",
        "fromSec": 0
      },
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 325
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "알마티",
          "ko": "알마티",
          "en": "Almaty"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "숙소를 떠나 사이란 버스터미널에서 키르기스스탄행 버스를 탔습니다.",
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Almaty, Kazakhstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Almaty, Kazakhstan",
        "approxLocation": {
          "lat": 43.2379761,
          "lng": 76.8828618
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "사이란 버스터미널",
          "ko": "사이란 버스터미널",
          "en": "Sairan Bus Station",
          "local": null
        },
        "category": "TRANSPORT",
        "timestampSec": 31,
        "summary": "키르기스스탄으로 가는 버스를 타기 위해 터미널에 왔다고 합니다.",
        "area": null,
        "city": "알마티",
        "countryCode": "KZ",
        "mapQuery": "Sairan Bus Station, Almaty",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "키르키스탄으로 가기 위해서 사이란 버스터미널에 왔어요",
            "timestampSec": 31
          }
        ],
        "geocodeQuery": "Sairan Bus Station, Almaty",
        "mapName": "Bus station “Sayran”",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 43.2436548,
          "lng": 76.8584992
        }
      },
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 325,
        "summary": "게스트하우스에 머물며 시내를 둘러보고 전통 음식 라그만을 먹었습니다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 3,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "라바시",
          "ko": "라바시",
          "en": "Lavash",
          "local": null
        },
        "category": "FOOD",
        "timestampSec": 595,
        "summary": "저녁을 먹으러 들러 라그만을 주문하고 음식과 가격을 소개합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Lavash, Bishkek",
        "confidence": 0.72,
        "evidence": [
          {
            "quote": "체인점이어서 그런지 키르키스탄에도 있네요 저녁을 여기서 먹어보려고 해요",
            "timestampSec": 595
          },
          {
            "quote": "카자흐스탄에서 똑같은 라바시라는 식당에서 먹었을 때",
            "timestampSec": 844
          }
        ],
        "geocodeQuery": "Lavash, Bishkek",
        "mapName": "InLavash",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 42.8703626,
          "lng": 74.588595
        }
      }
    ],
    "foods": [
      {
        "name": "플로프(볶음밥)",
        "timestampSec": 169,
        "summary": "볶음밥 같은 음식이라고 소개하지만 버스 출발 때문에 한 숟갈밖에 먹지 못합니다.",
        "eatenAt": null
      },
      {
        "name": "막심(발효 곡물 음료)",
        "timestampSec": 381,
        "summary": "미숫가루나 우유 같은 맛이라고 말하며, 처음에는 톡 쏘는 느낌이 난다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "라그만",
        "timestampSec": 746,
        "summary": "말고기와 수제비 같은 면을 육수에 끓인 키르기스스탄 전통 음식이라고 소개합니다.",
        "eatenAt": "라바시"
      },
      {
        "name": "달지 않은 튀김빵",
        "timestampSec": 812,
        "summary": "도넛처럼 튀겼지만 달지 않고, 설탕 없이도 맛있다고 합니다.",
        "eatenAt": "라바시"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "3XUDspif8ME",
      "canonicalUrl": "https://www.youtube.com/watch?v=3XUDspif8ME",
      "title": "[은퇴 후 키르기스스탄] (2)세계 최빈국 키르기스스탄 물가 및 여행정보",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-06-08T11:56:16Z",
      "lengthSeconds": 1344,
      "thumbnailUrl": "https://i.ytimg.com/vi/3XUDspif8ME/maxresdefault.jpg",
      "summary": "비슈케크의 오시 바자르에서 현지 식재료와 물가를 살펴보고, 알라투 광장과 역사박물관·승리광장을 둘러봅니다. 현지 음식을 맛보며 여행 정보를 전합니다."
    },
    "itinerary": [
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "오쉬 바자르를 둘러보고 알라투 광장과 공원, 승전 기념 광장과 모스크를 방문한 뒤 현지 식당에서 식사했다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "오씨바자르",
          "ko": "오시 바자르",
          "en": "Osh Bazaar",
          "local": "Ош базары"
        },
        "category": "MARKET",
        "timestampSec": 0,
        "summary": "키르기스스탄에서 가장 큰 재래시장이라며 시장을 걸으며 빵과 향신료, 농산물 등을 살펴봅니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Osh Bazaar, Bishkek",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "오늘은 제가 전통시장 구경을 좀 하려고 했는데요 오씨바자르라고 하더라구요",
            "timestampSec": 0
          },
          {
            "quote": "제가 어디 가면은 꼭 들리는 곳이 재래시장인데요",
            "timestampSec": 164
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 3,
        "names": {
          "asShown": "알라토 강자",
          "ko": "알라투 광장",
          "en": "Ala-Too Square",
          "local": "Ала-Тоо аянты"
        },
        "category": "PARK",
        "timestampSec": 831,
        "summary": "비슈케크 중심에 있는 광장에 나와 마나스상과 주변 명소를 소개합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Ala-Too Square, Bishkek",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "비슈케크의 가장 중심이라고 할 수 있는 알라토 강자의 지금 나와 있는데요",
            "timestampSec": 831
          }
        ],
        "geocodeQuery": "Ala-Too Square, Bishkek",
        "mapName": "Ala-Too Square, 51 Razzakov St, Bishkek, Kyrgyzstan",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.8757128,
          "lng": 74.6036696
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "마나스상",
          "ko": "마나스 동상",
          "en": "Manas Monument",
          "local": "Манас айкели"
        },
        "category": "ATTRACTION",
        "timestampSec": 831,
        "summary": "키르기스스탄에서 존경받는 서사시인이자 장군인 마나스를 기리는 동상을 소개합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Manas Monument, Bishkek",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "여기 보이는 장군상이 하나 있잖아요 마나스상인데 키르키스탄의 가장 존경받는 인물이라고 해요",
            "timestampSec": 831
          }
        ],
        "geocodeQuery": "Manas Monument, Bishkek",
        "mapName": "Aikol Manas Statue",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 42.8766909,
          "lng": 74.6037122
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "역사박물관",
          "ko": "키르기스 공화국 국립역사박물관",
          "en": "National Historical Museum of the Kyrgyz Republic",
          "local": "Кыргыз Республикасынын Улуттук тарых музейи"
        },
        "category": "MUSEUM",
        "timestampSec": 831,
        "summary": "광장 뒤편의 역사박물관을 가리키며 키르기스스탄의 역사와 유적에 관해 이야기합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "National Historical Museum of the Kyrgyz Republic, Bishkek",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "뒤로 보이는 것이 이제 역사박물관이고요",
            "timestampSec": 831
          },
          {
            "quote": "특별히 그 유속이픈 역사의 유적물들은 없더라고요",
            "timestampSec": 861
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 6,
        "names": {
          "asShown": "승전 기념 광장",
          "ko": "승리 광장",
          "en": "Victory Square",
          "local": "Жеңиш аянты"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 982,
        "summary": "제2차 세계대전 승리를 기념하는 광장의 조형물과 꺼지지 않는 불을 보여줍니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Victory Square, Bishkek",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "승전 기념 광장이라고 하는데요 2차대전 승전 기념해서 비를 만들고",
            "timestampSec": 982
          },
          {
            "quote": "그 가운데는 영원히 꺼지지 않는 불 불이 지금도 타오르고 있습니다",
            "timestampSec": 1012
          }
        ],
        "geocodeQuery": "Victory Square, Bishkek",
        "mapName": "Victory Square",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.8793443,
          "lng": 74.6161017
        }
      }
    ],
    "foods": [
      {
        "name": "쿠미스(발효 마유)",
        "timestampSec": 65,
        "summary": "말젖을 발효해 요구르트처럼 만든 음료로, 처음에는 신맛이 강하지만 갈증을 달래기 좋다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "쿠루트(말린 치즈)",
        "timestampSec": 441,
        "summary": "동글동글한 알 모양의 치즈를 말린 것으로 짭짤하다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "체리",
        "timestampSec": 558,
        "summary": "알이 크고 맛있다며 키르기스스탄에서 살구와 함께 추천합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "샤슬릭(꼬치구이)",
        "timestampSec": 1075,
        "summary": "비슈케크에서 꼬치구이가 맛있기로 유명한 곳에서 저녁 식사로 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "수프",
        "timestampSec": 1105,
        "summary": "저녁 식사로 나온 수프를 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "샐러드",
        "timestampSec": 1105,
        "summary": "저녁 식사에 곁들여 나온 샐러드를 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "난",
        "timestampSec": 1105,
        "summary": "빵을 찍어 먹는 방식으로 식사하며 맛있다고 합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "qYLi0CNbOHU",
      "canonicalUrl": "https://www.youtube.com/watch?v=qYLi0CNbOHU",
      "title": "[은퇴 후 키르기스스탄] (3)바다보다 넓다는 이식쿨 가는 험난한 길",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-06-13T09:51:31Z",
      "lengthSeconds": 1052,
      "thumbnailUrl": "https://i.ytimg.com/vi/qYLi0CNbOHU/maxresdefault.jpg",
      "summary": "비슈케크에서 촐폰아타까지 힘들게 이동한 뒤 이식쿨 호수와 톈산을 둘러보고, 현지 식당에서 만두와 면 요리, 소고기 국물 요리를 먹습니다."
    },
    "itinerary": [
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 0
      },
      {
        "city": "촐폰아타",
        "cityEn": "Cholpon-Ata",
        "countryCode": "KG",
        "fromSec": 451
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "시내버스를 타고 둘러본 뒤 숙소를 나와 이식쿨호수 방면으로 이동했다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "names": {
          "asShown": "촐폰아타",
          "ko": "촐폰아타",
          "en": "Cholpon-Ata"
        },
        "category": "CITY",
        "timestampSec": 451,
        "summary": "촐폰아타에 도착해 숙소를 찾고 이식쿨호수와 주변 상점·식당을 둘러봤다.",
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Cholpon-Ata, Kyrgyzstan",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Cholpon-Ata, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.6485381,
          "lng": 77.0827511
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "텐산",
          "ko": "톈산산맥",
          "en": "Tian Shan",
          "local": "Теңир-Тоо"
        },
        "category": "NATURE",
        "timestampSec": 543,
        "summary": "호수 뒤로 보이는 산이 톈산이라고 소개합니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Tian Shan, Cholpon-Ata",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "저 뒤에 보이면 보이는 것이 이제 텐산이잖아요 텐산을 뒤에 안고 호수가 여기 있어요",
            "timestampSec": 543
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "20쿨",
          "ko": "이식쿨 호수",
          "en": "Issyk-Kul",
          "local": "Ысык-Көл"
        },
        "category": "NATURE",
        "timestampSec": 543,
        "summary": "물이 깨끗하고 바다처럼 넓으며, 겨울에도 얼지 않는다고 설명합니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Issyk-Kul, Cholpon-Ata",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "물이 깨끗하네요 정말 깨끗하네",
            "timestampSec": 576
          },
          {
            "quote": "이게 20쿨이라는 것이 뭐냐면이 나라 말로다 뜨거운 얼지 않는 그런 뜻이라고 하는데",
            "timestampSec": 658
          },
          {
            "quote": "여기와 마치 이게 바다 같아요 바다",
            "timestampSec": 688
          }
        ],
        "geocodeQuery": "Ысык-Көл, Kyrgyzstan",
        "mapName": "Issyk Kul",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.3882639,
          "lng": 77.2864879
        }
      }
    ],
    "foods": [
      {
        "name": "구운 옥수수",
        "timestampSec": 377,
        "summary": "길가에서 불에 직접 구운 옥수수에 설탕을 뿌려 먹으며, 단맛이 강하지 않다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "만두",
        "timestampSec": 900,
        "summary": "주문하지 않은 만두를 맛보고 맛있다고 합니다.",
        "eatenAt": "카페 샤슬릭 센터"
      },
      {
        "name": "면 요리",
        "timestampSec": 900,
        "summary": "면발이 약간 딱딱해 올챙이국수 같다고 말하고, 다른 음식은 부드럽고 매콤하다고 합니다.",
        "eatenAt": "카페 샤슬릭 센터"
      },
      {
        "name": "소고기 국물 요리",
        "timestampSec": 931,
        "summary": "양고기인 줄 알았지만 소고기라고 확인하고, 진한 국물이 갈비탕 같다고 말합니다.",
        "eatenAt": "카페 샤슬릭 센터"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "wBy3wjTKju4",
      "canonicalUrl": "https://www.youtube.com/watch?v=wBy3wjTKju4",
      "title": "[은퇴 후 키르기스스탄] (4)키르기스스탄 시골 인심에 반하다.",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-06-19T08:11:51Z",
      "lengthSeconds": 1525,
      "thumbnailUrl": "https://i.ytimg.com/vi/wBy3wjTKju4/maxresdefault.jpg",
      "summary": "촐폰아타에서 시골 식당과 관광 시즌 행사장을 둘러본 뒤 이식쿨 호수를 찾아갑니다. 산 아래 마을을 지나 암각화 야외 박물관을 둘러보고, 현지 학생들의 친절을 경험합니다."
    },
    "itinerary": [
      {
        "city": "촐폰아타",
        "cityEn": "Cholpon-Ata",
        "countryCode": "KG",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "촐폰아타",
          "ko": "촐폰아타",
          "en": "Cholpon-Ata"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "시골 식당에서 현지 음식을 맛보고 관광 시즌 행사와 이식쿨 호수, 암각화 야외 박물관을 둘러봤다.",
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Cholpon-Ata, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Cholpon-Ata, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.6485381,
          "lng": 77.0827511
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "텐산",
          "ko": "톈산산맥",
          "en": "Tian Shan",
          "local": "Теңир-Тоо"
        },
        "category": "NATURE",
        "timestampSec": 309,
        "summary": "텐산이 병풍처럼 둘러싼 아늑한 동네라며 산의 풍경을 소개합니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Tian Shan, Cholpon-Ata",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "텐산들이 이렇게 병풍처럼 둘러져 있고요 아주 아늑한 동네입니다",
            "timestampSec": 309
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 3,
        "names": {
          "asShown": "이시클 호수",
          "ko": "이식쿨 호수",
          "en": "Issyk-Kul Lake",
          "local": "Ысык-Көл"
        },
        "category": "NATURE",
        "timestampSec": 609,
        "summary": "바다처럼 끝없이 넓고 시원한 호수라며 크기와 실크로드의 옛길을 설명합니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Issyk-Kul Lake, Cholpon-Ata",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "이제 20쿨로 가도록 하겠습니다 키르키스탄 사람들이 아마 가장 와보고 싶어 하는 곳이 이스크를 호수일 수도 있어요",
            "timestampSec": 609
          },
          {
            "quote": "정말 시원하구요 이걸 보고 누가 허술하고 하겠어요 바다예요 바다 끝이 없죠",
            "timestampSec": 640
          }
        ],
        "geocodeQuery": "Ысык-Көл, Kyrgyzstan",
        "mapName": "Issyk Kul",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 42.3882639,
          "lng": 77.2864879
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "뮤지엄",
          "ko": "촐폰아타 암각화 야외 박물관",
          "en": "Cholpon-Ata Petroglyphs Open-Air Museum",
          "local": "Чолпон-Ата петроглифтер музейи"
        },
        "category": "MUSEUM",
        "timestampSec": 942,
        "summary": "돌로 가득한 야외 박물관에서 바위 그림을 살펴보고 학생들에게 유적의 이야기를 듣습니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Cholpon-Ata Petroglyphs Open-Air Museum, Cholpon-Ata",
        "confidence": 0.86,
        "evidence": [
          {
            "quote": "이게 아마 선사시대 유적 같아 이게 다 유족이지 않을까 생각이 들어요",
            "timestampSec": 942
          },
          {
            "quote": "돌로 가득 덮인 오픈된 박물관이에요 여기가 뮤지엄 뮤제",
            "timestampSec": 982
          },
          {
            "quote": "여학생들이 에이씨한테 히스토리 가 사냥 사냥 같은 것을이 바위에다가 세워놨구나",
            "timestampSec": 1135
          }
        ],
        "geocodeQuery": "Cholpon-Ata Petroglyphs Open-Air Museum, Cholpon-Ata",
        "mapName": "Petroglyphs Museum",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 42.6578793,
          "lng": 77.0567959
        }
      }
    ],
    "foods": [
      {
        "name": "소시지빵",
        "timestampSec": 103,
        "summary": "소시지 같은 모양의 빵을 맛있어 보인다며 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "초콜릿 음료",
        "timestampSec": 149,
        "summary": "커피인 줄 알고 주문했지만 커피가 아니라 초콜릿이라고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "라면",
        "timestampSec": 180,
        "summary": "식당에서 라면을 끓여 주었다고 이야기합니다.",
        "eatenAt": null
      },
      {
        "name": "꿀차",
        "timestampSec": 751,
        "summary": "카페에서 꿀을 넣은 차를 주문하고 뜨거운 물을 받습니다.",
        "eatenAt": null
      },
      {
        "name": "사탕",
        "timestampSec": 1478,
        "summary": "학생들이 사탕을 건네며 먹으라고 권합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "95-gfZzuAz0",
      "canonicalUrl": "https://www.youtube.com/watch?v=95-gfZzuAz0",
      "title": "[키르기스스탄 1편] 여행자를 가슴뛰게 하는 마지막 미지의 나라! 키르기스스탄",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2025-08-15T23:00:07Z",
      "lengthSeconds": 2274,
      "thumbnailUrl": "https://i.ytimg.com/vi/95-gfZzuAz0/maxresdefault.jpg",
      "summary": "비슈케크에 도착해 오시 바자르에서 현지인과 전통 음료·음식을 맛보고, 알라투 광장과 역사박물관, 판필로프 공원 등 시내 명소를 둘러봅니다."
    },
    "itinerary": [
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "호텔에 머물며 오시 바자르와 알라투 광장, 공원을 둘러보고 현지 음식과 음료를 맛봤다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "Bishkek's Manas International Airport",
          "ko": "마나스 국제공항",
          "en": "Manas International Airport",
          "local": null
        },
        "category": "TRANSPORT",
        "timestampSec": 0,
        "summary": "비슈케크에 도착해 공항에서 얀덱스 택시를 찾습니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Manas International Airport, Bishkek",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "Arrival at Bishkek's Manas International Airport",
            "timestampSec": 0
          }
        ],
        "geocodeQuery": "Manas International Airport, Bishkek",
        "mapName": "Manas International Airport",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 43.0542118,
          "lng": 74.4694938
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "City Hotel, Bishkek",
          "ko": "시티 호텔",
          "en": "City Hotel",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 92,
        "summary": "호텔에 도착해 체크인하고 다음 날 조식과 숙박 연장을 문의합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "City Hotel, Bishkek",
        "confidence": 0.82,
        "evidence": [
          {
            "quote": "[City Hotel, Bishkek] - Hello! I'd like to check-in.",
            "timestampSec": 92
          }
        ],
        "geocodeQuery": "City Hotel, Bishkek",
        "mapName": "City Hotel Bishkek",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.8488929,
          "lng": 74.6084481
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "Jerry Market",
          "ko": "오시 바자르",
          "en": "Osh Bazaar",
          "local": "Ош базары"
        },
        "category": "MARKET",
        "timestampSec": 244,
        "summary": "현지인 아델레이드와 시장을 둘러보며 전통 음료와 음식, 생활 문화를 소개합니다.",
        "area": "오시 바자르 일대",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Osh Bazaar, Bishkek",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "Gotta kick off my Kyrgyzstan trip at the bustling Jerry Market.",
            "timestampSec": 244
          },
          {
            "quote": "Kyrgyzstan’s Osh Bazaar is in Bishkek.",
            "timestampSec": 244
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 5,
        "names": {
          "asShown": "Ala-Too Square",
          "ko": "알라투 광장",
          "en": "Ala-Too Square",
          "local": "Ала-Тоо аянты"
        },
        "category": "ATTRACTION",
        "timestampSec": 1495,
        "summary": "유명한 광장인 알라투 광장을 방문하고 광장의 역사와 의식을 소개합니다.",
        "area": "도심",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Ala-Too Square, Bishkek",
        "confidence": 0.99,
        "evidence": [
          {
            "quote": "I want to visit the famous square. The Ala-Too Square!",
            "timestampSec": 1495
          },
          {
            "quote": "They have a military ceremony every few hours at Ala-Too Square.",
            "timestampSec": 1562
          }
        ],
        "geocodeQuery": "Ala-Too Square, Bishkek",
        "mapName": "Ala-Too Square, 51 Razzakov St, Bishkek, Kyrgyzstan",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.8757128,
          "lng": 74.6036696
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "National History Museum in Alato",
          "ko": "키르기스스탄 국립역사박물관",
          "en": "National Historical Museum of the Kyrgyz Republic",
          "local": "Кыргыз Республикасынын Улуттук тарых музейи"
        },
        "category": "MUSEUM",
        "timestampSec": 1562,
        "summary": "박물관을 보여주며 키르기스스탄의 역사와 소장품을 설명합니다.",
        "area": "도심",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "National Historical Museum of the Kyrgyz Republic, Bishkek",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "This is the National History Museum in Alato. The museum displays over 120,000 items.",
            "timestampSec": 1562
          }
        ],
        "geocodeQuery": "National Historical Museum of the Kyrgyz Republic, Bishkek",
        "mapName": "State History Museum",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 42.8776859,
          "lng": 74.6037608
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "Lenin statue",
          "ko": "레닌 동상",
          "en": "Lenin Statue",
          "local": "Лениндин эстелиги"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1595,
        "summary": "알라투 광장 뒤에 남아 있는 레닌 동상을 보여주며 소련 시절의 역사를 이야기합니다.",
        "area": "도심",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Lenin Statue, Bishkek",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "There’s a statue still standing behind Alatoo Square to this day. This is the Lenin statue.",
            "timestampSec": 1595
          }
        ],
        "geocodeQuery": "Lenin Statue, Bishkek",
        "mapName": "Vladimir Lenin Statue",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 42.8785619,
          "lng": 74.6039076
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "Panfilov Park",
          "ko": "판필로프 공원",
          "en": "Panfilov Park",
          "local": "Панфилов атындагы парк"
        },
        "category": "PARK",
        "timestampSec": 1625,
        "summary": "공원을 산책하며 장군 판필로프를 기려 조성된 곳이라고 소개합니다.",
        "area": "도심",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Panfilov Park, Bishkek",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "This place is called Panfilov Park.",
            "timestampSec": 1625
          },
          {
            "quote": "So this park was made in Panfilov's honor.",
            "timestampSec": 1625
          }
        ],
        "geocodeQuery": "Panfilov Park, Bishkek",
        "mapName": "Panfilov Park",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.8796914,
          "lng": 74.6001474
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "Presidential Palce",
          "ko": "키르기스스탄 백악관",
          "en": "White House",
          "local": "Ак үй"
        },
        "category": "INSTITUTION",
        "timestampSec": 1922,
        "summary": "옛 대통령궁인 백악관을 보여주며 혁명 이후 대통령궁이 이전됐다고 설명합니다.",
        "area": "도심",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "White House, Bishkek",
        "confidence": 0.95,
        "evidence": [
          {
            "quote": "This is the Presidential Palce. It’s called the White House, just like in the U.S.",
            "timestampSec": 1922
          },
          {
            "quote": "The Presidential Palace was closed and relocated since then.",
            "timestampSec": 1922
          }
        ],
        "geocodeQuery": "White House, Bishkek",
        "mapName": "VJG2+R2H White House",
        "mapNameScore": 0.72,
        "approxLocation": {
          "lat": 42.8772492,
          "lng": 74.6002389
        }
      }
    ],
    "foods": [
      {
        "name": "아랄라시",
        "timestampSec": 406,
        "summary": "밀레 음료 막심과 우유 음료 찰랍을 섞은 전통 음료로, 시큼하고 짭짤한 맛이 난다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "배맛 탄산음료",
        "timestampSec": 719,
        "summary": "소련 시절부터 마셨다는 음료 기계에서 받은 배맛 탄산음료로, 갈증을 풀기에 좋다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "추축(말고기 소시지)",
        "timestampSec": 885,
        "summary": "말고기와 지방을 섞은 전통 소시지로, 고기는 맛있지만 지방은 먹기 어렵다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "나밧",
        "timestampSec": 979,
        "summary": "설탕을 끓여 만든 단단한 결정 설탕으로, 차에 넣어 먹는다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "산자",
        "timestampSec": 1041,
        "summary": "밀가루 반죽을 모양내 튀기고 슈가파우더를 뿌린 과자로, 명절과 결혼식에 먹는다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "삼사",
        "timestampSec": 1236,
        "summary": "고기와 감자, 양파를 밀가루 반죽에 넣어 구운 음식으로, 만두와 비슷하지만 바삭하다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "난",
        "timestampSec": 1407,
        "summary": "화덕에서 갓 구운 빵으로, 따끈하고 향이 좋으며 빵만 먹어도 충분히 맛있다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "카이막",
        "timestampSec": 1431,
        "summary": "갓 구운 빵에 곁들이는 크림 같은 딥으로, 빵과 함께 먹으면 맛있다고 합니다.",
        "eatenAt": "오시 바자르"
      },
      {
        "name": "쿠미스(말젖 발효 음료)",
        "timestampSec": 1655,
        "summary": "말젖으로 만든 새콤한 음료로, 갈증 해소에 좋고 숙취 해소에도 마신다고 합니다.",
        "eatenAt": "판필로프 공원"
      },
      {
        "name": "보르소크",
        "timestampSec": 2047,
        "summary": "튀긴 빵으로, 카이막에 곁들이며 부드럽고 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "만티",
        "timestampSec": 2077,
        "summary": "중앙아시아에서 인기 있는 만두로, 유튜버가 특히 맛있다며 극찬합니다.",
        "eatenAt": null
      },
      {
        "name": "베슈바르막",
        "timestampSec": 2110,
        "summary": "3년 전 맛이 그리워 다시 주문한 키르기스스탄 음식으로, 말고기를 먼저 맛봅니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "iILSErUktkc",
      "canonicalUrl": "https://www.youtube.com/watch?v=iILSErUktkc",
      "title": "처음 본 키르기스 여성이 데이트 신청을! [키르기스스탄 2편]",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2025-08-22T23:05:54Z",
      "lengthSeconds": 2049,
      "thumbnailUrl": "https://i.ytimg.com/vi/iILSErUktkc/maxresdefault.jpg",
      "summary": "비슈케크의 대형 컨테이너 시장 도르도이를 둘러보고 현지인들과 교류합니다. 과거에 도움을 준 지인을 만나 키르기스스탄 문화를 이야기한 뒤 전통 결혼식에 참석합니다."
    },
    "itinerary": [
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "도르도이 시장을 둘러보고 공원 공연과 지인을 만난 뒤 키르기스 전통 결혼식에 참석했다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "도로도이 마자르",
          "ko": "도르도이 시장",
          "en": "Dordoy Bazaar",
          "local": "Дордой базары"
        },
        "category": "MARKET",
        "timestampSec": 127,
        "summary": "컨테이너로 이루어진 큰 시장을 둘러보며 상인들과 이야기하고 현지 간식과 상품을 소개합니다.",
        "area": null,
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Dordoy Bazaar, Bishkek",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "특별한 시장이 있다. 그래서 와서요. 컨테이너 시장이라고 하기도 하는데요. 도로도이 마자르라고 하더라고요.",
            "timestampSec": 127
          },
          {
            "quote": "도르도이 재례 시장이었습니다.",
            "timestampSec": 762
          }
        ],
        "geocodeQuery": "Dordoy Bazaar, Bishkek",
        "mapName": "Dordoy Bazaar",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 42.933333,
          "lng": 74.620833
        }
      }
    ],
    "foods": [
      {
        "name": "차이(차)",
        "timestampSec": 252,
        "summary": "시장 상인이 내준 차에 설탕을 듬뿍 넣어 마시며 뜨겁다고 말합니다.",
        "eatenAt": "도르도이 시장"
      },
      {
        "name": "달콤한 팬케이크",
        "timestampSec": 667,
        "summary": "현지식 부침 음식을 맛보고 밀가루 부침과 다르며 꽤 달다고 말합니다.",
        "eatenAt": "도르도이 시장"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "aWanwhyBhz8",
      "canonicalUrl": "https://www.youtube.com/watch?v=aWanwhyBhz8",
      "title": "초원의 딸과 중앙아시아 천산 여행 [키르기스스탄 3편]",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2025-08-29T23:00:02Z",
      "lengthSeconds": 1996,
      "thumbnailUrl": "https://i.ytimg.com/vi/aWanwhyBhz8/maxresdefault.jpg",
      "summary": "촐폰아타에서 이식쿨 호수를 소개한 뒤 카라콜 인근 카르카라로 이동해 유목 생활과 천산의 자연을 보여 줍니다. 헬기 비행이 취소되자 말을 타고, 쿠르트와 발효 마유·생마유를 맛봅니다."
    },
    "itinerary": [
      {
        "city": "비슈케크",
        "cityEn": "Bishkek",
        "countryCode": "KG",
        "fromSec": 0
      },
      {
        "city": "촐폰아타",
        "cityEn": "Cholpon-Ata",
        "countryCode": "KG",
        "fromSec": 485
      },
      {
        "city": "카라콜",
        "cityEn": "Karakol",
        "countryCode": "KG",
        "fromSec": 1025
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "비슈케크",
          "ko": "비슈케크",
          "en": "Bishkek"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "택시 사고를 겪고 디나르와 합류해 천산 트레킹을 위해 출발한다.",
        "city": "비슈케크",
        "countryCode": "KG",
        "mapQuery": "Bishkek, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Bishkek, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.8746212,
          "lng": 74.5697617
        }
      },
      {
        "names": {
          "asShown": "촐폰아타",
          "ko": "촐폰아타",
          "en": "Cholpon-Ata"
        },
        "category": "CITY",
        "timestampSec": 485,
        "summary": "이식쿨 호수와 주변 천산 풍경을 둘러보고 이동 중 휴게소와 양봉장을 방문한다.",
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Cholpon-Ata, Kyrgyzstan",
        "confidence": 0.9,
        "order": 2,
        "geocodeQuery": "Cholpon-Ata, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.6485381,
          "lng": 77.0827511
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "이식이",
          "ko": "이식쿨 호수",
          "en": "Issyk-Kul Lake",
          "local": "Ысык-Көл"
        },
        "category": "NATURE",
        "timestampSec": 485,
        "summary": "바다처럼 넓은 호수라며 염분 때문에 겨울에도 얼지 않는다고 소개합니다.",
        "area": null,
        "city": "촐폰아타",
        "countryCode": "KG",
        "mapQuery": "Issyk-Kul Lake, Cholpon-Ata",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "키르키스타는 바다가 없잖아요. 그런데 마치 바다하고 똑같은데 이식이는 호수야요.",
            "timestampSec": 485
          },
          {
            "quote": "이시쿨은 키리케어로다가 뜨거운 호수라고 하더라고요.",
            "timestampSec": 515
          }
        ],
        "geocodeQuery": "Ысык-Көл, Kyrgyzstan",
        "mapName": "Issyk Kul",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 42.3882639,
          "lng": 77.2864879
        }
      },
      {
        "names": {
          "asShown": "카라콜",
          "ko": "카라콜",
          "en": "Karakol"
        },
        "category": "CITY",
        "timestampSec": 1025,
        "summary": "카라카라 산악 베이스캠프에서 유르트 숙박과 말 타기를 체험하고 헬기 운항을 기다린다.",
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Karakol, Kyrgyzstan",
        "confidence": 0.9,
        "order": 4,
        "geocodeQuery": "Karakol, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.4782102,
          "lng": 78.3955986
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "카르크라",
          "ko": "카르카라 계곡",
          "en": "Karkara Valley",
          "local": "Каркыра өрөөнү"
        },
        "category": "NATURE",
        "timestampSec": 1156,
        "summary": "겨울에는 스키, 여름에는 승마와 트래킹을 즐기러 오는 산악 계곡이라고 소개합니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Karkara Valley, Karakol",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "와 카르크라인데요. 키디키스탄하고 카자스탄 국경 지역의 산악 계곡 지역이에요.",
            "timestampSec": 1156
          },
          {
            "quote": "자연을 진짜 마음껏 느끼고 싶을 때 오는 것이 카라카라가 되겠습니다.",
            "timestampSec": 1295
          }
        ],
        "locationNote": "위치 미확인"
      }
    ],
    "foods": [
      {
        "name": "쿠르트",
        "timestampSec": 384,
        "summary": "작고 둥근 모양의 전통 유제품으로, 짜고 시큼한 맛이라고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "크므즈(발효 마유)",
        "timestampSec": 831,
        "summary": "말젖을 발효해 시큼해진 음료로, 직접 마시며 맛이 좋다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "생마유",
        "timestampSec": 1834,
        "summary": "말에서 짠 우유를 바로 마시고 가공 우유와 맛이 많이 다르다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "U9UcdTuwX7o",
      "canonicalUrl": "https://www.youtube.com/watch?v=U9UcdTuwX7o",
      "title": "키르기스 한대밖에 없는 공군 헬기로 만년설 등반 [키르기스스탄 4편]",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2025-09-05T23:00:34Z",
      "lengthSeconds": 1711,
      "thumbnailUrl": "https://i.ytimg.com/vi/U9UcdTuwX7o/maxresdefault.jpg",
      "summary": "카라콜 인근에서 유목민 가족의 환대를 받으며 키르기스 전통 음식과 유제품을 맛보고, 다음 날 군용 헬기를 타고 천산의 만년설과 이닐첵 빙하·칸텡그리를 둘러봅니다."
    },
    "itinerary": [
      {
        "city": "카라콜",
        "cityEn": "Karakol",
        "countryCode": "KG",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "카라콜",
          "ko": "카라콜",
          "en": "Karakol"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "카라콜 인근 산악 지역에서 유목민 가족과 식사를 나누고, 헬기로 천산의 엥길첵 빙하를 다녀왔다.",
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Karakol, Kyrgyzstan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Karakol, Kyrgyzstan",
        "approxLocation": {
          "lat": 42.4782102,
          "lng": 78.3955986
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "Tian Shan",
          "ko": "천산",
          "en": "Tian Shan",
          "local": "Теңир-Тоо"
        },
        "category": "NATURE",
        "timestampSec": 444,
        "summary": "눈 덮인 천산에서 물이 흘러내린다며 산과 유목민 풍경을 보여줍니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Tian Shan, Karakol",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "The water is flowing down from the snowy Tian Shan mountains.",
            "timestampSec": 444
          }
        ],
        "geocodeQuery": "Tian Shan, Karakol",
        "mapName": "Tianshan Nomad",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 42.4894828,
          "lng": 78.3901676
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "Engilchek Glacier base camp",
          "ko": "이닐첵 빙하 베이스캠프",
          "en": "Engilchek Glacier Base Camp",
          "local": null
        },
        "category": "NATURE",
        "timestampSec": 1225,
        "summary": "헬기로 약 40분 이동해 이닐첵 빙하 베이스캠프에 착륙한다고 설명합니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Engilchek Glacier Base Camp, Karakol",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "We’ll be landing at the Engilchek Glacier base camp. after a 40 minute flight.",
            "timestampSec": 1225
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "Pobeda",
          "ko": "포베다봉",
          "en": "Jengish Chokusu",
          "local": "Жеңиш чокусу"
        },
        "category": "NATURE",
        "timestampSec": 1256,
        "summary": "천산에서 가장 높은 봉우리인 포베다봉의 높이가 7,439m라고 소개합니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Jengish Chokusu, Karakol",
        "confidence": 0.92,
        "evidence": [
          {
            "quote": "The tallest peak here is Pobeda, standing at 7,439 meters.",
            "timestampSec": 1256
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 5,
        "names": {
          "asShown": "Khan Tengri",
          "ko": "칸텡그리",
          "en": "Khan Tengri",
          "local": "Хан-Теңири"
        },
        "category": "NATURE",
        "timestampSec": 1256,
        "summary": "천산에서 두 번째로 높은 봉우리라며 높이가 7,010m라고 소개합니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Khan Tengri, Karakol",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "The second highest is Khan Tengri, at 7,010 meters.",
            "timestampSec": 1256
          },
          {
            "quote": "You can see the Khan Tengri peak. It's 7,010 metres in height.",
            "timestampSec": 1357
          }
        ],
        "geocodeQuery": "Khan Tengri 카라콜",
        "mapName": "Khan Teniri",
        "mapNameScore": 0.78,
        "approxLocation": {
          "lat": 42.4694663,
          "lng": 78.3794522
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "Engilchek Glacier",
          "ko": "이닐첵 빙하",
          "en": "Engilchek Glacier",
          "local": null
        },
        "category": "NATURE",
        "timestampSec": 1289,
        "summary": "칸텡그리와 포베다를 볼 수 있는 인기 있는 이닐첵 빙하가 목적지라고 말합니다.",
        "area": null,
        "city": "카라콜",
        "countryCode": "KG",
        "mapQuery": "Engilchek Glacier, Karakol",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "Our destination is the popular Engilchek Glacier where you can see both peaks.",
            "timestampSec": 1289
          }
        ],
        "locationNote": "위치 미확인"
      }
    ],
    "foods": [
      {
        "name": "쿠미스(발효 마유)",
        "timestampSec": 541,
        "summary": "현장에서 갓 짠 말젖으로 만든 새콤한 발효 음료를 맛봅니다.",
        "eatenAt": null
      },
      {
        "name": "양고기",
        "timestampSec": 572,
        "summary": "현지에서 잡은 양고기를 맛있다며 먹고 좋은 부위도 건네받습니다.",
        "eatenAt": null
      },
      {
        "name": "베쉬바르막",
        "timestampSec": 749,
        "summary": "삶은 고기와 면을 함께 먹는 키르기스 전통 음식으로, 육수가 밴 면이 짭짤하고 맛있다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "양 머리",
        "timestampSec": 809,
        "summary": "양 머리를 대접받고 가장 좋은 부위라며 먹어봅니다.",
        "eatenAt": null
      },
      {
        "name": "양가죽",
        "timestampSec": 809,
        "summary": "양가죽을 맛보고 쫄깃하면서도 부드럽다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "양 눈",
        "timestampSec": 841,
        "summary": "귀한 부위라며 건네받은 양 눈을 함께 맛보고 쫄깃하다고 합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "SUCCEEDED",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "svu14oFPAU0",
      "canonicalUrl": "https://www.youtube.com/watch?v=svu14oFPAU0",
      "title": "[은퇴 후 타지키스탄] (1) 순수한 사람들의 고향 은둔의 나라 타지키스탄",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2023-08-12T00:00:26Z",
      "lengthSeconds": 1678,
      "thumbnailUrl": "https://i.ytimg.com/vi/svu14oFPAU0/maxresdefault.jpg",
      "summary": "두샨베에 도착해 시내의 건축물과 식물원을 둘러보고, 이스마일 사마니 동상과 재래시장을 찾아 현지인들과 교류합니다. 식당에서 식사하고 시장에서 말린 과일을 맛보며 도시의 일상과 물가를 소개합니다."
    },
    "itinerary": [
      {
        "city": "두샨베",
        "cityEn": "Dushanbe",
        "countryCode": "TJ",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "두샨베",
          "ko": "두샨베",
          "en": "Dushanbe"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "숙소에 머물며 도심 명소와 식물원, 재래시장을 둘러보고 현지 음식을 맛봤다.",
        "city": "두샨베",
        "countryCode": "TJ",
        "mapQuery": "Dushanbe, Tajikistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Dushanbe, Tajikistan",
        "approxLocation": {
          "lat": 38.5597722,
          "lng": 68.7870384
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "독립 타워",
          "ko": "두샨베 독립기념탑",
          "en": "Dushanbe Independence Monument",
          "local": null
        },
        "category": "ATTRACTION",
        "timestampSec": 161,
        "summary": "거리 풍경을 보여 주며 독립 타워가 보인다고 소개합니다.",
        "area": null,
        "city": "두샨베",
        "countryCode": "TJ",
        "mapQuery": "Dushanbe Independence Monument, Dushanbe",
        "confidence": 0.68,
        "evidence": [
          {
            "quote": "독립 타워도 보이네요",
            "timestampSec": 161
          }
        ],
        "geocodeQuery": "Dushanbe Independence Monument, Dushanbe",
        "mapName": "Independence Monument",
        "mapNameScore": 0.9,
        "approxLocation": {
          "lat": 38.5739378,
          "lng": 68.7800564
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "보테리가든",
          "ko": "두샨베 식물원",
          "en": "Botanical Garden of the Academy of Sciences of Tajikistan",
          "local": null
        },
        "category": "PARK",
        "timestampSec": 498,
        "summary": "식물원을 거닐며 두샨베가 도시 전체가 식물원처럼 느껴진다고 말합니다.",
        "area": null,
        "city": "두샨베",
        "countryCode": "TJ",
        "mapQuery": "Botanical Garden of the Academy of Sciences of Tajikistan, Dushanbe",
        "confidence": 0.88,
        "evidence": [
          {
            "quote": "보테리가든이라고 해서 식물원을 가고 있는데요",
            "timestampSec": 498
          },
          {
            "quote": "식물원에 와봤는데요",
            "timestampSec": 498
          }
        ],
        "geocodeQuery": "Botanical Garden of the Academy of Sciences of Tajikistan, Dushanbe",
        "mapName": "Botanical Garden",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 38.6030278,
          "lng": 68.7803315
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "이스마엘 사마리의 동상",
          "ko": "이스마일 사마니 기념비",
          "en": "Ismail Somoni Monument",
          "local": null
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 727,
        "summary": "이스마일 사마니를 타지키스탄 민족의 영웅으로 여긴다고 설명합니다.",
        "area": null,
        "city": "두샨베",
        "countryCode": "TJ",
        "mapQuery": "Ismail Somoni Monument, Dushanbe",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "제가 서 있는 곳은 이스마엘 사마리의 동상인데요",
            "timestampSec": 727
          }
        ],
        "geocodeQuery": "Ismail Somoni Monument, Dushanbe",
        "mapName": "Pamyatnik Ismailu Somoni",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 38.5739595,
          "lng": 68.785513
        }
      }
    ],
    "foods": [
      {
        "name": "샐러드",
        "timestampSec": 221,
        "summary": "당근 주스와 함께 식당에서 먹지만 샐러드의 재료는 구체적으로 설명하지 않습니다.",
        "eatenAt": null
      },
      {
        "name": "당근 주스",
        "timestampSec": 221,
        "summary": "당근 향이 확 난다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "갈비",
        "timestampSec": 221,
        "summary": "간이 적당하고 고기가 부드럽다며 배부르게 먹었다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "감말랭이",
        "timestampSec": 1031,
        "summary": "시장 상인이 맛보라고 권해 먹으며 맛있다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "wj7rudH_PGs",
      "canonicalUrl": "https://www.youtube.com/watch?v=wj7rudH_PGs",
      "title": "허락 없이 아무 데나 갈 수 없습니다. [투르크메니스탄 1편 아쉬가바트]",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2026-10-23T23:00:29Z",
      "lengthSeconds": 3369,
      "thumbnailUrl": "https://i.ytimg.com/vi/wj7rudH_PGs/maxresdefault.jpg",
      "summary": "아쉬가바트에서 가라쿰 호텔과 시장, 독립·중립 기념탑, 알렘 센터와 여러 공원·백화점을 둘러봅니다. 현지 음식과 낙타유 음료를 맛보고, 흰 도시의 야경을 감상합니다."
    },
    "itinerary": [
      {
        "city": "아시가바트",
        "cityEn": "Ashgabat",
        "countryCode": "TM",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "아시가바트",
          "ko": "아시가바트",
          "en": "Ashgabat"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "가이드와 함께 호텔에 머물며 바자르와 공원, 기념탑과 백화점을 둘러보고 현지 음식을 맛봤다.",
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Ashgabat, Turkmenistan",
        "confidence": 0.9,
        "order": 1,
        "locationNote": "위치 미확인"
      },
      {
        "order": 2,
        "names": {
          "asShown": "가라콤 호텔",
          "ko": "가라쿰 호텔",
          "en": "Garagum Hotel",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 187,
        "summary": "소련 시대에 지어진 오래된 삼성급 호텔이라며 새벽 전망을 보여줍니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Garagum Hotel, Ashgabat",
        "confidence": 0.88,
        "evidence": [
          {
            "quote": "호텔입니다. 가라콤 호텔.",
            "timestampSec": 187
          },
          {
            "quote": "호텔은 소련 시대에 지어지는 삼성급 호텔인데요. 오래되다 보니까 좀 낡았어요.",
            "timestampSec": 248
          }
        ],
        "geocodeQuery": "Garagum Hotel, Ashgabat",
        "mapName": "Garagum Hotel",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.9648127,
          "lng": 58.3841573
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "굴리스탄 바자르",
          "ko": "굴리스탄 바자르",
          "en": "Gulistan Bazaar",
          "local": "Gülistan bazary"
        },
        "category": "MARKET",
        "timestampSec": 603,
        "summary": "러시안 바자르라며 전통 모자와 과일, 꿀, 캐비어 등 시장 물건을 살펴봅니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Gulistan Bazaar, Ashgabat",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "아, 이게 저 굴리스탄 바자르라고 해서 러시안 바자르라고 하는 데구나.",
            "timestampSec": 603
          },
          {
            "quote": "와이 모자도 있다.",
            "timestampSec": 634
          },
          {
            "quote": "오 여기 케비아가 있구나.",
            "timestampSec": 1000
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "독립 기념탑",
          "ko": "독립 기념탑",
          "en": "Independence Monument",
          "local": "Garaşsyzlyk binasy"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1743,
        "summary": "투르크메니스탄의 소련 독립을 기념해 세운 118m 높이의 탑이라고 설명합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Independence Monument, Ashgabat",
        "confidence": 0.97,
        "evidence": [
          {
            "quote": "독립 기념탑인데요. 야, 정말 높이가 무시하죠. 이게 높이가 118m라고 합니다.",
            "timestampSec": 1743
          }
        ],
        "geocodeQuery": "Independence Monument, Ashgabat",
        "mapName": "Independence Monument",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.8811375,
          "lng": 58.3822969
        }
      },
      {
        "order": 5,
        "names": {
          "asShown": "종립 기념탑",
          "ko": "중립 기념탑",
          "en": "Monument of Neutrality",
          "local": "Bitaraplyk binasy"
        },
        "category": "HISTORIC_SITE",
        "timestampSec": 1898,
        "summary": "영세 중립국 지위를 기념해 세운 95m 높이의 탑이라고 소개합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Monument of Neutrality, Ashgabat",
        "confidence": 0.91,
        "evidence": [
          {
            "quote": "종립 기념탑이라고 하는데요. 이것도 세계 최도인 거 같아요.",
            "timestampSec": 1898
          },
          {
            "quote": "1995년에 UN에서 영세 종리급지를 인정받게 되는데요. 그것을 기념하기 위해서 만들었다고 합니다.",
            "timestampSec": 1929
          }
        ],
        "geocodeQuery": "Monument of Neutrality, Ashgabat",
        "mapName": "Monument of Neutrality",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.8822999,
          "lng": 58.3333246
        }
      },
      {
        "order": 6,
        "names": {
          "asShown": "알램 센터",
          "ko": "알렘 엔터테인먼트 센터",
          "en": "Alem Entertainment Center",
          "local": "Älem medeni dynç alyş merkezi"
        },
        "category": "ATTRACTION",
        "timestampSec": 1959,
        "summary": "세계 최대 규모라고 소개한 실내 관람차를 타고 도시 풍경을 둘러봅니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Alem Entertainment Center, Ashgabat",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "알램 센터라고 하더라고요.",
            "timestampSec": 1959
          },
          {
            "quote": "여기 뭐가 있냐면 관람차가 있대요.",
            "timestampSec": 1989
          },
          {
            "quote": "단 두 사람만을 위해서이 세계에서 가장 큰 관람차가 지금 돌아가고 있어요.",
            "timestampSec": 2050
          }
        ],
        "geocodeQuery": "Alem Entertainment Center, Ashgabat",
        "mapName": "Alem Center",
        "mapNameScore": 0.8,
        "approxLocation": {
          "lat": 37.8986639,
          "lng": 58.2992114
        }
      },
      {
        "order": 7,
        "names": {
          "asShown": "아르카치 백화점",
          "ko": "아르카닥 백화점",
          "en": "Arkadag Department Store",
          "local": "Arkadag söwda merkezi"
        },
        "category": "SHOPPING",
        "timestampSec": 2111,
        "summary": "최근에 지어진 현대적인 백화점을 둘러보고 안에서 전통 음식 만드는 모습을 봅니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Arkadag Department Store, Ashgabat",
        "confidence": 0.72,
        "evidence": [
          {
            "quote": "아르카치 백화점이라고 하는데요.",
            "timestampSec": 2111
          },
          {
            "quote": "가장 최근에 지어진 백화점이라고 하네요.",
            "timestampSec": 2142
          },
          {
            "quote": "백화점에 있는 전통 음식을 하는 곳이라고 하는데요.",
            "timestampSec": 2172
          }
        ],
        "geocodeQuery": "Arkadag Department Store, Ashgabat",
        "mapName": "Diýar Söwda Merkezi",
        "mapNameScore": 0.71,
        "approxLocation": {
          "lat": 37.9419814,
          "lng": 58.3469747
        }
      },
      {
        "order": 8,
        "names": {
          "asShown": "타시켄트 공원",
          "ko": "타슈켄트 공원",
          "en": "Tashkent Park",
          "local": "Daşkent seýilgähi"
        },
        "category": "PARK",
        "timestampSec": 2707,
        "summary": "우즈베키스탄과의 우정을 담은 공원이라며 타슈켄트 방송탑 모형과 공원 풍경을 소개합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Tashkent Park, Ashgabat",
        "confidence": 0.94,
        "evidence": [
          {
            "quote": "여기가 타시켄트 공원이라고 합니다.",
            "timestampSec": 2707
          },
          {
            "quote": "여기 공원 이름을 오지베키스탄의 수도 타슈켄트 그 이름을 따서 타시켄트 공원이라고 합니다.",
            "timestampSec": 2737
          }
        ],
        "geocodeQuery": "Tashkent Park, Ashgabat",
        "mapName": "Tashkent park (2nd park)",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.957136,
          "lng": 58.3609757
        }
      },
      {
        "order": 9,
        "names": {
          "asShown": "아시카바트 공원",
          "ko": "아시가바트 공원",
          "en": "Ashgabat Park",
          "local": "Aşgabat seýilgähi"
        },
        "category": "PARK",
        "timestampSec": 2828,
        "summary": "백색 도시와 밀을 상징하는 탑, 공원에 남아 있는 레닌 동상을 살펴봅니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Ashgabat Park, Ashgabat",
        "confidence": 0.82,
        "evidence": [
          {
            "quote": "아시가 바트라고 써 있네요. 네. 아시카바트라고 써 있습니다. 아시카바트 공원이에요.",
            "timestampSec": 2828
          },
          {
            "quote": "아 백색 도시공원.",
            "timestampSec": 2858
          }
        ],
        "geocodeQuery": "Ashgabat Park, Ashgabat",
        "mapName": "\"White City Ashgabat\" Park",
        "mapNameScore": 0.71,
        "approxLocation": {
          "lat": 37.9419316,
          "lng": 58.386697
        }
      },
      {
        "order": 10,
        "names": {
          "asShown": "올림픽 호텔",
          "ko": "올림픽 호텔",
          "en": "Olympic Hotel",
          "local": null
        },
        "category": "ACCOMMODATION",
        "timestampSec": 3077,
        "summary": "주상복합 건물에 있는 한국 음식점을 찾아가는 길에 올림픽 호텔을 가리킵니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Olympic Hotel, Ashgabat",
        "confidence": 0.78,
        "evidence": [
          {
            "quote": "호텔. 올림픽. 아, 올림픽 호텔이에요.",
            "timestampSec": 3077
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 11,
        "names": {
          "asShown": "아시카밭 백화점",
          "ko": "아시가바트 백화점",
          "en": "Ashgabat Department Store",
          "local": "Aşgabat söwda merkezi"
        },
        "category": "SHOPPING",
        "timestampSec": 3202,
        "summary": "투르크메니스탄에서 가장 큰 백화점이라고 소개합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Ashgabat Department Store, Ashgabat",
        "confidence": 0.83,
        "evidence": [
          {
            "quote": "트루크메니스탄에서 가장 큰 백화점이라고 하는데요. 아시카밭 백화점이라고 하는데요.",
            "timestampSec": 3202
          }
        ],
        "geocodeQuery": "Aşgabat söwda merkezi, Turkmenistan",
        "mapName": "Aşgabat söwda merkezi",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.9424015,
          "lng": 58.3790885
        }
      },
      {
        "order": 12,
        "names": {
          "asShown": "옐드 호텔",
          "ko": "이을드즈 호텔",
          "en": "Yyldyz Hotel",
          "local": "Ýyldyz myhmanhanasy"
        },
        "category": "ACCOMMODATION",
        "timestampSec": 3270,
        "summary": "별 모양으로 지은 오성급 호텔이라며 이곳에서 바라보는 아시가바트 야경을 감상합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Yyldyz Hotel, Ashgabat",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "여기가 별 호텔이라합니다. 옐드 호텔이라고 하는데요.",
            "timestampSec": 3270
          },
          {
            "quote": "이 호텔이 트루크메니스탄에서 가장 좋은 호텔이랍니다. 오성급 호텔.",
            "timestampSec": 3300
          },
          {
            "quote": "아슈카바트의 약용인데요. 야, 정말 장관이다. 아름답네.",
            "timestampSec": 3300
          }
        ],
        "geocodeQuery": "Yyldyz Hotel, Ashgabat",
        "mapName": "Yyldyz Hotel",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.9295697,
          "lng": 58.3333886
        }
      }
    ],
    "foods": [
      {
        "name": "옥수수",
        "timestampSec": 849,
        "summary": "한 이삭을 맛보고 한국 옥수수와는 맛이 다르며 찰지다고 말합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "꿀",
        "timestampSec": 939,
        "summary": "낙타가시나무에서 나온 꿀을 맛보고 매우 달다고 합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "캐비어",
        "timestampSec": 1030,
        "summary": "카스피해에서 나는 캐비어를 맛보고 매우 맛있다고 말합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "난",
        "timestampSec": 1060,
        "summary": "우유로 만든 큰 난을 소개하며 현지에서 밥과 함께 먹는다고 설명합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "쿠르트",
        "timestampSec": 1120,
        "summary": "치즈처럼 생긴 음식을 맛보고 냄새는 없지만 매우 짜다고 말합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "삼사",
        "timestampSec": 1150,
        "summary": "소고기로 만든 빵처럼 생긴 삼사를 시장에서 소개합니다.",
        "eatenAt": "굴리스탄 바자르"
      },
      {
        "name": "플로브",
        "timestampSec": 2424,
        "summary": "현지 정통 볶음밥이라며 뜨거울 때 먹고 고기와 밥의 맛을 즐깁니다.",
        "eatenAt": "아르카닥 백화점"
      },
      {
        "name": "도그라마",
        "timestampSec": 2364,
        "summary": "양고기와 빵을 국물에 넣어 먹는 음식이라며 빵국 같다고 설명합니다.",
        "eatenAt": "아르카닥 백화점"
      },
      {
        "name": "삼사",
        "timestampSec": 2454,
        "summary": "갓 구운 삼사를 먹고 육즙이 풍부하며 고기만두와 비슷하다고 말합니다.",
        "eatenAt": "아르카닥 백화점"
      },
      {
        "name": "차르",
        "timestampSec": 3030,
        "summary": "낙타유를 발효한 음료를 맛보고 요거트 같은 맛이 난다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "라면",
        "timestampSec": 3140,
        "summary": "한국 음식점에서 라면을 끓여 함께 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "양갈비",
        "timestampSec": 3239,
        "summary": "양다리와 갈비를 소개하며 양고기를 먹습니다.",
        "eatenAt": "아시가바트 백화점"
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "2SStfE9mVcM",
      "canonicalUrl": "https://www.youtube.com/watch?v=2SStfE9mVcM",
      "title": "여행하기 가장 어려운 나라! 미녀 통역사 사막여행 【투르크메니스탄 2편】",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2026-10-30T23:00:30Z",
      "lengthSeconds": 2545,
      "thumbnailUrl": "https://i.ytimg.com/vi/2SStfE9mVcM/maxresdefault.jpg",
      "summary": "아시가바트를 떠나 카라쿰 사막을 달려 다르바자 가스 분화구를 보고 유르트에서 하룻밤을 보냅니다. 다음 날 사막 마을을 방문해 주민들의 생활과 음식을 소개합니다."
    },
    "itinerary": [
      {
        "city": "아시가바트",
        "cityEn": "Ashgabat",
        "countryCode": "TM",
        "fromSec": 0
      },
      {
        "city": "다쇼구즈",
        "cityEn": "Dashoguz",
        "countryCode": "TM",
        "fromSec": 943
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "아시가바트",
          "ko": "아시가바트",
          "en": "Ashgabat"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "백화점에서 사막에서 먹을 식량을 사고 가이드와 함께 카라쿰 사막으로 출발한다.",
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Ashgabat, Turkmenistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Ashgabat, Turkmenistan",
        "approxLocation": {
          "lat": 37.9600766,
          "lng": 58.3260629
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "가라곰 사막",
          "ko": "카라쿰 사막",
          "en": "Karakum Desert",
          "local": "Garagum çöli"
        },
        "category": "NATURE",
        "timestampSec": 416,
        "summary": "아시가바트에서 30분쯤 달려 사막에 들어섰다며 카라쿰 사막의 규모를 설명합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Karakum Desert, Ashgabat",
        "confidence": 0.96,
        "evidence": [
          {
            "quote": "아시가 바트 이제 여행 마치고 우리가 어디 가는 거면 사막으로 가잖아요. 네. 우리 가라곰 사막",
            "timestampSec": 0
          },
          {
            "quote": "아쉬가 바트를 떠난지 한 30분 정도 지나니깐요. 바로 사막이 시작됐어요.",
            "timestampSec": 416
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "names": {
          "asShown": "다쇼구즈",
          "ko": "다쇼구즈",
          "en": "Dashoguz"
        },
        "category": "CITY",
        "timestampSec": 943,
        "summary": "다르바자 가스 분화구를 보고 유르트에서 하룻밤을 보낸 뒤 사막 마을을 방문한다.",
        "city": "다쇼구즈",
        "countryCode": "TM",
        "mapQuery": "Dashoguz, Turkmenistan",
        "confidence": 0.9,
        "order": 3,
        "geocodeQuery": "Dashoguz, Turkmenistan",
        "approxLocation": {
          "lat": 41.8368737,
          "lng": 59.9651904
        }
      },
      {
        "order": 4,
        "names": {
          "asShown": "가스 문화구",
          "ko": "다르바자 가스 분화구",
          "en": "Darvaza Gas Crater",
          "local": "Derweze gaz krateri"
        },
        "category": "NATURE",
        "timestampSec": 943,
        "summary": "사막 한가운데서 불타는 분화구를 보고 규모와 오랫동안 꺼지지 않은 불에 놀랍니다.",
        "area": "다르바자",
        "city": "다쇼구즈",
        "countryCode": "TM",
        "mapQuery": "Darvaza Gas Crater, Dashoguz",
        "confidence": 0.98,
        "evidence": [
          {
            "quote": "사마가 한 가운데요. 가스 문화구가 있다고 해서이 먼기를 달려와서 6시간 비포 정도로 과연 볼 만한 가치가 있을까? 와, 가스가 헐벌 불타오르고 있어.",
            "timestampSec": 943
          },
          {
            "quote": "여기 크기가요. 지름이 한 70m 정도 되고요. 깊이는 한 30m, 40m 그 정도 되는데 열기가 후끈 느껴져요.",
            "timestampSec": 974
          }
        ],
        "locationNote": "위치 미확인"
      }
    ],
    "foods": [
      {
        "name": "멜론",
        "timestampSec": 540,
        "summary": "사막 길가에서 산 멜론을 맛보고 무척 달다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "발효 말젖 음료",
        "timestampSec": 732,
        "summary": "사막 한가운데 식당에서 말젖 발효 음료를 주문해 마십니다.",
        "eatenAt": null
      },
      {
        "name": "양고기",
        "timestampSec": 768,
        "summary": "사막 식당에서 양고기를 먹으며 냄새가 강하다고 이야기합니다.",
        "eatenAt": null
      },
      {
        "name": "양갈비구이",
        "timestampSec": 1256,
        "summary": "유르트 주변에서 구운 양갈비를 맛있게 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "피슈메",
        "timestampSec": 1981,
        "summary": "마을에서 만든 기름에 튀긴 밀가루 음식을 꿀에 찍어 담백하게 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "레몬차",
        "timestampSec": 2012,
        "summary": "직접 딴 레몬을 넣은 향이 진한 차를 마십니다.",
        "eatenAt": null
      },
      {
        "name": "낙타 치즈",
        "timestampSec": 2200,
        "summary": "낙타 치즈를 음식에 넣거나 따로 먹는 방법을 소개합니다.",
        "eatenAt": null
      },
      {
        "name": "염소고기 만두",
        "timestampSec": 2231,
        "summary": "염소고기를 넣은 만두를 손으로 먹습니다.",
        "eatenAt": null
      },
      {
        "name": "우나시",
        "timestampSec": 2292,
        "summary": "콩 등이 든 국수를 먹고 한국 칼국수와 맛이 비슷하다고 말합니다.",
        "eatenAt": null
      }
    ]
  },
  {
    "schemaVersion": "1",
    "status": "PARTIAL",
    "failureReason": null,
    "contentLanguage": "ko",
    "video": {
      "platform": "YOUTUBE",
      "platformVideoId": "VqyhmguzqUk",
      "canonicalUrl": "https://www.youtube.com/watch?v=VqyhmguzqUk",
      "title": "자유여행이 불가한 나라! 모든 걸 허가 받아야 한다. 그런데 떠나려니 아쉽다. 【투르크메니스탄 3편】",
      "authorName": "수길따라(sugilway)",
      "publishedAt": "2026-11-06T23:00:21Z",
      "lengthSeconds": 3233,
      "thumbnailUrl": "https://i.ytimg.com/vi/VqyhmguzqUk/maxresdefault.jpg",
      "summary": "아시가바트의 투르크멘바시 루히 모스크를 둘러본 뒤 말농장과 포도밭, 노후르 마을을 방문하고 시장과 국립 서커스 극장도 찾습니다. 정해진 일정과 촬영 허가의 제약 속에서도 현지 주민들과 음식을 나누며 투르크메니스탄 여행을 마무리합니다."
    },
    "itinerary": [
      {
        "city": "아시가바트",
        "cityEn": "Ashgabat",
        "countryCode": "TM",
        "fromSec": 0
      }
    ],
    "candidates": [
      {
        "names": {
          "asShown": "아시가바트",
          "ko": "아시가바트",
          "en": "Ashgabat"
        },
        "category": "CITY",
        "timestampSec": 0,
        "summary": "루히 모스크와 말농장, 노후르 마을을 둘러보고 시장과 서커스를 방문했다.",
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Ashgabat, Turkmenistan",
        "confidence": 0.9,
        "order": 1,
        "geocodeQuery": "Ashgabat, Turkmenistan",
        "approxLocation": {
          "lat": 37.9600766,
          "lng": 58.3260629
        }
      },
      {
        "order": 2,
        "names": {
          "asShown": "트루크 멤버시 루히 모스크",
          "ko": "투르크멘바시 루히 모스크",
          "en": "Turkmenbashi Ruhy Mosque",
          "local": "Türkmenbaşy Ruhy metjidi"
        },
        "category": "RELIGIOUS",
        "timestampSec": 97,
        "summary": "대리석으로 꾸며진 내부와 대통령 가족의 묘를 소개하며 규모와 화려함에 감탄합니다.",
        "area": "기프작",
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Turkmenbashi Ruhy Mosque, Ashgabat",
        "confidence": 0.93,
        "evidence": [
          {
            "quote": "트루크 멤버시 루히 모스크라고 하는데요. 투루쿠메니스탄에서 가장 큰 모스크가 되겠어요.",
            "timestampSec": 97
          },
          {
            "quote": "모든 것이 그 하얀 그 대리석으로 돼 있고요. 다섯 개의 무덤이 있었는데요.",
            "timestampSec": 127
          }
        ],
        "geocodeQuery": "Turkmenbashi Ruhy Mosque, Ashgabat",
        "mapName": "Spiritual Mosque of Turkmenbashy",
        "mapNameScore": 0.7,
        "approxLocation": {
          "lat": 38.0174446,
          "lng": 58.2526703
        }
      },
      {
        "order": 3,
        "names": {
          "asShown": "노후르라는 마을",
          "ko": "노후르 마을",
          "en": "Nokhur Village",
          "local": null
        },
        "category": "ATTRACTION",
        "timestampSec": 1363,
        "summary": "돌담길과 흙집을 둘러보고 주민들의 빵 굽기와 전통 직물 짜는 모습을 소개합니다.",
        "area": "노후르",
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Nokhur Village, Ashgabat",
        "confidence": 0.89,
        "evidence": [
          {
            "quote": "아, 노후르라는 마을에 들어섰어요. 근데 좀 색다르죠? 아, 돌담길. 그리고 흑집들이 보여지고요.",
            "timestampSec": 1363
          },
          {
            "quote": "노르 마을 주민들은 있잖아요. 지금도 이렇게 옷을 직접 짜서 입기도 하고",
            "timestampSec": 1547
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 4,
        "names": {
          "asShown": "돌구치카 시장",
          "ko": "톨쿠치카 시장",
          "en": "Tolkuchka Bazaar",
          "local": "Tolkuchka bazary"
        },
        "category": "MARKET",
        "timestampSec": 1953,
        "summary": "투르크메니스탄에서 가장 큰 시장이라며 직물과 식품을 둘러보고 현지 음식을 맛봅니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Tolkuchka Bazaar, Ashgabat",
        "confidence": 0.82,
        "evidence": [
          {
            "quote": "돌구치카 시장에 왔는데요. 토르크메니스탄에서 가장 큰 시장이라고 해요.",
            "timestampSec": 1953
          },
          {
            "quote": "여기는 전포스가 무려 2,000개가 있고요.",
            "timestampSec": 1953
          }
        ],
        "locationNote": "위치 미확인"
      },
      {
        "order": 5,
        "names": {
          "asShown": "국립 서커스 극장",
          "ko": "투르크메니스탄 국립 서커스",
          "en": "Turkmen State Circus",
          "local": "Türkmen döwlet sirki"
        },
        "category": "ATTRACTION",
        "timestampSec": 2794,
        "summary": "공연을 관람하며 말과 곡예가 등장하는 서커스 무대에 감탄합니다.",
        "area": null,
        "city": "아시가바트",
        "countryCode": "TM",
        "mapQuery": "Turkmen State Circus, Ashgabat",
        "confidence": 0.9,
        "evidence": [
          {
            "quote": "국립 서커스 극장인데요. 여기서 오늘 서커스 구경을 하기로 했어요.",
            "timestampSec": 2794
          },
          {
            "quote": "공연 마치고 저녁을 먹으러 가고 있는데",
            "timestampSec": 2931
          }
        ],
        "geocodeQuery": "Turkmen State Circus, Ashgabat",
        "mapName": "Turkmen State Circus",
        "mapNameScore": 1,
        "approxLocation": {
          "lat": 37.9541446,
          "lng": 58.3661231
        }
      }
    ],
    "foods": [
      {
        "name": "산사과",
        "timestampSec": 310,
        "summary": "산사과를 맛보고 아주 시고 목을 톡 쏘는 맛이라고 합니다.",
        "eatenAt": null
      },
      {
        "name": "석류 주스",
        "timestampSec": 340,
        "summary": "갓 짠 주스를 마시며 새콤하고 약간 달콤하다고 말합니다.",
        "eatenAt": null
      },
      {
        "name": "사과",
        "timestampSec": 775,
        "summary": "현지 사과를 맛보지만 오래돼 퍽퍽한 맛이라며 아쉬워합니다.",
        "eatenAt": null
      },
      {
        "name": "포도",
        "timestampSec": 1027,
        "summary": "농장에서 받은 포도를 맛보고 탐스럽고 매우 달다고 합니다.",
        "eatenAt": null
      },
      {
        "name": "수박",
        "timestampSec": 1210,
        "summary": "시장에서 수박을 맛보며 꿀처럼 달다고 감탄합니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "멜론",
        "timestampSec": 1271,
        "summary": "현지 멜론을 맛보고 앞서 먹은 것보다 훨씬 달다고 합니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "현지 빵",
        "timestampSec": 1457,
        "summary": "마을에서 구운 빵을 먹으며 잘 익고 맛있다고 합니다.",
        "eatenAt": "노후르 마을"
      },
      {
        "name": "꿀",
        "timestampSec": 1704,
        "summary": "산에서 채취했다는 꿀을 맛보고 향이 진하다며 구입합니다.",
        "eatenAt": "노후르 마을"
      },
      {
        "name": "옥수수",
        "timestampSec": 2048,
        "summary": "따뜻한 옥수수를 소금과 함께 맛보며 한국 옥수수와 맛이 다르다고 합니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "찰",
        "timestampSec": 2233,
        "summary": "낙타유로 만든 시큼하고 털털한 발효 음료를 맛봅니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "구탑",
        "timestampSec": 2294,
        "summary": "시금치로 만들고 속에 팥이 든 듯한 따끈한 음식을 맛봅니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "쿠키",
        "timestampSec": 2355,
        "summary": "달콤한 쿠키를 맛보고 깨가 들어간 것으로 추측합니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "할바",
        "timestampSec": 2449,
        "summary": "깨가 들어간 할바를 맛보며 고소하고 맛있다고 합니다.",
        "eatenAt": "톨쿠치카 시장"
      },
      {
        "name": "우유 빵",
        "timestampSec": 2481,
        "summary": "우유로 만들었다는 빵을 소개하며 가격과 향을 언급합니다.",
        "eatenAt": "톨쿠치카 시장"
      }
    ]
  }
];
