const QUESTIONS = {
  history: [
    {
      id: 'h1',
      question: '조선을 건국한 왕은 누구인가요?',
      choices: ['태조 이성계', '세종대왕', '태종 이방원', '정종'],
      answer: 0,
      explanation: '조선은 1392년 이성계가 고려를 무너뜨리고 건국했습니다. 묘호는 태조(太祖)입니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h2',
      question: '훈민정음(한글)을 창제한 왕은 누구인가요?',
      choices: ['태조', '세종대왕', '성종', '중종'],
      answer: 1,
      explanation: '세종대왕이 1443년 훈민정음을 창제하고 1446년에 반포했습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h3',
      question: '3.1 독립 운동이 일어난 연도는?',
      choices: ['1910년', '1919년', '1945년', '1950년'],
      answer: 1,
      explanation: '1919년 3월 1일, 일제 강점기에 전 민족적 독립 운동인 3.1 운동이 일어났습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h4',
      question: '임진왜란이 발생한 연도는?',
      choices: ['1392년', '1592년', '1636년', '1776년'],
      answer: 1,
      explanation: '1592년(선조 25년) 일본의 도요토미 히데요시가 조선을 침략하면서 임진왜란이 시작되었습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h5',
      question: '고려를 건국한 사람은 누구인가요?',
      choices: ['이성계', '왕건', '견훤', '궁예'],
      answer: 1,
      explanation: '왕건은 918년 태봉을 무너뜨리고 고려를 건국했습니다. 고려 태조입니다.',
      difficulty: '보통'
    },
    {
      id: 'h6',
      question: '안중근 의사가 이토 히로부미를 저격한 곳은?',
      choices: ['상하이', '도쿄', '하얼빈', '베이징'],
      answer: 2,
      explanation: '1909년 10월 26일, 안중근 의사는 중국 하얼빈 역에서 이토 히로부미를 저격했습니다.',
      difficulty: '보통'
    },
    {
      id: 'h7',
      question: '조선의 수도는 어디인가요?',
      choices: ['개성', '한양', '평양', '경주'],
      answer: 1,
      explanation: '조선의 수도는 한양(현재의 서울)이었습니다. 1394년 태조가 한양으로 천도했습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h8',
      question: '신라를 건국한 사람은 누구인가요?',
      choices: ['박혁거세', '주몽', '온조', '연개소문'],
      answer: 0,
      explanation: '박혁거세는 기원전 57년에 신라를 건국했습니다. 신라의 시조왕입니다.',
      difficulty: '보통'
    },
    {
      id: 'h9',
      question: '한국전쟁이 발발한 연도는?',
      choices: ['1945년', '1948년', '1950년', '1953년'],
      answer: 2,
      explanation: '1950년 6월 25일 북한의 기습 남침으로 한국전쟁이 시작되었습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'h10',
      question: '훈민정음이 공식 반포된 연도는?',
      choices: ['1392년', '1443년', '1446년', '1453년'],
      answer: 2,
      explanation: '세종대왕은 1443년에 훈민정음을 창제하고, 1446년에 공식 반포했습니다.',
      difficulty: '보통'
    }
  ],
  science: [
    {
      id: 's1',
      question: '물의 화학식은?',
      choices: ['CO₂', 'H₂O', 'NaCl', 'O₂'],
      answer: 1,
      explanation: '물은 수소(H) 2개와 산소(O) 1개로 이루어진 화합물로, 화학식은 H₂O입니다.',
      difficulty: '쉬움'
    },
    {
      id: 's2',
      question: '태양계에서 가장 큰 행성은?',
      choices: ['토성', '천왕성', '목성', '해왕성'],
      answer: 2,
      explanation: '목성(Jupiter)은 태양계에서 가장 큰 행성으로, 지름이 지구의 약 11배입니다.',
      difficulty: '쉬움'
    },
    {
      id: 's3',
      question: '빛의 속도는 약 얼마인가요?',
      choices: ['30만 km/s', '3만 km/s', '300만 km/s', '3,000 km/s'],
      answer: 0,
      explanation: '빛의 속도는 약 299,792km/s, 즉 약 30만 km/s입니다.',
      difficulty: '보통'
    },
    {
      id: 's4',
      question: 'DNA의 이중나선 구조를 발견한 과학자는?',
      choices: ['아인슈타인', '왓슨과 크릭', '다윈', '뉴턴'],
      answer: 1,
      explanation: '1953년 제임스 왓슨과 프랜시스 크릭이 DNA의 이중나선 구조를 발견하고 네이처에 발표했습니다.',
      difficulty: '보통'
    },
    {
      id: 's5',
      question: '금의 원소 기호는?',
      choices: ['Ag', 'Au', 'Fe', 'Cu'],
      answer: 1,
      explanation: '금의 원소 기호는 Au로, 라틴어 aurum(금)에서 유래했습니다. Ag는 은, Fe는 철, Cu는 구리입니다.',
      difficulty: '보통'
    },
    {
      id: 's6',
      question: '지구 대기 중 가장 많은 비율을 차지하는 기체는?',
      choices: ['산소', '이산화탄소', '질소', '아르곤'],
      answer: 2,
      explanation: '지구 대기의 약 78%는 질소(N₂)가 차지하고, 그다음으로 산소(약 21%)가 많습니다.',
      difficulty: '보통'
    },
    {
      id: 's7',
      question: '만유인력의 법칙을 발견한 과학자는?',
      choices: ['갈릴레이', '아인슈타인', '아이작 뉴턴', '케플러'],
      answer: 2,
      explanation: '아이작 뉴턴이 1687년 프린키피아에서 만유인력의 법칙을 발표했습니다.',
      difficulty: '쉬움'
    },
    {
      id: 's8',
      question: '인체에서 가장 큰 기관은?',
      choices: ['간', '폐', '심장', '피부'],
      answer: 3,
      explanation: '피부는 인체에서 가장 큰 기관으로, 성인 기준 약 1.5~2㎡의 면적을 갖습니다.',
      difficulty: '보통'
    },
    {
      id: 's9',
      question: '소리의 속도(상온, 공기 중)는 약 얼마인가요?',
      choices: ['약 340 m/s', '약 3,400 m/s', '약 34 m/s', '약 3.4 m/s'],
      answer: 0,
      explanation: '소리는 20°C 공기 중에서 약 343m/s로 전파됩니다.',
      difficulty: '보통'
    },
    {
      id: 's10',
      question: '주기율표에서 수소(H)의 원자번호는?',
      choices: ['1', '2', '6', '8'],
      answer: 0,
      explanation: '수소(H)는 가장 가벼운 원소로, 원자번호는 1번입니다.',
      difficulty: '쉬움'
    }
  ],
  geography: [
    {
      id: 'g1',
      question: '세계에서 가장 높은 산은?',
      choices: ['K2', '에베레스트', '몽블랑', '킬리만자로'],
      answer: 1,
      explanation: '에베레스트(8,848.86m)는 히말라야 산맥에 위치한 세계 최고봉입니다.',
      difficulty: '쉬움'
    },
    {
      id: 'g2',
      question: '나일강이 흐르는 대륙은?',
      choices: ['아시아', '유럽', '아프리카', '남아메리카'],
      answer: 2,
      explanation: '나일강은 아프리카 대륙에서 흐르는 강으로, 길이 약 6,650km로 세계 최장 강 중 하나입니다.',
      difficulty: '쉬움'
    },
    {
      id: 'g3',
      question: '세계에서 가장 넓은 나라는?',
      choices: ['중국', '미국', '러시아', '캐나다'],
      answer: 2,
      explanation: '러시아는 약 1,710만 km²로 세계에서 가장 넓은 나라입니다.',
      difficulty: '보통'
    },
    {
      id: 'g4',
      question: '세계에서 가장 큰 바다는?',
      choices: ['대서양', '태평양', '인도양', '북극해'],
      answer: 1,
      explanation: '태평양은 지구 표면의 약 46%를 차지하는 세계 최대 해양입니다.',
      difficulty: '보통'
    },
    {
      id: 'g5',
      question: '사하라 사막이 위치한 대륙은?',
      choices: ['아시아', '호주', '아프리카', '남아메리카'],
      answer: 2,
      explanation: '사하라 사막은 아프리카 북부에 위치한 세계 최대의 열사막으로, 면적이 약 940만 km²입니다.',
      difficulty: '쉬움'
    },
    {
      id: 'g6',
      question: '세계에서 가장 인구가 많은 나라는? (2023년 기준)',
      choices: ['중국', '인도', '미국', '인도네시아'],
      answer: 1,
      explanation: '2023년 인도가 중국을 넘어 세계 최다 인구 국가가 되었습니다. 인도 인구는 약 14억 4천만 명입니다.',
      difficulty: '보통'
    },
    {
      id: 'g7',
      question: '아마존 강이 주로 흐르는 나라는?',
      choices: ['아르헨티나', '칠레', '브라질', '콜롬비아'],
      answer: 2,
      explanation: '아마존 강은 주로 브라질을 흐르며, 유량 기준 세계 최대의 강입니다.',
      difficulty: '쉬움'
    },
    {
      id: 'g8',
      question: '독도는 어느 바다에 위치하는가?',
      choices: ['황해', '남해', '동해', '서해'],
      answer: 2,
      explanation: '독도는 경상북도 울릉군에 속하는 섬으로, 동해 상에 위치합니다.',
      difficulty: '쉬움'
    },
    {
      id: 'g9',
      question: '유럽에서 가장 긴 강은?',
      choices: ['다뉴브 강', '라인 강', '볼가 강', '템스 강'],
      answer: 2,
      explanation: '볼가 강은 길이 약 3,530km로 유럽에서 가장 긴 강이며, 러시아를 흐릅니다.',
      difficulty: '어려움'
    },
    {
      id: 'g10',
      question: '남극 대륙에서 가장 가까운 대륙은?',
      choices: ['아프리카', '호주', '남아메리카', '아시아'],
      answer: 2,
      explanation: '남아메리카의 남단(케이프 혼)은 남극 반도에서 약 1,000km 거리로 가장 가깝습니다.',
      difficulty: '어려움'
    }
  ],
  general: [
    {
      id: 'gn1',
      question: '올림픽은 몇 년마다 열리나요?',
      choices: ['2년', '4년', '5년', '3년'],
      answer: 1,
      explanation: '올림픽은 4년마다 개최됩니다. 하계 올림픽과 동계 올림픽은 2년 간격으로 번갈아 열립니다.',
      difficulty: '쉬움'
    },
    {
      id: 'gn2',
      question: '셰익스피어의 4대 비극에 속하지 않는 작품은?',
      choices: ['햄릿', '오셀로', '한여름 밤의 꿈', '맥베스'],
      answer: 2,
      explanation: '셰익스피어의 4대 비극은 햄릿, 오셀로, 리어왕, 맥베스입니다. 한여름 밤의 꿈은 희극입니다.',
      difficulty: '보통'
    },
    {
      id: 'gn3',
      question: '노벨상을 제정한 알프레드 노벨의 국적은?',
      choices: ['노르웨이', '덴마크', '스웨덴', '핀란드'],
      answer: 2,
      explanation: '알프레드 노벨(1833~1896)은 스웨덴 출신의 화학자이자 발명가로, 다이너마이트를 발명했습니다.',
      difficulty: '보통'
    },
    {
      id: 'gn4',
      question: '피카소의 국적은?',
      choices: ['프랑스', '스페인', '이탈리아', '포르투갈'],
      answer: 1,
      explanation: '파블로 피카소(1881~1973)는 스페인 말라가 출신의 화가로, 입체파(큐비즘)의 창시자입니다.',
      difficulty: '보통'
    },
    {
      id: 'gn5',
      question: '모차르트의 출생지는?',
      choices: ['빈', '잘츠부르크', '베를린', '뮌헨'],
      answer: 1,
      explanation: '볼프강 아마데우스 모차르트(1756~1791)는 오스트리아의 잘츠부르크에서 태어났습니다.',
      difficulty: '어려움'
    },
    {
      id: 'gn6',
      question: 'WWW(월드 와이드 웹)를 발명한 사람은?',
      choices: ['빌 게이츠', '스티브 잡스', '팀 버너스-리', '마크 저커버그'],
      answer: 2,
      explanation: '팀 버너스-리(Tim Berners-Lee)는 1989년 CERN에서 근무하면서 월드 와이드 웹을 발명했습니다.',
      difficulty: '보통'
    },
    {
      id: 'gn7',
      question: '유엔(UN) 본부가 위치한 도시는?',
      choices: ['워싱턴 D.C.', '제네바', '뉴욕', '런던'],
      answer: 2,
      explanation: '유엔(UN) 본부는 미국 뉴욕 맨해튼에 위치해 있습니다. 1952년 현 위치로 이전했습니다.',
      difficulty: '보통'
    },
    {
      id: 'gn8',
      question: '한국의 국화(國花)는?',
      choices: ['장미', '무궁화', '진달래', '개나리'],
      answer: 1,
      explanation: '무궁화는 대한민국의 국화입니다. "무궁(無窮)"이란 끝이 없다는 뜻으로 강인한 민족성을 상징합니다.',
      difficulty: '쉬움'
    },
    {
      id: 'gn9',
      question: '가장 많이 사용되는 프로그래밍 언어는? (2024년 기준)',
      choices: ['Java', 'Python', 'C', 'JavaScript'],
      answer: 1,
      explanation: '2024년 기준 여러 지표(TIOBE, Stack Overflow 등)에서 Python이 가장 인기 있는 프로그래밍 언어로 집계되었습니다.',
      difficulty: '쉬움'
    },
    {
      id: 'gn10',
      question: '현존하는 세계 최고(最古)의 금속활자 인쇄본은?',
      choices: ['구텐베르크 성경', '직지심체요절', '팔만대장경', '훈민정음'],
      answer: 1,
      explanation: '직지심체요절(1377년)은 현존하는 세계 최고(最古)의 금속활자 인쇄본으로, 유네스코 세계기록유산입니다.',
      difficulty: '어려움'
    }
  ]
};

const CATEGORY_NAMES = {
  history: '한국사',
  science: '과학',
  geography: '지리',
  general: '일반상식',
  all: '전체'
};

const CATEGORY_ICONS = {
  history: '📜',
  science: '🔬',
  geography: '🌍',
  general: '💡',
  all: '🌟'
};

const CATEGORY_COLORS = {
  history: '#FF6B6B',
  science: '#4ECDC4',
  geography: '#45B7D1',
  general: '#96CEB4',
  all: '#6C63FF'
};

const CATEGORY_ORDER = ['history', 'science', 'geography', 'general'];
