from html import escape
from pathlib import Path

OUT = Path(__file__).with_name('manager-v2-client-wireframe.svg')
W, H = 1840, 2190
INK, MUTED, BLUE, PALE, LINE = '#202428', '#566373', '#0062c2', '#eef7ff', '#d9dfe5'
s = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title desc">',
     '<title id="title">수길따라 여행 매니저 2안 UX/UI 와이어프레임</title>',
     '<desc id="desc">여행 홈, 출국 전 준비, 통신과 예약, 공항 도착, 하루 예시 코스, 숙소와 맛집, 도시 간 이동, 귀국 준비의 여덟 모바일 화면</desc>',
     '<style>text{font-family:"Wanted Sans","Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif} .t{fill:#202428}.m{fill:#566373}.b{fill:#0062c2}</style>']

def rect(x,y,w,h,fill='#fff',stroke='none',r=0,sw=1):
    s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')

def txt(x,y,value,size=19,weight=400,color=INK,anchor='start'):
    s.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}">{escape(value)}</text>')

def line(x1,y1,x2,y2,color=LINE,sw=1):
    s.append(f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{color}" stroke-width="{sw}"/>')

def arrow(x,y,color=BLUE):
    s.append(f'<path d="M{x-4} {y-6} L{x+3} {y} L{x-4} {y+6}" fill="none" stroke="{color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>')

def phone(x,y,step,label,title,subtitle=None):
    rect(x,y,400,860,'#fff','#c7d1db',27,2)
    rect(x+150,y+11,100,7,'#dce4eb',r=4)
    line(x,y+63,x+400,y+63,'#e8edf1')
    txt(x+22,y+44,'‹',29,500,INK)
    txt(x+58,y+43,'수길따라 · 내 여행',19,600)
    txt(x+22,y+105,step,19,600,BLUE)
    txt(x+22,y+149,title,28,700)
    if subtitle: txt(x+22,y+180,subtitle,19,400,MUTED)
    return x+22,y+200

def card(x,y,w,h,fill='#fff',stroke=LINE):
    rect(x,y,w,h,fill,stroke,14)

def button(x,y,w,label,kind='primary',h=55):
    if kind=='primary': rect(x,y,w,h,BLUE,r=10)
    elif kind=='soft': rect(x,y,w,h,PALE,'#b6d5f1',10)
    else: rect(x,y,w,h,'#fff',LINE,10)
    txt(x+w/2,y+h/2+7,label,19,600,'#fff' if kind=='primary' else BLUE if kind=='soft' else INK,'middle')

def row(x,y,w,title,note=None,tag=None,h=72):
    card(x,y,w,h)
    txt(x+17,y+29,title,19,600)
    if note: txt(x+17,y+56,note,19,400,MUTED)
    if tag: txt(x+w-34,y+30,tag,19,600,BLUE,'end')
    arrow(x+w-18,y+h/2)

def footer(x,y,active):
    line(x,y+790,x+400,y+790,'#e8edf1')
    labels=['내 여행','가이드','항공편','마이']
    for i,lab in enumerate(labels):
        cx=x+50+i*100
        rect(cx-12,y+805,24,22,BLUE if lab==active else '#aeb9c3',r=6)
        txt(cx,y+850,lab,19,600 if lab==active else 400,BLUE if lab==active else MUTED,'middle')

def caption(x,y,n,heading,detail):
    rect(x,y,38,38,BLUE,r=19)
    txt(x+19,y+27,str(n),20,700,'#fff','middle')
    txt(x+50,y+29,heading,23,700)
    txt(x,y+64,detail,19,400,MUTED)

rect(0,0,W,H,'#f4f7fa')
txt(55,75,'수길따라  |  여행 매니저 2안',39,700)
txt(55,115,'클라이언트 요구사항을 반영한 모바일 UX/UI 와이어프레임 · 일본 여행 예시',22,400,MUTED)
rect(55,143,1730,50,'#e7f2fc',r=11)
txt(77,176,'핵심 흐름',20,700,BLUE)
txt(190,176,'출국 준비 → 공항 도착 → 현지에서 오늘 할 일 → 도시 간 이동 → 귀국 준비',20,500,INK)

xs=[55,500,945,1390]
top=280
heads=[('여행 홈','다음에 할 일을 먼저 보여줌'),('출국 전 준비','서류와 준비물을 순서대로'),('통신·예약','외부 이동 전에 목적을 안내'),('공항 도착','도착 직후 필요한 일만')]
for i,(h,d) in enumerate(heads): caption(xs[i],218,i+1,h,d)

x,y=xs[0],top
cx,cy=phone(x,y,'일본 · 12.10(목)~12.16(수)','home','내 일본 여행','지금 필요한 일부터 확인하세요')
card(cx,cy,356,111,PALE,'#b6d5f1');txt(cx+17,cy+35,'다음 할 일',19,700,BLUE);txt(cx+17,cy+71,'여권 유효기간 확인하기',23,700);arrow(cx+332,cy+57)
txt(cx,cy+151,'여행 단계',21,700)
for j,(a,b) in enumerate([('출국 전','준비 2/6'),('공항 도착','현장 안내'),('현지 여행','코스·장소'),('귀국','출발 안내')]):
    row(cx,cy+169+j*78,356,a,b,h=69)
button(cx,cy+505,356,'이어서 준비하기')
footer(x,y,'내 여행')

x,y=xs[1],top
cx,cy=phone(x,y,'출국 전 준비 · 1 / 6','prep','무엇을 준비할까요?','하나씩 확인하면 됩니다')
for j,(a,b) in enumerate([('여권·항공권','영문 이름과 유효기간 확인'),('비자·입국신고','비자 확인 · Visit Japan Web'),('휴대폰 인터넷','이심·유심·로밍 비교'),('현지 교통','택시 호출 앱 미리 설치'),('필수 준비물','변환 플러그·지사제 등'),('사전 예약','관광명소·교통편 확인')]):
    row(cx,cy+j*74,356,a,b,h=66)
button(cx,cy+455,356,'여권 확인부터 시작하기')
footer(x,y,'가이드')

x,y=xs[2],top
cx,cy=phone(x,y,'출국 전 준비 · 자세히','tools','인터넷과 예약','현지에서 막히지 않게 준비해요')
card(cx,cy,356,157,PALE,'#b6d5f1');txt(cx+17,cy+34,'휴대폰 인터넷',21,700);txt(cx+17,cy+69,'이심 · 유심 · 로밍',19,500);txt(cx+17,cy+100,'내 휴대폰 지원 여부와 사용법을',19,400,MUTED);txt(cx+17,cy+129,'출발 전에 확인하세요',19,400,MUTED)
row(cx,cy+172,356,'택시 호출 앱','설치·가입·호출 방법',h=72)
card(cx,cy+258,356,149);txt(cx+17,cy+292,'예약이 필요한 장소',21,700);txt(cx+17,cy+324,'공식 예약처와 예약 시점을',19,400,MUTED);txt(cx+17,cy+353,'장소별로 확인하세요',19,400,MUTED);button(cx+15,cy+374,326,'공식 예약 사이트 열기','soft',43)
txt(cx,cy+454,'외부 사이트에서 예약·결제합니다',19,400,MUTED)
footer(x,y,'가이드')

x,y=xs[3],top
cx,cy=phone(x,y,'공항 도착 · 간사이 국제공항','airport','도착하면 이렇게 해요','지금 있는 공항에 맞춰 보여줍니다')
for j,(a,b) in enumerate([('1  현금 준비','공항 환전 창구 찾기'),('2  인터넷 연결','공항 유심 판매점 찾기'),('3  숙소로 이동','택시 · 버스 · 철도 비교')]): row(cx,cy+j*86,356,a,b,h=78)
card(cx,cy+272,356,137,PALE,'#b6d5f1');txt(cx+17,cy+307,'숙소까지 가는 방법',21,700);txt(cx+17,cy+339,'탑승 위치와 결제 방법 확인',19,400,MUTED);button(cx+15,cy+358,326,'공항 출발 위치 지도 열기','soft',43)
row(cx,cy+425,356,'시내에서 환전','환율·수수료 확인 후 이동',h=72)
footer(x,y,'가이드')

bottom=1235
heads=[('하루 여행 코스','그대로 따라간 뒤 필요한 곳만 선택'),('숙소·맛집','위치 확인 후 지도 앱으로 연결'),('도시 간 이동','수단·예매·탑승 위치 비교'),('귀국 준비','현지 출발까지 이어지는 안내')]
for i,(h,d) in enumerate(heads): caption(xs[i],1173,i+5,h,d)

x,y=xs[0],bottom
cx,cy=phone(x,y,'현지 여행 · 오사카','course','오늘의 예시 코스','걷기·환승 부담을 먼저 살펴요')
card(cx,cy,356,100,PALE,'#b6d5f1');txt(cx+16,cy+33,'추천 순서',21,700);txt(cx+16,cy+64,'가까운 방문지를 묶어 이동 부담을',19,400);txt(cx+16,cy+89,'줄였어요',19,400)
row(cx,cy+114,356,'1  오사카성','오전 방문',h=68)
txt(cx+20,cy+213,'↓  이동수단·소요시간 확인',19,500,BLUE)
row(cx,cy+229,356,'2  난바','관람 후 식사',h=68)
txt(cx+20,cy+328,'↓  걷기·환승 부담 확인',19,500,BLUE)
row(cx,cy+344,356,'3  도톤보리','저녁 산책',h=68)
button(cx,cy+433,356,'이 코스로 여행하기')
footer(x,y,'가이드')

x,y=xs[1],bottom
cx,cy=phone(x,y,'현지 여행 · 오사카','places','잘 곳과 먹을 곳','위치를 보고 동선을 골라요')
rect(cx,cy,173,48,PALE,'#b6d5f1',10);txt(cx+86,cy+32,'숙소',19,700,BLUE,'middle')
rect(cx+181,cy,175,48,'#fff',LINE,10);txt(cx+268,cy+32,'맛집',19,500,INK,'middle')
card(cx,cy+65,356,155);txt(cx+16,cy+100,'난바역 주변',21,700);txt(cx+16,cy+132,'식당·도심 이동에 편한 지역',19,400,MUTED);button(cx+15,cy+160,326,'이 지역 숙소 지도에서 보기','soft',45)
card(cx,cy+235,356,155);txt(cx+16,cy+270,'우메다역 주변',21,700);txt(cx+16,cy+302,'도시 간 이동에 편한 지역',19,400,MUTED);button(cx+15,cy+330,326,'이 지역 숙소 지도에서 보기','soft',45)
txt(cx,cy+424,'맛집도 같은 방식으로 위치를 보여줘요',19,400,MUTED)
footer(x,y,'가이드')

x,y=xs[2],bottom
cx,cy=phone(x,y,'도시 간 이동 · 오사카 → 도쿄','transport','어떻게 이동할까요?','수단별 타는 곳과 예약처 확인')
for j,(a,b) in enumerate([('신칸센','역 위치 · 공식 예매 · 역 매표소'),('고속버스','터미널 · 온라인 예매 · 현장 구매'),('항공','공항 위치 · 항공사 예매')]): row(cx,cy+j*91,356,a,b,h=82)
card(cx,cy+291,356,117,PALE,'#b6d5f1');txt(cx+16,cy+325,'출발 위치부터 확인하세요',21,700);txt(cx+16,cy+357,'예약 후 탑승 위치가 다를 수 있어요',19,400,MUTED);button(cx+15,cy+372,326,'신오사카역 지도 열기','soft',43)
txt(cx,cy+451,'예약처로 이동하면 현지 조건을 확인해요',19,400,MUTED)
footer(x,y,'가이드')

x,y=xs[3],bottom
cx,cy=phone(x,y,'귀국 준비','return','이제 집으로 돌아가요','출발 전 확인할 일을 순서대로')
for j,(a,b) in enumerate([('1  귀국 항공편','출발 시간·터미널 다시 확인'),('2  공항까지 이동','숙소에서 출발할 방법 확인'),('3  공항 출국 순서','체크인·보안검색·탑승구'),('4  입국 후 이동','짐 찾기·귀가 방법 확인')]): row(cx,cy+j*87,356,a,b,h=78)
button(cx,cy+375,356,'귀국 항공편 확인하기')
txt(cx,cy+471,'필요한 링크는 해당 단계에서 바로 열어요',19,400,MUTED)
footer(x,y,'내 여행')

line(55,2130,1785,2130,'#d4dee7')
txt(55,2164,'설계 기준: 한 화면에 한 가지 주된 행동 · 본문·버튼 19px 이상 · 확인된 이동 구간에만 시간 표시 · 외부 이동과 결제 시점 사전 안내',19,400,MUTED)
s.append('</svg>')
OUT.write_text(''.join(s), encoding='utf-8')
print(OUT)
