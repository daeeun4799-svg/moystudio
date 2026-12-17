// ============================================================
// 포트폴리오 데이터 (영상 추가/수정은 이 파일에서만 하면 됩니다)
//
// - 빌드할 때 이 데이터로 HTML이 만들어지기 때문에,
//   검색엔진(네이버/구글)이 영상 제목과 설명을 그대로 읽을 수 있습니다.
// - 영상마다 description(한 줄 설명)을 적어두면 영상 아래에 표시되고
//   검색 노출에도 도움이 됩니다.
//   예) description: "대구 ○○구청 청소년 행사 현장을 담은 스케치 영상"
//   (발주처/지역/행사명을 넣으면 "대구 행사 스케치" 같은 검색어에 유리합니다)
// ============================================================

export const categories = [
  {
    key: "event",
    label: "행사 스케치",
    heading: "행사 스케치 영상 포트폴리오",
    description: "현장의 분위기와 핵심 장면을 놓치지 않습니다.",
    videos: [
      {
        title: "토트넘 뷰잉파티 스케치",
        description: "경기를 함께 보며 응원하는 팬들의 열기를 담은 행사 스케치",
        id: "MyGk0O7vXTg",
        url: "https://www.youtube.com/watch?v=MyGk0O7vXTg",
      },
      {
        title: "지자체 강연행사 스케치",
        description: "경남 창원 스타트업 대표 대상 BRIDGE DAY 강연 현장",
        id: "WWZEWkboHY4",
        url: "https://youtu.be/WWZEWkboHY4",
      },
      {
        title: "HOKA 팝업스토어 스케치",
        description: "브랜드 팝업스토어의 현장 분위기와 방문객 모습을 담은 영상",
        id: "EkAWsKYAiUk",
        url: "https://youtu.be/EkAWsKYAiUk",
      },
      {
        title: "주민총회 스케치",
        description: "주민들이 모여 의견을 나누는 총회 현장을 정리한 기록 영상",
        id: "DQaSyKsdwAQ",
        url: "https://youtu.be/DQaSyKsdwAQ",
      },
      {
        title: "AT마드리드 워치파티 스케치",
        description: "현장의 생생함을 트렌디한 촬영과 편집으로 담은 스포츠 행사 스케치",
        id: "6jA_p1YEHyw",
        url: "https://youtu.be/6jA_p1YEHyw",
      },
      {
        title: "청소년 캠프 스케치",
        description: "청소년 캠프의 활동과 참가자들의 모습을 담은 스케치 영상",
        id: "sPq8Tjmvzk4",
        url: "https://youtu.be/sPq8Tjmvzk4",
      },
    ],
  },
  {
    key: "government",
    label: "지자체 영상",
    heading: "지자체·공공기관 영상 포트폴리오",
    description:
      "지자체의 특성과 행정 목적을 이해하고,\n방향에 맞게 정리합니다.",
    videos: [
      {
        title: "인포그래픽 결과 보고서 영상",
        description: "모니터링 결과를 인포그래픽으로 전달하는 지자체 보고서 영상",
        id: "zyn1rmQRnkE",
        url: "https://youtu.be/zyn1rmQRnkE",
      },
      {
        title: "지자체 연간성과보고 영상",
        description: "경남 밀양 종합사회복지관 2026년 연간성과보고 영상",
        id: "qUYmol_roMs",
        url: "https://youtu.be/qUYmol_roMs",
      },
      {
        title: "청소년 행사 스케치",
        description: "청소년 행사의 현장 분위기와 참여 모습을 담은 스케치 영상",
        id: "ivadLUMhA-Q",
        url: "https://www.youtube.com/watch?v=ivadLUMhA-Q",
      },
      {
        title: "사업 설명회",
        description: "사업 내용을 한눈에 전달하도록 정리한 설명회 영상",
        id: "0wE6woyyvS4",
        url: "https://www.youtube.com/watch?v=0wE6woyyvS4",
      },
      {
        title: "축사 영상",
        description: "행사나 기념식에 전하는 축사 영상",
        id: "-j5yMrzFJfc",
        url: "https://www.youtube.com/watch?v=-j5yMrzFJfc",
      },
      {
        title: "연말 시상식 오프닝 영상",
        description: "경남 창원 ACE 경진대회 시상식의 막을 여는 오프닝 영상",
        id: "5B-F_3o92oE",
        url: "https://youtu.be/5B-F_3o92oE",
      },
    ],
  },
  {
    key: "shortform",
    label: "SNS & 숏폼",
    heading: "SNS 숏폼 영상 포트폴리오",
    description: "트렌드에 맞춰 노출과 유입에 신경써서 제작합니다.",
    videos: [
      {
        title: "스포츠 행사 스케치 (쇼츠)",
        description: "스포츠 행사의 하이라이트를 빠르게 담은 쇼츠 스케치 영상",
        id: "Bva0orqLZlQ",
        url: "https://www.youtube.com/shorts/Bva0orqLZlQ",
        isShort: true,
      },
      {
        title: "PSG 워치파티 스케치 숏폼",
        description: "PSG SNS 업로드용으로 제작한 워치파티 숏폼 영상",
        id: "F4b9rMihZ1E",
        url: "https://youtube.com/shorts/F4b9rMihZ1E",
        isShort: true,
      },
      {
        title: "AT마드리드 워치파티 스케치 숏폼",
        description: "AT마드리드 워치파티 현장을 담은 숏폼 스케치 영상",
        id: "zpVlw49G8lE",
        url: "https://youtube.com/shorts/zpVlw49G8lE",
        isShort: true,
      },
      {
        title: "해외 바이럴 광고 (쇼츠)",
        description: "해외 시청자를 겨냥해 짧게 구성한 바이럴 광고 영상",
        id: "PRwa96EJdCE",
        url: "https://youtube.com/shorts/PRwa96EJdCE",
        isShort: true,
      },
      {
        title: "국내 바이럴 광고 (쇼츠)",
        description: "국내 SNS 환경에 맞춰 짧게 구성한 바이럴 광고 영상",
        id: "carih9DFqdk",
        url: "https://youtube.com/shorts/carih9DFqdk",
        isShort: true,
      },
    ],
  },
  {
    key: "documentary",
    label: "다큐멘터리",
    heading: "다큐멘터리 영상 포트폴리오",
    description: "인물과 이야기에 집중해,\n진정성 있게 메세지를 담아냅니다.",
    videos: [
      {
        title: "해외 의료 다큐멘터리",
        description: "해외 의료 현장의 인물과 이야기를 따라간 다큐멘터리",
        id: "DH1nwgWdTjc",
        url: "https://www.youtube.com/watch?v=DH1nwgWdTjc",
      },
      {
        title: "해외 환자 초청 수술 기록 다큐멘터리",
        description: "해외 환자를 초청해 진행한 수술의 전 과정을 기록한 다큐멘터리",
        id: "JQ2P7FVl4sk",
        url: "https://youtu.be/JQ2P7FVl4sk",
      },
      {
        title: "숏 다큐멘터리",
        description: "짧은 호흡으로 인물과 이야기의 핵심을 담아낸 숏 다큐멘터리",
        id: "dHSBa-8si-s",
        url: "https://www.youtube.com/watch?v=dHSBa-8si-s",
      },
    ],
  },
  {
    key: "promotion",
    label: "홍보 영상",
    heading: "기업·제품 홍보영상 포트폴리오",
    description: "홍보하고자 하는 포인트와 메시지를 \n자연스럽게 전달합니다.",
    videos: [
      {
        title: "제품 홍보영상 (화장품)",
        description: "제품의 특징과 분위기를 감각적으로 전달하는 홍보영상",
        id: "vVzn1MKm5IQ",
        url: "https://youtu.be/vVzn1MKm5IQ",
      },
      {
        title: "행사 홍보영상",
        description: "행사의 핵심 내용과 분위기를 미리 알리는 홍보영상",
        id: "jgKQGv4cQ4g",
        url: "https://youtu.be/jgKQGv4cQ4g",
      },
      {
        title: "스포츠 행사 홍보 영상",
        description: "트렌디하게 스포츠 행사를 소개하는 쇼츠 영상",
        id: "wTlDNO2dL-0",
        url: "https://youtube.com/shorts/wTlDNO2dL-0",
        isShort: true,
      },
      {
        title: "동호회 홍보영상",
        description: "동호회의 활동과 분위기를 간결하게 소개하는 쇼츠 영상",
        id: "-XLCogjkE-8",
        url: "https://youtube.com/shorts/-XLCogjkE-8",
        isShort: true,
      },
    ],
  },
  {
    key: "interview",
    label: "인터뷰 기반",
    heading: "인터뷰 기반 영상 포트폴리오",
    description:
      "진정성과 신뢰를 담아 클라이언트가 원하는 메시지를 \n인터뷰를 통해 전달합니다.",
    videos: [
      {
        title: "해외 축구선수 토크쇼",
        description: "해외 선수들과 나눈 이야기를 토크쇼 형식으로 풀어낸 인터뷰 영상",
        id: "Z8oH-y2-8f0",
        url: "https://youtu.be/Z8oH-y2-8f0",
      },
      {
        title: "정보전달 예능형",
        description: "정보를 예능 형식으로 쉽고 재미있게 풀어낸 영상",
        id: "mV915iQ6bgU",
        url: "https://youtu.be/mV915iQ6bgU",
      },
      {
        title: "인터뷰 (쇼츠)",
        description: "간단한 인터뷰를 쇼츠 형식으로 만든 영상",
        id: "QqcdJcOrbXA",
        url: "https://youtube.com/shorts/QqcdJcOrbXA",
        isShort: true,
      },
    ],
  },
];
