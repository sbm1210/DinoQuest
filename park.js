/* ============================================================================
   DINO QUEST · Multi-Theme Jurassic Parks & 12-Species Dinosaur Fossil Museum
   - 4 Interactive Theme Park Dioramas (Jurassic Island, Glacier Snow, Volcano Canyon, Coral Beach)
   - 12 Iconic 5-Part Dinosaur Skeleton Exhibits (60 Collectible Fossil Parts)
   - High-Resolution Illustrated Multi-Part Fossil & Paleontological Blueprint Renderer
   ============================================================================ */

window.DINO_PARK = (function () {
  /* Habitat positions calibrated to assets/sprites/park/park_diorama.jpg (Original Park) */
  const PARK_SPOTS = {
    quetzalcoatlus:  { x: 24, y: 17, s: 0.92, motion: "soar",  flip: false, zone: "서쪽 하늘" },
    pteranodon:      { x: 47, y: 16, s: 0.84, motion: "soar",  flip: false, zone: "하늘" },
    rhamphorhynchus: { x: 70, y: 14, s: 0.78, motion: "soar",  flip: true,  zone: "화산 상공" },
    brachiosaurus:   { x: 52, y: 49, s: 1.00, motion: "roam",  flip: true,  zone: "언덕" },
    parasaurolophus: { x: 40, y: 56, s: 0.86, motion: "roam",  flip: false, zone: "돌길" },
    goldrex:         { x: 60, y: 58, s: 0.94, motion: "roam",  flip: true,  zone: "중앙 초원" },
    trex:            { x: 34, y: 71, s: 1.04, motion: "roam",  flip: false, zone: "중앙 초원" },
    triceratops:     { x: 20, y: 69, s: 0.92, motion: "roam",  flip: false, zone: "숲 초원" },
    velociraptor:    { x: 49, y: 68, s: 0.86, motion: "hop",   flip: false, zone: "중앙 초원" },
    stegosaurus:     { x: 26, y: 82, s: 0.94, motion: "roam",  flip: false, zone: "남쪽 초원" },
    carnotaurus:     { x: 44, y: 82, s: 0.92, motion: "hop",   flip: true,  zone: "남쪽 초원" },
    ankylosaurus:    { x: 56, y: 76, s: 0.84, motion: "roam",  flip: false, zone: "해변 길" },
    spinosaurus:     { x: 69, y: 71, s: 0.96, motion: "swim",  flip: true,  zone: "호숫가" },
    elasmosaurus:    { x: 73, y: 80, s: 0.92, motion: "swim",  flip: false, zone: "라군 호수" },
    mosasaurus:      { x: 83, y: 83, s: 0.96, motion: "swim",  flip: true,  zone: "라군 호수" },
    archelon:        { x: 90, y: 90, s: 0.86, motion: "swim",  flip: true,  zone: "산호 바다" }
  };

  /* ---- Park Terrain Polygons ----
     sky   : above the horizon / treetops (y < groundTop(x))
     water : the lake / cove at bottom-right (y > waterTop(x))
     land  : everything else (meadow, snowfield, canyon trail, beach, cliff) */
  const GROUND_TOP_PTS = [
    [0, 45], [12, 45], [22, 44], [30, 42], [38, 44], [50, 42],
    [60, 40], [64, 34], [72, 28], [85, 22], [100, 20]
  ];
  const WATER_TOP_PTS = [
    [59, 100], [60, 84], [63, 75], [69, 70.5], [76, 67],
    [80, 67.5], [85, 70], [90, 73], [100, 74]
  ];

  const GLACIER_WATER_PTS = [
    [58, 100], [59, 82], [63, 73], [70, 68.5], [77, 67],
    [83, 68.5], [90, 71.5], [100, 74]
  ];

  const VOLCANO_GROUND_TOP_PTS = [
    [0, 45], [12, 44], [22, 43], [30, 38], [35.5, 27],
    [42.5, 26.5], [46, 33.5], [50, 36.5], [54.5, 38],
    [59.5, 36.5], [64, 33.5], [72, 27.5], [85, 22], [100, 20]
  ];
  const VOLCANO_WATER_PTS = [
    [59, 100], [60, 84], [64, 75], [70, 70], [77, 67],
    [82, 68], [88, 70.5], [100, 74]
  ];

  const CORAL_GROUND_TOP_PTS = [
    [0, 45], [12, 44], [22, 43], [30, 41], [32, 29.2],
    [69, 29.2], [73, 27], [85, 22], [100, 20]
  ];
  const CORAL_WATER_PTS = [
    [57, 100], [59, 82], [63, 73.5], [70, 68.5], [77, 66.5],
    [84, 68.5], [91, 71.5], [100, 73.5]
  ];
  const CORAL_UPPER_SEA_POLY = [
    [32, 29.2], [69, 29.2], [65, 36], [62, 40],
    [58, 42.5], [53, 44], [48, 45], [43, 43.5], [38.5, 42], [35, 37]
  ];

  function ptsToPath(pts) {
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  }

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function buildZonePaths(groundPts, waterPts, extraWaterPolys = []) {
    const extraPath = (extraWaterPolys || []).map(poly => `${ptsToPath(poly)} Z`).join(" ");
    return {
      sky: `M0,0 L100,0 ${ptsToPath(groundPts.slice().reverse()).replace(/^M/, "L")} Z`,
      water: `${ptsToPath(waterPts)} L100,100 Z${extraPath ? ` ${extraPath}` : ""}`,
      land: `${ptsToPath(groundPts)} L100,100 L0,100 Z ${ptsToPath(waterPts)} L100,100 Z${extraPath ? ` ${extraPath}` : ""}`
    };
  }

  /* 4 Theme Park Dioramas (Original "island" kept 100% intact as default!) */
  const PARKS = [
    {
      id: "island",
      name: "쥬라기 섬",
      icon: "🌴",
      subtitle: "초록 정글과 에메랄드 라군",
      bg: "./assets/sprites/park/park_diorama.jpg",
      accent: "#34d399",
      fxType: "fireflies",
      museumPos: { x: 20, y: 29 },
      digPos: { x: 82, y: 30 },
      museumLabel: "화석 박물관",
      digLabel: "화석 발굴장",
      groundTopPts: GROUND_TOP_PTS,
      waterTopPts: WATER_TOP_PTS,
      spots: PARK_SPOTS,
      lines: [
        "초록빛 쥬라기 섬 공기가 너무 상쾌해! 🌴",
        "에메랄드 라군 호수가 햇빛에 반짝반짝 빛나! 🌊"
      ]
    },
    {
      id: "glacier",
      name: "빙하 설원",
      icon: "❄️",
      subtitle: "오로라가 빛나는 얼음 호수 계곡",
      bg: "./assets/sprites/park/park_glacier.jpg",
      accent: "#38bdf8",
      fxType: "snow",
      museumPos: { x: 20, y: 29 },
      digPos: { x: 82, y: 30 },
      museumLabel: "빙하 박물관",
      digLabel: "빙하 발굴장",
      groundTopPts: GROUND_TOP_PTS,
      waterTopPts: GLACIER_WATER_PTS,
      spots: {
        ...PARK_SPOTS,
        quetzalcoatlus:  { x: 26, y: 16, s: 0.92, motion: "soar",  flip: false, zone: "설산 하늘" },
        pteranodon:      { x: 56, y: 15, s: 0.84, motion: "soar",  flip: true,  zone: "오로라 상공" },
        rhamphorhynchus: { x: 72, y: 17, s: 0.78, motion: "soar",  flip: true,  zone: "빙하 상공" },
        brachiosaurus:   { x: 48, y: 50, s: 1.00, motion: "roam",  flip: false, zone: "설원 언덕" },
        trex:            { x: 32, y: 70, s: 1.04, motion: "roam",  flip: false, zone: "눈밭 광장" },
        triceratops:     { x: 18, y: 74, s: 0.92, motion: "roam",  flip: false, zone: "소나무 눈숲" },
        velociraptor:    { x: 50, y: 66, s: 0.86, motion: "hop",   flip: true,  zone: "돌길 설원" },
        stegosaurus:     { x: 29, y: 84, s: 0.94, motion: "roam",  flip: false, zone: "얼음 수정밭" },
        ankylosaurus:    { x: 52, y: 79, s: 0.84, motion: "roam",  flip: true,  zone: "호숫가 눈길" },
        spinosaurus:     { x: 68, y: 72, s: 0.96, motion: "swim",  flip: true,  zone: "빙하 물가" },
        elasmosaurus:    { x: 74, y: 80, s: 0.92, motion: "swim",  flip: false, zone: "빙하 호수" },
        mosasaurus:      { x: 84, y: 86, s: 0.96, motion: "swim",  flip: true,  zone: "유빙 바다" },
        archelon:        { x: 66, y: 90, s: 0.86, motion: "swim",  flip: false, zone: "얼음 호수" }
      },
      lines: [
        "와~ 하얀 눈밭에서 같이 눈싸움할래? ❄️",
        "하늘에 반짝이는 초록빛 오로라 진짜 멋지다! ✨",
        "파란 얼음 수정이 보석처럼 반짝반짝해! 💎",
        "빙하 호수 유빙 옆은 엄청 시원해! 🧊",
        "눈 위에 내 공룡 발자국이 꾹꾹 찍혔어! 🐾"
      ]
    },
    {
      id: "volcano",
      name: "화산 협곡",
      icon: "🌋",
      subtitle: "황금 협곡과 김이 모락모락 온천 호수",
      bg: "./assets/sprites/park/park_volcano.jpg",
      accent: "#fb923c",
      fxType: "embers",
      museumPos: { x: 20, y: 29 },
      digPos: { x: 82, y: 30 },
      museumLabel: "협곡 박물관",
      digLabel: "협곡 발굴장",
      groundTopPts: VOLCANO_GROUND_TOP_PTS,
      waterTopPts: VOLCANO_WATER_PTS,
      spots: {
        ...PARK_SPOTS,
        quetzalcoatlus:  { x: 22, y: 16, s: 0.92, motion: "soar",  flip: false, zone: "협곡 하늘" },
        pteranodon:      { x: 52, y: 14, s: 0.84, motion: "soar",  flip: false, zone: "화산 상공" },
        rhamphorhynchus: { x: 74, y: 16, s: 0.78, motion: "soar",  flip: true,  zone: "붉은 절벽 상공" },
        goldrex:         { x: 46, y: 55, s: 0.94, motion: "roam",  flip: false, zone: "황금 협곡" },
        trex:            { x: 35, y: 72, s: 1.04, motion: "roam",  flip: false, zone: "붉은 광장" },
        carnotaurus:     { x: 48, y: 76, s: 0.92, motion: "hop",   flip: true,  zone: "화산길" },
        brachiosaurus:   { x: 58, y: 50, s: 1.00, motion: "roam",  flip: true,  zone: "협곡 언덕" },
        spinosaurus:     { x: 70, y: 72, s: 0.96, motion: "swim",  flip: true,  zone: "온천 물가" },
        elasmosaurus:    { x: 76, y: 79, s: 0.92, motion: "swim",  flip: false, zone: "온천 호수" },
        mosasaurus:      { x: 85, y: 85, s: 0.96, motion: "swim",  flip: true,  zone: "온천 호수" },
        archelon:        { x: 68, y: 90, s: 0.86, motion: "swim",  flip: false, zone: "따뜻한 오아시스" }
      },
      lines: [
        "저 멀리 화산에 황금빛 용암 줄기가 반짝여! 🌋",
        "따끈따끈한 온천 호수에 몸 담그니 피로가 싹~ ♨️",
        "붉은 협곡 바위길은 진짜 탐험대 기분이 나! 🏜️",
        "따뜻한 화산 바람이 불어와서 힘이 불끈 솟아! 🔥",
        "고대 신전 박물관이 황금빛으로 빛나고 있어! 🏛️"
      ]
    },
    {
      id: "coral",
      name: "산호 해변",
      icon: "🏖️",
      subtitle: "황금 모래사장과 알록달록 산호 바다",
      bg: "./assets/sprites/park/park_coral.jpg",
      accent: "#2dd4bf",
      fxType: "bubbles",
      museumPos: { x: 20, y: 29 },
      digPos: { x: 82, y: 30 },
      museumLabel: "해양 박물관",
      digLabel: "해변 발굴장",
      groundTopPts: CORAL_GROUND_TOP_PTS,
      waterTopPts: CORAL_WATER_PTS,
      extraWaterPolys: [CORAL_UPPER_SEA_POLY],
      spots: {
        ...PARK_SPOTS,
        quetzalcoatlus:  { x: 28, y: 16, s: 0.92, motion: "soar",  flip: false, zone: "바다 하늘" },
        pteranodon:      { x: 52, y: 15, s: 0.84, motion: "soar",  flip: false, zone: "아치 섬 상공" },
        rhamphorhynchus: { x: 71, y: 15, s: 0.78, motion: "soar",  flip: true,  zone: "해변 상공" },
        parasaurolophus: { x: 38, y: 58, s: 0.86, motion: "roam",  flip: false, zone: "나무 산책로" },
        brachiosaurus:   { x: 54, y: 50, s: 1.00, motion: "roam",  flip: true,  zone: "바다 전망대" },
        trex:            { x: 30, y: 73, s: 1.04, motion: "roam",  flip: false, zone: "황금 모래사장" },
        triceratops:     { x: 18, y: 70, s: 0.92, motion: "roam",  flip: false, zone: "야자수 해변" },
        ankylosaurus:    { x: 50, y: 74, s: 0.84, motion: "roam",  flip: false, zone: "조개 모래길" },
        spinosaurus:     { x: 67, y: 72, s: 0.96, motion: "swim",  flip: true,  zone: "산호 물가" },
        elasmosaurus:    { x: 73, y: 79, s: 0.92, motion: "swim",  flip: false, zone: "산호 바다" },
        mosasaurus:      { x: 84, y: 84, s: 0.96, motion: "swim",  flip: true,  zone: "산호초 만" },
        archelon:        { x: 67, y: 89, s: 0.86, motion: "swim",  flip: true,  zone: "알록달록 산호정원" }
      },
      lines: [
        "알록달록 산호초 사이로 물고기가 숨바꼭질해! 🪸",
        "따뜻한 황금 모래밭에서 모래성 쌓기 하자! 🏖️",
        "저 멀리 바다 아치 섬까지 탐험 가고 싶어! 🌊",
        "조개 껍데기 모양 박물관이 너무 예쁘지 않아? 🐚",
        "시원한 바닷바람 맞으며 나무 다리 산책 최고! 🌴"
      ]
    }
  ];

  const PARK_MAP = new Map(PARKS.map(pk => [pk.id, pk]));
  const PARK_ZONE_PATHS = new Map(
    PARKS.map(pk => [pk.id, buildZonePaths(pk.groundTopPts, pk.waterTopPts, pk.extraWaterPolys)])
  );

  function getPark(id) {
    return PARK_MAP.get(id) || PARKS[0];
  }

  function getParkSpots(parkId) {
    return getPark(parkId).spots || PARK_SPOTS;
  }

  function getParkZonePaths(parkId) {
    return PARK_ZONE_PATHS.get(getPark(parkId).id) || ZONE_PATHS;
  }

  /* 12 Iconic Dinosaur Skeleton Exhibits x 5 Anatomical Parts Each = 60 Collectible Fossil Parts
     (First 6 original fossils are kept 100% unchanged to preserve all existing player progress!) */
  const FOSSIL_IMG_VER = "59";
  const FOSSILS = [
    {
      id: "fossil_trex",
      dinoId: "trex",
      name: "티라노사우루스 화석",
      era: "백악기 후기 · 북아메리카",
      reward: 60,
      fact: "지금까지 발견된 티라노사우루스 화석 중 가장 유명한 '수(Sue)'는 두개골 길이만 1.5m가 넘어요!",
      parts: [
        { key: "head", label: "머리 (거대 두개골)" },
        { key: "body", label: "몸통 (강철 갈비뼈)" },
        { key: "arms", label: "앞발 (작은 발톱 앞발)" },
        { key: "legs", label: "다리 (강력한 뒷다리)" },
        { key: "tail", label: "꼬리 (균형 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_tri",
      dinoId: "triceratops",
      name: "트리케라톱스 화석",
      era: "백악기 후기 · 북아메리카",
      reward: 60,
      fact: "트리케라톱스의 거대한 프릴 두개골은 육상 동물 중 가장 큰 편으로 길이가 2.5m에 달해요!",
      parts: [
        { key: "head", label: "머리 (3뿔 방패 두개골)" },
        { key: "body", label: "몸통 (육중 척추·갈비뼈)" },
        { key: "arms", label: "앞다리 (단단한 앞다리)" },
        { key: "legs", label: "뒷다리 (강력한 뒷다리)" },
        { key: "tail", label: "꼬리 (방어 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_brachi",
      dinoId: "brachiosaurus",
      name: "브라키오사우루스 화석",
      era: "쥐라기 후기 · 북아메리카·아프리카",
      reward: 60,
      fact: "브라키오사우루스는 앞다리가 뒷다리보다 길어 기린처럼 하늘 높이 뻗은 거대한 목뼈 화석이 특징이에요!",
      parts: [
        { key: "head", label: "머리 (긴 목과 두개골)" },
        { key: "body", label: "몸통 (거대 흉곽·척추)" },
        { key: "arms", label: "앞다리 (높은 기둥 앞다리)" },
        { key: "legs", label: "뒷다리 (든든한 뒷다리)" },
        { key: "tail", label: "꼬리 (채찍 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_stego",
      dinoId: "stegosaurus",
      name: "스테고사우루스 화석",
      era: "쥐라기 후기 · 북아메리카",
      reward: 65,
      fact: "등에 솟은 17장의 거대한 오각형 골판과 꼬리 끝 4개의 창 모양 '사고마이저' 가시 화석이 아주 유명해요!",
      parts: [
        { key: "head", label: "머리 (작은 초식 두개골)" },
        { key: "body", label: "몸통 (등 골판·척추)" },
        { key: "arms", label: "앞다리 (단단한 앞다리)" },
        { key: "legs", label: "뒷다리 (튼튼한 뒷다리)" },
        { key: "tail", label: "꼬리 (4가시 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_ptera",
      dinoId: "pteranodon",
      name: "프테라노돈 화석",
      era: "백악기 후기 · 바다 상공",
      reward: 65,
      fact: "프테라노돈의 뼈는 새처럼 속이 비어 있어 가볍고, 날개뼈를 펼치면 7m나 되는 거대한 하늘의 익룡이었어요!",
      parts: [
        { key: "head", label: "머리 (긴 볏 두개골)" },
        { key: "body", label: "몸통 (경량 흉골)" },
        { key: "legs", label: "다리 (날렵한 발톱 다리)" },
        { key: "wing_l", label: "왼날개 (거대 왼쪽 날개뼈)" },
        { key: "wing_r", label: "오른날개 (거대 오른쪽 날개뼈)" }
      ]
    },
    {
      id: "fossil_spino",
      dinoId: "spinosaurus",
      name: "스피노사우루스 화석",
      era: "백악기 전기 · 북아프리카",
      reward: 70,
      fact: "등뼈 가시가 1.7m까지 솟아 거대한 부채꼴 돛을 이루고, 노처럼 넓적한 꼬리뼈로 강을 헤엄쳤어요!",
      parts: [
        { key: "head", label: "머리 (악어형 두개골)" },
        { key: "body", label: "몸통 (거대 등 돛·척추)" },
        { key: "arms", label: "앞발 (갈고리 앞발)" },
        { key: "legs", label: "다리 (강력한 뒷다리)" },
        { key: "tail", label: "꼬리 (지느러미 꼬리뼈)" }
      ]
    },
    /* ---- NEW EXPANSION FOSSILS (7 ~ 12) ---- */
    {
      id: "fossil_ankylo",
      dinoId: "ankylosaurus",
      name: "안킬로사우루스 화석",
      era: "백악기 후기 · 북아메리카",
      reward: 65,
      isNew: true,
      fact: "온몸을 덮은 단단한 골편 갑옷과 뼈가 뭉쳐 만들어진 거대한 꼬리 곤봉 화석이 가장 큰 특징이에요!",
      parts: [
        { key: "head", label: "머리 (뿔 갑옷 두개골)" },
        { key: "body", label: "몸통 (등갑옷·갈비뼈)" },
        { key: "arms", label: "앞다리 (튼튼한 앞다리)" },
        { key: "legs", label: "뒷다리 (묵직한 뒷다리)" },
        { key: "tail", label: "꼬리 (뼈 곤봉 꼬리)" }
      ]
    },
    {
      id: "fossil_raptor",
      dinoId: "velociraptor",
      name: "벨로시랩터 화석",
      era: "백악기 후기 · 몽골 고비사막",
      reward: 65,
      isNew: true,
      fact: "뒷발 둘째 발가락의 거대한 낫 모양 갈고리 발톱 화석과 속이 빈 가벼운 뼈 덕분에 민첩하게 사냥했어요!",
      parts: [
        { key: "head", label: "머리 (날렵한 포식 두개골)" },
        { key: "body", label: "몸통 (가벼운 흉곽·척추)" },
        { key: "arms", label: "앞발 (사냥 발톱 앞발)" },
        { key: "legs", label: "다리 (낫 발톱 뒷다리)" },
        { key: "tail", label: "꼬리 (긴 균형 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_para",
      dinoId: "parasaurolophus",
      name: "파라사우롤로푸스 화석",
      era: "백악기 후기 · 북아메리카",
      reward: 65,
      isNew: true,
      fact: "머리 뒤로 1.8m나 뻗은 속이 빈 관형 볏 화석으로 트롬본처럼 웅장한 저음 공명음을 냈다는 사실이 밝혀졌어요!",
      parts: [
        { key: "head", label: "머리 (관형 볏 두개골)" },
        { key: "body", label: "몸통 (척추·갈비뼈)" },
        { key: "arms", label: "앞다리 (날렵한 앞다리)" },
        { key: "legs", label: "다리 (강력한 뒷다리)" },
        { key: "tail", label: "꼬리 (긴 균형 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_mosa",
      dinoId: "mosasaurus",
      name: "모사사우루스 화석",
      era: "백악기 후기 · 고대 대서양",
      reward: 70,
      isNew: true,
      fact: "입천장 안쪽에도 이빨이 한 줄 더 있는 이중 턱 두개골과 상어처럼 아래로 꺾인 꼬리 지느러미 화석이 놀라워요!",
      parts: [
        { key: "head", label: "머리 (이중 턱 두개골)" },
        { key: "body", label: "몸통 (해양 척추·갈비뼈)" },
        { key: "arms", label: "앞지느러미 (거대 앞지느러미)" },
        { key: "legs", label: "뒷지느러미 (균형 뒷지느러미)" },
        { key: "tail", label: "꼬리 (강력한 꼬리지느러미)" }
      ]
    },
    {
      id: "fossil_elasmo",
      dinoId: "elasmosaurus",
      name: "엘라스모사우루스 화석",
      era: "백악기 후기 · 북아메리카 내해",
      reward: 70,
      isNew: true,
      fact: "사람 목뼈는 7개뿐인데 엘라스모사우루스 화석에서는 무려 71개의 목뼈가 길게 이어져 발견되었어요!",
      parts: [
        { key: "head", label: "머리 (71개 목뼈·두개골)" },
        { key: "body", label: "몸통 (넓은 가슴·갈비뼈)" },
        { key: "arms", label: "앞지느러미 (날개 앞지느러미)" },
        { key: "legs", label: "뒷지느러미 (추진 뒷지느러미)" },
        { key: "tail", label: "꼬리 (방향타 꼬리뼈)" }
      ]
    },
    {
      id: "fossil_archelon",
      dinoId: "archelon",
      name: "아르켈론 화석",
      era: "백악기 후기 · 북아메리카 바다",
      reward: 75,
      isNew: true,
      fact: "단단한 판 대신 갈비뼈가 그물처럼 펼쳐진 가벼운 등껍질 골격과 5m에 달하는 앞지느러미 화석이 압도적이에요!",
      parts: [
        { key: "head", label: "머리 (갈고리 부리 두개골)" },
        { key: "body", label: "몸통 (거대 등껍질 갈비뼈)" },
        { key: "arms", label: "앞지느러미 (초대형 앞지느러미)" },
        { key: "legs", label: "뒷지느러미 (노 모양 뒷지느러미)" },
        { key: "tail", label: "꼬리 (짧은 거북 꼬리뼈)" }
      ]
    }
  ];

  const ALL_PART_KEYS = FOSSILS.flatMap(f =>
    f.parts.map(p => ({
      partId: `${f.id}:${p.key}`,
      fossilId: f.id,
      fossilName: f.name,
      partKey: p.key,
      partLabel: p.label
    }))
  );

  function interpY(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x0, y0] = pts[i - 1];
      if (x <= x1) {
        const t = x1 === x0 ? 0 : (x - x0) / (x1 - x0);
        return y0 + (y1 - y0) * t;
      }
    }
    return pts[pts.length - 1][1];
  }

  function getTerrainAt(x, y, parkId = "island") {
    const pk = getPark(parkId);
    const wPts = pk.waterTopPts || WATER_TOP_PTS;
    const gPts = pk.groundTopPts || GROUND_TOP_PTS;
    if (x >= wPts[0][0] && y > interpY(wPts, x)) return "water";
    if (Array.isArray(pk.extraWaterPolys)) {
      for (const poly of pk.extraWaterPolys) {
        if (pointInPoly(x, y, poly)) return "water";
      }
    }
    if (y < interpY(gPts, x)) return "sky";
    return "land";
  }

  // Which terrains each dinosaur can move into
  const DINO_HABITATS = {
    trex: ["land"],
    triceratops: ["land"],
    brachiosaurus: ["land"],
    stegosaurus: ["land"],
    velociraptor: ["land"],
    ankylosaurus: ["land"],
    parasaurolophus: ["land"],
    carnotaurus: ["land"],
    goldrex: ["land"],
    spinosaurus: ["land", "water"],
    archelon: ["water", "land"],
    mosasaurus: ["water"],
    elasmosaurus: ["water"],
    pteranodon: ["sky", "land"],
    quetzalcoatlus: ["sky", "land"],
    rhamphorhynchus: ["sky", "land"]
  };

  function getHabitat(dinoId) {
    return DINO_HABITATS[dinoId] || ["land"];
  }

  function canDinoGoTo(dinoId, x, y, parkId = "island") {
    return getHabitat(dinoId).includes(getTerrainAt(x, y, parkId));
  }

  const TERRAIN_LABELS = {
    land: { icon: "🌿", label: "땅" },
    water: { icon: "🌊", label: "물" },
    sky: { icon: "☁️", label: "하늘" }
  };

  // Friendly refusal lines when the child taps a terrain the dino can't enter
  function getRefusalLine(dinoId, terrain) {
    const hab = getHabitat(dinoId);
    if (hab.length === 1 && hab[0] === "water") {
      return terrain === "sky"
        ? "나는 물속에서만 살 수 있어! 하늘은 무리야~ 🌊"
        : "나는 바다 생물이라 땅 위로는 못 올라가! 물로만 갈래 🌊";
    }
    if (hab.includes("water") && hab.includes("land") && !hab.includes("sky")) {
      return "나는 헤엄은 잘 쳐도 하늘은 못 날아! 땅이나 물로 가자 🌊";
    }
    if (hab.includes("sky") && !hab.includes("water")) {
      return "물에 빠지면 날개가 젖어서 못 날아! 하늘이나 땅으로 갈래 🪶";
    }
    if (hab.length === 1 && hab[0] === "land") {
      return terrain === "water"
        ? "앗! 나는 수영을 못해서 물에는 못 들어가 💦"
        : "나는 날개가 없어서 하늘은 못 날아! 땅으로만 갈래 🦶";
    }
    return "거기는 갈 수 없어! 다른 곳을 눌러줘 🐾";
  }

  // Default SVG paths (viewBox 0 0 100 100) for backward compatibility
  const ZONE_PATHS = buildZonePaths(GROUND_TOP_PTS, WATER_TOP_PTS);

  const FOSSIL_MAP = new Map(FOSSILS.map(f => [f.id, f]));

  function getFossil(id) {
    return FOSSIL_MAP.get(id) || FOSSILS[0];
  }

  function renderFossilSkeletonSVG(fossil, ownedPartsSet, opts = {}) {
    const highlightPart = opts.highlightPart || null;
    const onlyPart = opts.onlyPart || null;
    const allKeys = fossil.parts.map(p => p.key);
    // Stack body first so its 2px anatomical joint overlap stays 100% seamless underneath all limbs/head/tail
    const renderOrder = onlyPart
      ? [onlyPart]
      : ["body", ...allKeys.filter(k => k !== "body")];
    const ownedKeys = renderOrder.filter(k => onlyPart ? true : ownedPartsSet.has(`${fossil.id}:${k}`));
    const allOwned = !onlyPart && ownedKeys.length === allKeys.length;
    const noneOwned = !onlyPart && ownedKeys.length === 0;
    const baseOwned = ownedKeys.filter(k => k !== highlightPart);
    const hasHi = highlightPart && ownedKeys.includes(highlightPart);
    const baseUrl = `./assets/sprites/fossils/${fossil.id}`;
    const v = `?v=${FOSSIL_IMG_VER}`;

    return `
      <div class="dq-fossil-stage ${allOwned ? "complete" : ""} ${noneOwned ? "blueprint-only" : ""}">
        ${!onlyPart && !allOwned ? `
          <img class="dq-fossil-layer blueprint"
            src="${baseUrl}_bp.png${v}"
            alt="${fossil.name} 화석 밑그림"
            draggable="false" />
        ` : ""}
        ${baseOwned.length > 0 ? `
          <div class="dq-fossil-owned-group">
            ${baseOwned.map(k => `
              <img class="dq-fossil-layer owned part-${k}"
                src="${baseUrl}_${k}.png${v}"
                alt="${fossil.name} ${k}"
                draggable="false" />
            `).join("")}
          </div>
        ` : ""}
        ${hasHi ? `
          <img class="dq-fossil-layer owned part-${highlightPart} hi"
            src="${baseUrl}_${highlightPart}.png${v}"
            alt="${fossil.name} ${highlightPart}"
            draggable="false" />
        ` : ""}
      </div>
    `;
  }

  return {
    PARKS, getPark, getParkSpots, getParkZonePaths,
    PARK_SPOTS, FOSSILS, ALL_PART_KEYS, getFossil, renderFossilSkeletonSVG,
    DINO_HABITATS, TERRAIN_LABELS, ZONE_PATHS,
    getTerrainAt, getHabitat, canDinoGoTo, getRefusalLine
  };
})();
