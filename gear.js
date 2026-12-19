/* ============================================================================
   DINO QUEST · 3D Stylized RPG Equipment System (88 Items across 7 Slots + 24 Sets)
   - 63 studio-grade 3D transparent PNG gear sprites + 7 mini-pet companions
     + 12 animated SVG auras + 6 scenic stages + 24 pure-cosmetic equipment sets
   - Unlocked automatically via quests, all-clears, streaks, bosses, and dino collection!
   ============================================================================ */

window.DINO_GEAR = (function () {
  const SLOTS = [
    { id: "head", label: "머리", icon: "👑" },
    { id: "face", label: "얼굴", icon: "🕶️" },
    { id: "back", label: "등·날개", icon: "🎒" },
    { id: "hand", label: "손·무기", icon: "⚔️" },
    { id: "aura", label: "오라", icon: "🔥" },
    { id: "stage", label: "무대", icon: "🏞️" },
    { id: "pet", label: "펫", icon: "🐾" }
  ];

  const ITEMS = [
    /* ===================== HEAD (머리 · 20종) ===================== */
    {
      id: "hat_explorer",
      slot: "head",
      name: "탐험가 모자",
      icon: "🧭",
      rarity: "common",
      condText: "기본 지급 (바로 착용 가능!)",
      target: 0,
      metric: () => 1,
      sprite: "./assets/sprites/gear/hat_explorer.png?v=22",
      backSprite: "./assets/sprites/gear/hat_explorer_back.png?v=22",
      thumbSprite: "./assets/sprites/gear/hat_explorer_thumb.png?v=22",
      rigPts: { kind: "head2", p1: [0.22, 0.72], p2: [0.80, 0.68], s: 0.96 },
      fit: { dx: 1, dy: -3, dr: -2, s: 1.0 }
    },
    {
      id: "hat_cap",
      slot: "head",
      name: "번개 스포츠 캡",
      icon: "🧢",
      rarity: "common",
      condText: "퀘스트 8개 완료",
      target: 8,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_cap.png",
      rigPts: { kind: "head2", p1: [0.14, 0.68], p2: [0.70, 0.62], s: 0.96 },
      fit: { dx: 1, dy: -6, dr: -12, s: 1.0 }
    },
    {
      id: "hat_bandana",
      slot: "head",
      name: "불꽃 닌자 머리띠",
      icon: "🥷",
      rarity: "common",
      condText: "퀘스트 18개 완료",
      target: 18,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_bandana.png?v=23",
      backSprite: "./assets/sprites/gear/hat_bandana_back.png?v=23",
      underFace: true,
      rigPts: { kind: "head2", p1: [0.300, 0.425], p2: [0.915, 0.365], s: 0.84 },
      fit: { dx: 0, dy: 2, dr: 2, s: 1.0, sy: 0.80 }
    },
    {
      id: "hat_viking",
      slot: "head",
      name: "바이킹 뿔 투구",
      icon: "⚔️",
      rarity: "rare",
      condText: "일일 올클리어 6회 달성",
      target: 6,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hat_viking.png",
      rigPts: { kind: "head2", p1: [0.140, 0.775], p2: [0.860, 0.775], s: 1.12 },
      fit: { dx: 0, dy: 2, dr: 2, s: 1.0 }
    },
    {
      id: "hat_pirate",
      slot: "head",
      name: "해적 선장 모자",
      icon: "🏴‍☠️",
      rarity: "rare",
      condText: "퀘스트 36개 완료",
      target: 36,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_pirate.png?v=19",
      thumbBackSprite: "./assets/sprites/gear/hat_pirate_back.png?v=19",
      rigPts: { kind: "head2", p1: [0.24, 0.72], p2: [0.81, 0.65], s: 1.08 },
      fit: { dx: 0, dy: 5, dr: 4, s: 1.0 }
    },
    {
      id: "hat_chef",
      slot: "head",
      name: "마스터 셰프 모자",
      icon: "👨‍🍳",
      rarity: "common",
      condText: "퀘스트 44개 완료",
      target: 44,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_chef.png?v=57",
      rigPts: { kind: "head2", p1: [0.24, 0.84], p2: [0.76, 0.84], s: 0.88 },
      fit: { dx: 0, dy: -2, dr: -2, s: 1.0 }
    },
    {
      id: "hat_detective",
      slot: "head",
      name: "명탐정 모자",
      icon: "🕵️",
      rarity: "common",
      condText: "퀘스트 50개 완료",
      target: 50,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_detective.png",
      rigPts: { kind: "head2", p1: [0.20, 0.70], p2: [0.78, 0.66], s: 0.98 },
      fit: { dx: 1, dy: -5, dr: -10, s: 1.0 }
    },
    {
      id: "hat_wizard",
      slot: "head",
      name: "별빛 마법사 모자",
      icon: "🧙",
      rarity: "rare",
      condText: "공룡 도감 4마리 수집",
      target: 4,
      metric: s => s.unlockedDinos.length,
      sprite: "./assets/sprites/gear/hat_wizard.png?v=22",
      backSprite: "./assets/sprites/gear/hat_wizard_back.png?v=22",
      thumbSprite: "./assets/sprites/gear/hat_wizard_thumb.png?v=22",
      rigPts: { kind: "head2", p1: [0.28, 0.72], p2: [0.76, 0.66], s: 0.96 },
      fit: { dx: 4, dy: -3, dr: -2, s: 1.0 }
    },
    {
      id: "hat_cowboy",
      slot: "head",
      name: "황야의 카우보이 모자",
      icon: "🤠",
      rarity: "common",
      condText: "퀘스트 72개 완료",
      target: 72,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_cowboy.png?v=57",
      rigPts: { kind: "head2", p1: [0.24, 0.68], p2: [0.80, 0.60], s: 1.08 },
      fit: { dx: 0, dy: -2, dr: -4, s: 1.0 }
    },
    {
      id: "hat_santa",
      slot: "head",
      name: "겨울 산타 모자",
      icon: "🎅",
      rarity: "rare",
      condText: "일일 올클리어 14회 달성",
      target: 14,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hat_santa.png?v=19",
      backSprite: "./assets/sprites/gear/hat_santa_back.png?v=19",
      thumbSprite: "./assets/sprites/gear/hat_santa_thumb.png?v=19",
      rigPts: { kind: "head2", p1: [0.33, 0.66], p2: [0.88, 0.52], s: 1.08 },
      fit: { dx: 0, dy: 2, dr: 6, s: 1.0 }
    },
    {
      id: "hat_knight",
      slot: "head",
      name: "기사 강철 투구",
      icon: "🛡️",
      rarity: "rare",
      condText: "퀘스트 84개 완료",
      target: 84,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_knight.png?v=19",
      backSprite: "./assets/sprites/gear/hat_knight_back.png?v=19",
      thumbSprite: "./assets/sprites/gear/hat_knight_thumb.png?v=19",
      rigPts: { kind: "head2", p1: [0.43, 0.56], p2: [0.87, 0.46], s: 1.24 },
      fit: { dx: 3, dy: 2, dr: 2, s: 1.0 }
    },
    {
      id: "hat_headphones",
      slot: "head",
      name: "네온 DJ 헤드셋",
      icon: "🎧",
      rarity: "rare",
      condText: "퀘스트 105개 완료",
      target: 105,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_headphones.png?v=57",
      backSprite: "./assets/sprites/gear/hat_headphones_back.png?v=57",
      thumbSprite: "./assets/sprites/gear/hat_headphones_thumb.png?v=57",
      rigPts: { kind: "head2", p1: [0.22, 0.44], p2: [0.80, 0.38], s: 1.08 },
      fit: { dx: -3, dy: 5, dr: 2, s: 1.02 }
    },
    {
      id: "hat_beret",
      slot: "head",
      name: "특수부대 레드 베레모",
      icon: "🎖️",
      rarity: "rare",
      condText: "퀘스트 118개 완료",
      target: 118,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hat_beret.png?v=57",
      rigPts: { kind: "head2", p1: [0.20, 0.72], p2: [0.82, 0.62], s: 1.02 },
      fit: { dx: -2, dy: -2, dr: -4, s: 1.0 }
    },
    {
      id: "hat_samurai",
      slot: "head",
      name: "사무라이 황금 투구",
      icon: "⚔️",
      rarity: "rare",
      condText: "14일 연속 올클리어 (또는 퀘스트 140개)",
      target: 14,
      metric: (s, st) => (s.totalQuestsClaimed >= 140 ? 14 : Math.max(s.bestStreak, st)),
      sprite: "./assets/sprites/gear/hat_samurai.png?v=22",
      backSprite: "./assets/sprites/gear/hat_samurai_back.png?v=22",
      thumbSprite: "./assets/sprites/gear/hat_samurai_thumb.png?v=22",
      rigPts: { kind: "head2", p1: [0.27, 0.59], p2: [0.85, 0.57], s: 1.18 },
      fit: { dx: 1, dy: 1, dr: 2, s: 1.0 }
    },
    {
      id: "hat_pharaoh",
      slot: "head",
      name: "황금 파라오 두건",
      icon: "🏺",
      rarity: "rare",
      condText: "퀘스트 165개 완료 (또는 주간 보스 4회)",
      target: 165,
      metric: s => ((s.totalBossDefeats || 0) >= 4 ? 165 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/gear/hat_pharaoh.png?v=57",
      backSprite: "./assets/sprites/gear/hat_pharaoh_back.png?v=57",
      thumbSprite: "./assets/sprites/gear/hat_pharaoh_thumb.png?v=57",
      rigPts: { kind: "head2", p1: [0.28, 0.50], p2: [0.74, 0.50], s: 1.04 },
      fit: { dx: 0, dy: 1, dr: 2, s: 1.0 }
    },
    {
      id: "hat_astronaut",
      slot: "head",
      name: "우주비행사 헬멧",
      icon: "👨‍🚀",
      rarity: "legendary",
      condText: "공룡 도감 9마리 수집 (또는 퀘스트 185개)",
      target: 9,
      metric: s => (s.totalQuestsClaimed >= 185 ? 9 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/hat_astronaut.png",
      backSprite: "./assets/sprites/gear/hat_astronaut_back.png",
      rigPts: { kind: "head2", p1: [0.24, 0.44], p2: [0.84, 0.44], s: 1.28 },
      fit: { dx: 4, dy: 15, dr: 0, s: 1.0 }
    },
    {
      id: "hat_crown",
      slot: "head",
      name: "전설의 황금 왕관",
      icon: "👑",
      rarity: "legendary",
      condText: "21일 연속 올클리어 (또는 퀘스트 210개)",
      target: 21,
      metric: (s, st) => (s.totalQuestsClaimed >= 210 ? 21 : Math.max(s.bestStreak, st)),
      sprite: "./assets/sprites/gear/hat_crown.png",
      rigPts: { kind: "head2", p1: [0.165, 0.785], p2: [0.855, 0.785], s: 0.64 },
      fit: { dx: -2, dy: -4, dr: -6, s: 1.0 }
    },
    {
      id: "hat_ice_crown",
      slot: "head",
      name: "서리 얼음 수정 왕관",
      icon: "❄️",
      rarity: "legendary",
      condText: "일일 올클리어 45회 (또는 주간 보스 6회)",
      target: 45,
      metric: s => ((s.totalBossDefeats || 0) >= 6 ? 45 : s.totalAllClears),
      sprite: "./assets/sprites/gear/hat_ice_crown.png?v=57",
      rigPts: { kind: "head2", p1: [0.18, 0.68], p2: [0.82, 0.66], s: 0.90 },
      fit: { dx: 0, dy: -2, dr: -2, s: 1.0 }
    },
    {
      id: "hat_mecha_helm",
      slot: "head",
      name: "사이버 메카 헬멧",
      icon: "🤖",
      rarity: "legendary",
      condText: "퀘스트 240개 완료 (또는 주간 보스 7회)",
      target: 240,
      metric: s => ((s.totalBossDefeats || 0) >= 7 ? 240 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/gear/hat_mecha_helm.png?v=57",
      rigPts: { kind: "head2", p1: [0.20, 0.44], p2: [0.82, 0.44], s: 1.30 },
      fit: { dx: 4, dy: 14, dr: 0, s: 1.0 }
    },
    {
      id: "hat_halo",
      slot: "head",
      name: "천공의 황금 링",
      icon: "👼",
      rarity: "legendary",
      condText: "일일 올클리어 60회 (또는 퀘스트 270개)",
      target: 60,
      metric: s => (s.totalQuestsClaimed >= 270 ? 60 : s.totalAllClears),
      sprite: "./assets/sprites/gear/hat_halo.png?v=57",
      rigPts: { kind: "head2", p1: [0.20, 0.62], p2: [0.80, 0.46], s: 0.86 },
      fit: { dx: -2, dy: -22, dr: -8, s: 1.0 }
    },

    /* ===================== FACE (얼굴 · 16종) ===================== */
    {
      id: "face_goggles",
      slot: "face",
      name: "쥬라기 탐험 고글",
      icon: "🥽",
      rarity: "common",
      condText: "퀘스트 4개 완료",
      target: 4,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_goggles.png",
      rigPts: { kind: "face2", p1: [0.51, 0.55], p2: [0.82, 0.48], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_eyepatch",
      slot: "face",
      name: "해적 선장 안대",
      icon: "🏴‍☠️",
      rarity: "common",
      condText: "퀘스트 14개 완료",
      target: 14,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_eyepatch.png?v=22",
      thumbBackSprite: "./assets/sprites/gear/face_eyepatch_back.png?v=22",
      rigPts: { kind: "eye1", p1: [0.45, 0.62], span: 0.42, s: 1.04 },
      fit: { dx: 0, dy: 0, dr: -16, s: 1.0 }
    },
    {
      id: "face_shades",
      slot: "face",
      name: "쿨 선글라스",
      icon: "🕶️",
      rarity: "common",
      condText: "퀘스트 24개 완료",
      target: 24,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_shades.png?v=22",
      thumbBackSprite: "./assets/sprites/gear/face_shades_back.png?v=22",
      rigPts: { kind: "face2", p1: [0.51, 0.56], p2: [0.81, 0.50], s: 0.96 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_flame_shades",
      slot: "face",
      name: "번개 스포츠 고글",
      icon: "⚡",
      rarity: "common",
      condText: "퀘스트 28개 완료",
      target: 28,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_flame_shades.png?v=57",
      thumbBackSprite: "./assets/sprites/gear/face_flame_shades_back.png?v=57",
      rigPts: { kind: "face2", p1: [0.52, 0.55], p2: [0.82, 0.49], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_round_glasses",
      slot: "face",
      name: "천재 박사 동글이 안경",
      icon: "👓",
      rarity: "common",
      condText: "퀘스트 32개 완료",
      target: 32,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_round_glasses.png?v=57",
      thumbBackSprite: "./assets/sprites/gear/face_round_glasses_back.png?v=57",
      rigPts: { kind: "face2", p1: [0.49, 0.56], p2: [0.81, 0.50], s: 0.96 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_star_shades",
      slot: "face",
      name: "슈퍼스타 별 선글라스",
      icon: "⭐",
      rarity: "common",
      condText: "일일 올클리어 8회 달성",
      target: 8,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/face_star_shades.png?v=22",
      thumbBackSprite: "./assets/sprites/gear/face_star_shades_back.png?v=22",
      rigPts: { kind: "face2", p1: [0.49, 0.55], p2: [0.81, 0.48], s: 0.96 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_chef_glasses",
      slot: "face",
      name: "셰프 콧수염 안경",
      icon: "🥸",
      rarity: "common",
      condText: "일일 올클리어 10회 달성",
      target: 10,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/face_chef_glasses.png?v=57",
      thumbBackSprite: "./assets/sprites/gear/face_chef_glasses_back.png?v=57",
      rigPts: { kind: "face2", p1: [0.46, 0.46], p2: [0.78, 0.43], s: 0.94 },
      fit: { dx: 0, dy: 1, dr: 0, s: 1.0 }
    },
    {
      id: "face_monocle",
      slot: "face",
      name: "황금 탐정 단안경",
      icon: "🧐",
      rarity: "rare",
      condText: "일일 올클리어 12회 달성",
      target: 12,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/face_monocle.png?v=57",
      rigPts: { kind: "eye1", p1: [0.58, 0.38], span: 0.48, s: 0.96 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_heart_shades",
      slot: "face",
      name: "러블리 하트 선글라스",
      icon: "💖",
      rarity: "common",
      condText: "퀘스트 54개 완료",
      target: 54,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_heart_shades.png?v=57",
      thumbBackSprite: "./assets/sprites/gear/face_heart_shades_back.png?v=57",
      rigPts: { kind: "face2", p1: [0.46, 0.56], p2: [0.79, 0.49], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_mask",
      slot: "face",
      name: "히어로 레드 마스크",
      icon: "🦸",
      rarity: "rare",
      condText: "퀘스트 66개 완료",
      target: 66,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_mask.png",
      thumbBackSprite: "./assets/sprites/gear/face_mask_back.png",
      rigPts: { kind: "face2", p1: [0.48, 0.59], p2: [0.80, 0.56], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_scouter",
      slot: "face",
      name: "전투력 스카우터",
      icon: "🔮",
      rarity: "rare",
      condText: "퀘스트 80개 완료",
      target: 80,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_scouter.png",
      rigPts: { kind: "eye1", p1: [0.57, 0.58], span: 0.36, s: 0.94 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_visor",
      slot: "face",
      name: "사이버 레이저 바이저",
      icon: "⚡",
      rarity: "legendary",
      condText: "공룡 도감 6마리 수집",
      target: 6,
      metric: s => s.unlockedDinos.length,
      sprite: "./assets/sprites/gear/face_visor.png?v=22",
      rigPts: { kind: "face2", p1: [0.40, 0.60], p2: [0.68, 0.55], s: 0.92 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_nvg",
      slot: "face",
      name: "특수부대 야간 투시경",
      icon: "🔭",
      rarity: "rare",
      condText: "퀘스트 100개 완료 (또는 공룡 7마리)",
      target: 100,
      metric: s => (s.unlockedDinos.length >= 7 ? 100 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/gear/face_nvg.png?v=21",
      thumbBackSprite: "./assets/sprites/gear/face_nvg_back.png?v=21",
      rigPts: { kind: "face2", p1: [0.58, 0.62], p2: [0.85, 0.55], s: 0.92 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_pixel_shades",
      slot: "face",
      name: "8비트 픽셀 선글라스",
      icon: "👾",
      rarity: "rare",
      condText: "퀘스트 125개 완료",
      target: 125,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/face_pixel_shades.png?v=57",
      thumbBackSprite: "./assets/sprites/gear/face_pixel_shades_back.png?v=57",
      rigPts: { kind: "face2", p1: [0.47, 0.57], p2: [0.80, 0.50], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_snorkel",
      slot: "face",
      name: "심해 잠수 마스크",
      icon: "🤿",
      rarity: "rare",
      condText: "공룡 도감 7마리 수집 (또는 퀘스트 132개)",
      target: 7,
      metric: s => (s.totalQuestsClaimed >= 132 ? 7 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/face_snorkel.png?v=57",
      rigPts: { kind: "face2", p1: [0.52, 0.55], p2: [0.80, 0.51], s: 1.02 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "face_samurai_mask",
      slot: "face",
      name: "붉은 사무라이 가면",
      icon: "👹",
      rarity: "rare",
      condText: "일일 올클리어 34회 달성",
      target: 34,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/face_samurai_mask.png?v=57",
      rigPts: { kind: "face2", p1: [0.46, 0.56], p2: [0.81, 0.52], s: 1.06 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },

    /* ===================== BACK (등·날개 · 13종) ===================== */
    {
      id: "back_pack",
      slot: "back",
      name: "화석 탐험 배낭",
      icon: "🎒",
      rarity: "common",
      condText: "일일 올클리어 3회 달성",
      target: 3,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/back_pack.png?v=19",
      rigPts: { kind: "pack", contact: [0.80, 0.56], s: 1.0 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0 }
    },
    {
      id: "back_treasure",
      slot: "back",
      name: "보물상자 배낭",
      icon: "💰",
      rarity: "common",
      condText: "선물 상점 2회 교환 (또는 퀘스트 46개)",
      target: 2,
      metric: s => (s.totalQuestsClaimed >= 46 ? 2 : s.redeemHistory.length),
      sprite: "./assets/sprites/gear/back_treasure.png?v=22",
      rigPts: { kind: "pack", contact: [0.78, 0.58], s: 1.02 },
      fit: { dx: 0, dy: 0, dr: -12, s: 1.0 }
    },
    {
      id: "back_cape",
      slot: "back",
      name: "붉은 용사 망토",
      icon: "🦸",
      rarity: "rare",
      condText: "퀘스트 48개 완료",
      target: 48,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/back_cape.png?v=19",
      backSprite: "./assets/sprites/gear/back_cape_back.png?v=19",
      rigPts: { kind: "cape", clasp: [0.76, 0.24], s: 1.0 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "back_viking_shield",
      slot: "back",
      name: "바이킹 룬 원형 방패",
      icon: "🛡️",
      rarity: "rare",
      condText: "퀘스트 58개 완료",
      target: 58,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/back_viking_shield.png?v=57",
      rigPts: { kind: "pack", contact: [0.78, 0.54], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: -10, s: 1.0 }
    },
    {
      id: "back_swords",
      slot: "back",
      name: "닌자 쌍검 집",
      icon: "🥷",
      rarity: "rare",
      condText: "퀘스트 68개 완료",
      target: 68,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/back_swords.png",
      rigPts: { kind: "pack", contact: [0.54, 0.62], s: 1.24 },
      fit: { dx: 0, dy: 0, dr: -36, s: 1.0 }
    },
    {
      id: "back_gift_sack",
      slot: "back",
      name: "산타의 선물 보따리",
      icon: "🎁",
      rarity: "rare",
      condText: "선물 상점 4회 교환 (또는 퀘스트 92개)",
      target: 4,
      metric: s => (s.totalQuestsClaimed >= 92 ? 4 : s.redeemHistory.length),
      sprite: "./assets/sprites/gear/back_gift_sack.png?v=57",
      rigPts: { kind: "pack", contact: [0.80, 0.56], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: -6, s: 1.0 }
    },
    {
      id: "back_jetpack",
      slot: "back",
      name: "터보 로켓 제트팩",
      icon: "🔥",
      rarity: "rare",
      condText: "일일 올클리어 22회 달성",
      target: 22,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/back_jetpack.png",
      rigPts: { kind: "pack", contact: [0.72, 0.56], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: -22, s: 1.0 }
    },
    {
      id: "back_tactical_pack",
      slot: "back",
      name: "특수작전 통신 배낭",
      icon: "📻",
      rarity: "rare",
      condText: "일일 올클리어 28회 달성",
      target: 28,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/back_tactical_pack.png?v=57",
      rigPts: { kind: "pack", contact: [0.80, 0.56], s: 1.02 },
      fit: { dx: 0, dy: 0, dr: -4, s: 1.0 }
    },
    {
      id: "back_scuba",
      slot: "back",
      name: "트윈 스쿠버 산소통",
      icon: "🫧",
      rarity: "rare",
      condText: "일일 올클리어 32회 달성",
      target: 32,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/back_scuba.png?v=57",
      rigPts: { kind: "pack", contact: [0.78, 0.56], s: 1.02 },
      fit: { dx: 0, dy: 0, dr: -14, s: 1.0 }
    },
    {
      id: "back_ice_wings",
      slot: "back",
      name: "서리 크리스탈 날개",
      icon: "❄️",
      rarity: "legendary",
      condText: "18일 연속 올클리어 (또는 퀘스트 200개)",
      target: 18,
      metric: (s, st) => (s.totalQuestsClaimed >= 200 ? 18 : Math.max(s.bestStreak, st)),
      sprite: "./assets/sprites/gear/back_ice_wings.png?v=57",
      backSprite: "./assets/sprites/gear/back_ice_wings_back.png?v=57",
      rigPts: { kind: "wing", root: [0.46, 0.72], s: 1.28 },
      fit: { dx: 4, dy: -4, dr: 0, s: 1.04, front: true }
    },
    {
      id: "back_wings",
      slot: "back",
      name: "황금 번개 날개",
      icon: "⚡",
      rarity: "legendary",
      condText: "공룡 도감 10마리 수집 (또는 21일 연속)",
      target: 10,
      metric: (s, st) => (Math.max(s.bestStreak, st) >= 21 ? 10 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/back_wings.png?v=25",
      rigPts: { kind: "wing", root: [0.80, 0.78], s: 1.12 },
      fit: { dx: -7, dy: -4, dr: -4, s: 1.0 }
    },
    {
      id: "back_mecha_wings",
      slot: "back",
      name: "메카 플라즈마 날개",
      icon: "🚀",
      rarity: "legendary",
      condText: "공룡 도감 11마리 수집 (또는 퀘스트 250개)",
      target: 11,
      metric: s => (s.totalQuestsClaimed >= 250 ? 11 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/back_mecha_wings.png?v=57",
      backSprite: "./assets/sprites/gear/back_mecha_wings_back.png?v=57",
      rigPts: { kind: "wing", root: [0.46, 0.66], s: 1.26 },
      fit: { dx: 4, dy: -4, dr: 0, s: 1.04, front: true }
    },
    {
      id: "back_dragon_wings",
      slot: "back",
      name: "드래곤 불꽃 날개",
      icon: "🐉",
      rarity: "legendary",
      condText: "일일 올클리어 56회 (또는 공룡 12마리)",
      target: 56,
      metric: s => (s.unlockedDinos.length >= 12 ? 56 : s.totalAllClears),
      sprite: "./assets/sprites/gear/back_dragon_wings.png?v=22",
      backSprite: "./assets/sprites/gear/back_dragon_wings_back.png?v=22",
      rigPts: { kind: "wing", root: [0.50, 0.62], s: 1.18 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },

    /* ===================== HAND (손·무기 · 14종) ===================== */
    {
      id: "hand_hammer",
      slot: "hand",
      name: "황금 화석 탐험 망치",
      icon: "🔨",
      rarity: "common",
      condText: "퀘스트 20개 완료",
      target: 20,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hand_hammer.png",
      rigPts: { kind: "hand", grip: [0.28, 0.74], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "back_shield",
      slot: "hand",
      name: "황금 기사 방패",
      icon: "🛡️",
      rarity: "common",
      condText: "일일 올클리어 9회 달성",
      target: 9,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/back_shield.png",
      rigPts: { kind: "shield" },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, sx: 0.86, front: true }
    },
    {
      id: "hand_fryingpan",
      slot: "hand",
      name: "황금 셰프 프라이팬",
      icon: "🍳",
      rarity: "common",
      condText: "퀘스트 52개 완료",
      target: 52,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hand_fryingpan.png?v=57",
      rigPts: { kind: "hand", grip: [0.22, 0.78], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_magnifier",
      slot: "hand",
      name: "진실의 황금 돋보기",
      icon: "🔍",
      rarity: "common",
      condText: "퀘스트 62개 완료",
      target: 62,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hand_magnifier.png?v=57",
      rigPts: { kind: "hand", grip: [0.26, 0.74], s: 0.96 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_viking_axe",
      slot: "hand",
      name: "바이킹 쌍날 전투도끼",
      icon: "🪓",
      rarity: "rare",
      condText: "일일 올클리어 15회 달성",
      target: 15,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hand_viking_axe.png?v=57",
      rigPts: { kind: "hand", grip: [0.28, 0.72], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_staff",
      slot: "hand",
      name: "별빛 마법 지팡이",
      icon: "🪄",
      rarity: "rare",
      condText: "공룡 도감 5마리 수집 (또는 퀘스트 76개)",
      target: 5,
      metric: s => (s.totalQuestsClaimed >= 76 ? 5 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/hand_staff.png",
      rigPts: { kind: "hand", grip: [0.32, 0.68], s: 1.04 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_candycane",
      slot: "hand",
      name: "마법 지팡이 사탕",
      icon: "🍬",
      rarity: "rare",
      condText: "일일 올클리어 19회 달성",
      target: 19,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hand_candycane.png?v=57",
      rigPts: { kind: "hand", grip: [0.34, 0.74], s: 0.98 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_guitar",
      slot: "hand",
      name: "번개 일렉트릭 기타",
      icon: "🎸",
      rarity: "rare",
      condText: "일일 올클리어 25회 달성",
      target: 25,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hand_guitar.png?v=57",
      rigPts: { kind: "hand", grip: [0.42, 0.62], s: 1.12 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_trident",
      slot: "hand",
      name: "포세이돈 황금 삼지창",
      icon: "🔱",
      rarity: "rare",
      condText: "공룡 도감 8마리 수집 (또는 퀘스트 148개)",
      target: 8,
      metric: s => (s.totalQuestsClaimed >= 148 ? 8 : s.unlockedDinos.length),
      sprite: "./assets/sprites/gear/hand_trident.png?v=57",
      rigPts: { kind: "hand", grip: [0.28, 0.74], s: 1.14 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_katana",
      slot: "hand",
      name: "천둥의 명검 카타나",
      icon: "⚔️",
      rarity: "rare",
      condText: "퀘스트 156개 완료",
      target: 156,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hand_katana.png?v=57",
      rigPts: { kind: "hand", grip: [0.24, 0.76], s: 1.12 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_sword",
      slot: "hand",
      name: "용사의 크리스탈 대검",
      icon: "⚔️",
      rarity: "legendary",
      condText: "퀘스트 172개 완료 (또는 15일 연속)",
      target: 172,
      metric: (s, st) => (Math.max(s.bestStreak, st) >= 15 ? 172 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/gear/hand_sword.png",
      rigPts: { kind: "hand", grip: [0.22, 0.78], s: 1.06 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_ankh_scepter",
      slot: "hand",
      name: "태양신 파라오 홀",
      icon: "☀️",
      rarity: "legendary",
      condText: "일일 올클리어 38회 달성",
      target: 38,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hand_ankh_scepter.png?v=57",
      rigPts: { kind: "hand", grip: [0.28, 0.74], s: 1.08 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_ice_spear",
      slot: "hand",
      name: "빙하 수정 창",
      icon: "❄️",
      rarity: "legendary",
      condText: "퀘스트 220개 완료",
      target: 220,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/gear/hand_ice_spear.png?v=57",
      rigPts: { kind: "hand", grip: [0.28, 0.74], s: 1.12 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },
    {
      id: "hand_laser_blade",
      slot: "hand",
      name: "플라즈마 에너지 검",
      icon: "⚡",
      rarity: "legendary",
      condText: "일일 올클리어 52회 달성",
      target: 52,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/gear/hand_laser_blade.png?v=57",
      rigPts: { kind: "hand", grip: [0.22, 0.78], s: 1.08 },
      fit: { dx: 0, dy: 0, dr: 0, s: 1.0, front: true }
    },

    /* ===================== AURA (특수 오라 · 12종) ===================== */
    {
      id: "aura_emerald",
      slot: "aura",
      name: "정글 에메랄드 리프 오라",
      icon: "🍃",
      rarity: "common",
      condText: "퀘스트 26개 완료",
      target: 26,
      metric: s => s.totalQuestsClaimed,
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="108" r="76" fill="url(#dq-aura-emerald)"/>
          <circle cx="100" cy="108" r="66" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="10 10" opacity="0.58"/>
          <path d="M36 74 Q46 56 58 68 Q46 80 36 74 Z" fill="#4ade80" opacity="0.86"/>
          <path d="M164 60 Q152 46 144 60 Q156 70 164 60 Z" fill="#34d399" opacity="0.85"/>
          <path d="M156 144 Q168 130 174 142 Q162 152 156 144 Z" fill="#a7f3d0" opacity="0.82"/>
          <circle cx="48" cy="142" r="3" fill="#bbf7d0" opacity="0.85"/>
        </g>`
    },
    {
      id: "aura_flame",
      slot: "aura",
      name: "화산 불꽃 오라",
      icon: "🔥",
      rarity: "rare",
      condText: "7일 연속 올클리어 달성",
      target: 7,
      metric: (s, st) => Math.max(s.bestStreak, st),
      svg: `
        <g class="sd-aura-pulse">
          <circle cx="100" cy="112" r="78" fill="url(#dq-aura-fire)"/>
          <path d="M36 160 Q28 122 48 96 Q44 126 56 138 Q60 98 84 68 Q78 106 94 118" fill="#fb923c" opacity="0.45"/>
          <path d="M166 158 Q174 120 154 92 Q158 122 144 136" fill="#f97316" opacity="0.45"/>
          <circle cx="44" cy="72" r="3.5" fill="#fef08a" opacity="0.85"/>
          <circle cx="164" cy="64" r="3" fill="#fb923c" opacity="0.85"/>
        </g>`
    },
    {
      id: "aura_crimson",
      slot: "aura",
      name: "스피드 불꽃 질주 오라",
      icon: "☄️",
      rarity: "common",
      condText: "일일 올클리어 8회 달성",
      target: 8,
      metric: s => s.totalAllClears,
      svg: `
        <g class="sd-aura-pulse">
          <circle cx="100" cy="108" r="78" fill="url(#dq-aura-crimson)"/>
          <path d="M24 90 L56 80 L48 94 L72 90" fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round" opacity="0.82"/>
          <path d="M178 72 L144 82 L154 94 L132 98" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round" opacity="0.86"/>
          <path d="M30 144 L62 132" fill="none" stroke="#fda4af" stroke-width="2.6" stroke-linecap="round" opacity="0.78"/>
          <circle cx="166" cy="134" r="4" fill="#fde047" opacity="0.9"/>
        </g>`
    },
    {
      id: "aura_sandstorm",
      slot: "aura",
      name: "황금 모래폭풍 오라",
      icon: "🏜️",
      rarity: "rare",
      condText: "일일 올클리어 17회 달성",
      target: 17,
      metric: s => s.totalAllClears,
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="108" r="78" fill="url(#dq-aura-sand)"/>
          <ellipse cx="100" cy="120" rx="74" ry="26" fill="none" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="16 10" opacity="0.72"/>
          <ellipse cx="100" cy="96" rx="64" ry="22" transform="rotate(-14 100 96)" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="12 10" opacity="0.62"/>
          <polygon points="40,62 45,52 50,62 45,67" fill="#fbbf24" opacity="0.88"/>
          <polygon points="156,56 160,48 164,56 160,60" fill="#fef08a" opacity="0.85"/>
          <circle cx="162" cy="142" r="3" fill="#f59e0b" opacity="0.85"/>
        </g>`
    },
    {
      id: "aura_frost",
      slot: "aura",
      name: "빙하 눈꽃 오라",
      icon: "❄️",
      rarity: "rare",
      condText: "일일 올클리어 21회 달성",
      target: 21,
      metric: s => s.totalAllClears,
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="78" fill="url(#dq-aura-frost)"/>
          <circle cx="100" cy="106" r="68" fill="none" stroke="#bae6fd" stroke-width="2" stroke-dasharray="4 10" opacity="0.65"/>
          <path d="M36 62 L44 62 M40 58 L40 66 M37 59 L43 65 M43 59 L37 65" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M156 50 L166 50 M161 45 L161 55 M157.5 46.5 L164.5 53.5 M164.5 46.5 L157.5 53.5" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M154 148 L162 148 M158 144 L158 152" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/>
          <polygon points="48,144 53,134 58,144 53,154" fill="#38bdf8" opacity="0.72"/>
        </g>`
    },
    {
      id: "aura_galaxy",
      slot: "aura",
      name: "은하수 코스믹 오라",
      icon: "🌌",
      rarity: "rare",
      condText: "공룡 도감 6마리 수집 (또는 퀘스트 88개)",
      target: 6,
      metric: s => (s.totalQuestsClaimed >= 88 ? 6 : s.unlockedDinos.length),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="80" fill="url(#dq-aura-galaxy)"/>
          <ellipse cx="100" cy="106" rx="76" ry="30" transform="rotate(-24 100 106)" fill="none" stroke="#c084fc" stroke-width="2.4" stroke-dasharray="14 8" opacity="0.65"/>
          <circle cx="38" cy="72" r="5" fill="#c084fc" opacity="0.88"/>
          <circle cx="164" cy="130" r="6" fill="#38bdf8" opacity="0.85"/>
          <circle cx="152" cy="48" r="2.8" fill="#fef08a"/>
          <circle cx="54" cy="152" r="2.5" fill="#f472b6"/>
        </g>`
    },
    {
      id: "aura_bolt",
      slot: "aura",
      name: "썬더 번개 스파크",
      icon: "⚡",
      rarity: "rare",
      condText: "12일 연속 올클리어 (또는 올클리어 24회)",
      target: 12,
      metric: (s, st) => (s.totalAllClears >= 24 ? 12 : Math.max(s.bestStreak, st)),
      svg: `
        <g class="sd-aura-pulse">
          <circle cx="100" cy="108" r="76" fill="url(#dq-aura-bolt)"/>
          <polyline points="34,54 52,78 40,84 58,112" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="168,48 148,76 162,82 142,114" fill="none" stroke="#fef08a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="46,158 64,142 58,134 74,122" fill="none" stroke="#bae6fd" stroke-width="2.6" stroke-linecap="round"/>
        </g>`
    },
    {
      id: "aura_cyber",
      slot: "aura",
      name: "사이버 네온 매트릭스",
      icon: "💠",
      rarity: "rare",
      condText: "일일 올클리어 30회 (또는 주간 보스 3회)",
      target: 30,
      metric: s => ((s.totalBossDefeats || 0) >= 3 ? 30 : s.totalAllClears),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="78" fill="url(#dq-aura-cyber)"/>
          <polygon points="100,32 164,69 164,143 100,180 36,143 36,69" fill="none" stroke="#22d3ee" stroke-width="2.4" stroke-dasharray="14 6" opacity="0.72"/>
          <rect x="34" y="50" width="9" height="9" rx="1.5" fill="#22d3ee" opacity="0.88"/>
          <rect x="158" y="44" width="8" height="8" rx="1.5" fill="#e879f9" opacity="0.86"/>
          <rect x="156" y="146" width="9" height="9" rx="1.5" fill="#38bdf8" opacity="0.84"/>
          <rect x="42" y="148" width="7" height="7" rx="1.5" fill="#a855f7" opacity="0.82"/>
        </g>`
    },
    {
      id: "aura_sakura",
      slot: "aura",
      name: "벚꽃 바람 오라",
      icon: "🌸",
      rarity: "rare",
      condText: "퀘스트 144개 완료 (또는 공룡 8마리)",
      target: 144,
      metric: s => (s.unlockedDinos.length >= 8 ? 144 : s.totalQuestsClaimed),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="78" fill="url(#dq-aura-sakura)"/>
          <circle cx="100" cy="106" r="68" fill="none" stroke="#f9a8d4" stroke-width="2" stroke-dasharray="8 12" opacity="0.62"/>
          <path d="M36 60 C40 48, 52 50, 48 62 C44 66, 38 66, 36 60 Z" fill="#f472b6" opacity="0.9"/>
          <path d="M158 50 C164 42, 174 48, 166 58 C162 60, 156 56, 158 50 Z" fill="#fbcfe8" opacity="0.9"/>
          <path d="M162 138 C168 130, 176 138, 168 146 C164 148, 158 144, 162 138 Z" fill="#f472b6" opacity="0.85"/>
          <path d="M40 144 C44 136, 54 140, 48 150 C44 152, 38 148, 40 144 Z" fill="#f9a8d4" opacity="0.88"/>
        </g>`
    },
    {
      id: "aura_celestial",
      slot: "aura",
      name: "천공의 성광 오라",
      icon: "🕊️",
      rarity: "legendary",
      condText: "25일 연속 올클리어 (또는 퀘스트 285개)",
      target: 25,
      metric: (s, st) => (s.totalQuestsClaimed >= 285 ? 25 : Math.max(s.bestStreak, st)),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="82" fill="url(#dq-aura-celestial)"/>
          <circle cx="100" cy="106" r="70" fill="none" stroke="#fef9c3" stroke-width="2.6" stroke-dasharray="20 8" opacity="0.78"/>
          <circle cx="100" cy="106" r="58" fill="none" stroke="#7dd3fc" stroke-width="1.6" stroke-dasharray="6 10" opacity="0.62"/>
          <path d="M34 50 L38 38 L42 50 L54 54 L42 58 L38 70 L34 58 L22 54 Z" fill="#fef9c3" opacity="0.95"/>
          <path d="M160 44 L163 34 L166 44 L176 47 L166 50 L163 60 L160 50 L150 47 Z" fill="#bae6fd" opacity="0.92"/>
          <path d="M162 142 L165 134 L168 142 L176 145 L168 148 L165 156 L162 148 L154 145 Z" fill="#fde047" opacity="0.9"/>
        </g>`
    },
    {
      id: "aura_star",
      slot: "aura",
      name: "전설의 황금 오라",
      icon: "✨",
      rarity: "legendary",
      condText: "퀘스트 300개 완료 (또는 일일 올클리어 66회)",
      target: 300,
      metric: s => (s.totalAllClears >= 66 ? 300 : s.totalQuestsClaimed),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="80" fill="url(#dq-aura-gold)"/>
          <circle cx="100" cy="106" r="72" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="10 8" opacity="0.55"/>
          <path d="M36 52 L40 42 L44 52 L54 56 L44 60 L40 70 L36 60 L26 56 Z" fill="#fef08a" opacity="0.9"/>
          <path d="M160 44 L163 36 L166 44 L174 47 L166 50 L163 58 L160 50 L152 47 Z" fill="#fbbf24" opacity="0.9"/>
          <path d="M168 134 L170 128 L172 134 L178 136 L172 138 L170 144 L168 138 L162 136 Z" fill="#38bdf8" opacity="0.85"/>
        </g>`
    },
    {
      id: "aura_rainbow",
      slot: "aura",
      name: "무지개 프리즘 오라",
      icon: "🌈",
      rarity: "legendary",
      condText: "퀘스트 330개 완료 (또는 일일 올클리어 75회)",
      target: 330,
      metric: s => (s.totalAllClears >= 75 ? 330 : s.totalQuestsClaimed),
      svg: `
        <g class="sd-aura-spin">
          <circle cx="100" cy="106" r="82" fill="url(#dq-aura-rainbow)"/>
          <circle cx="100" cy="106" r="72" fill="none" stroke="url(#dq-aura-prism-ring)" stroke-width="4.5" stroke-dasharray="18 8" opacity="0.82"/>
          <path d="M32 54 L36 44 L40 54 L50 58 L40 62 L36 72 L32 62 L22 58 Z" fill="#f472b6"/>
          <path d="M162 48 L165 40 L168 48 L176 51 L168 54 L165 62 L162 54 L154 51 Z" fill="#34d399"/>
          <path d="M158 144 L161 136 L164 144 L172 147 L164 150 L161 158 L158 150 L150 147 Z" fill="#fef08a"/>
        </g>`
    },

    /* ===================== STAGE (배경·무대 · 6종) ===================== */
    {
      id: "stage_jungle",
      slot: "stage",
      name: "쥬라기 비밀 정글",
      icon: "🌴",
      rarity: "common",
      condText: "퀘스트 6개 완료",
      target: 6,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/stages/stage_jungle.png",
      tint: "rgba(52, 211, 153, 0.32)"
    },
    {
      id: "stage_volcano",
      slot: "stage",
      name: "용암 화산 지대",
      icon: "🌋",
      rarity: "common",
      condText: "일일 올클리어 7회 달성",
      target: 7,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/stages/stage_volcano.png",
      tint: "rgba(249, 115, 22, 0.36)"
    },
    {
      id: "stage_glacier",
      slot: "stage",
      name: "오로라 빙하 설원",
      icon: "❄️",
      rarity: "rare",
      condText: "10일 연속 올클리어 달성",
      target: 10,
      metric: (s, st) => Math.max(s.bestStreak, st),
      sprite: "./assets/sprites/stages/stage_glacier.png",
      tint: "rgba(56, 189, 248, 0.34)"
    },
    {
      id: "stage_ocean",
      slot: "stage",
      name: "백악기 산호 심해",
      icon: "🌊",
      rarity: "rare",
      condText: "공룡 도감 6마리 수집",
      target: 6,
      metric: s => s.unlockedDinos.length,
      sprite: "./assets/sprites/stages/stage_ocean.png",
      tint: "rgba(45, 212, 191, 0.34)"
    },
    {
      id: "stage_space",
      slot: "stage",
      name: "은하수 우주 기지",
      icon: "🌌",
      rarity: "rare",
      condText: "주간 보스 3회 토벌 (또는 퀘스트 110개)",
      target: 3,
      metric: s => (s.totalQuestsClaimed >= 110 ? 3 : (s.totalBossDefeats || 0)),
      sprite: "./assets/sprites/stages/stage_space.png",
      tint: "rgba(168, 85, 247, 0.38)"
    },
    {
      id: "stage_temple",
      slot: "stage",
      name: "전설의 황금 신전",
      icon: "🏛️",
      rarity: "legendary",
      condText: "주간 보스 7회 토벌 (또는 퀘스트 230개)",
      target: 7,
      metric: s => (s.totalQuestsClaimed >= 230 ? 7 : (s.totalBossDefeats || 0)),
      sprite: "./assets/sprites/stages/stage_temple.png",
      tint: "rgba(251, 191, 36, 0.42)"
    },

    /* ===================== PET (미니 펫 · 동반자 · 7종) ===================== */
    {
      id: "pet_ptero",
      slot: "pet",
      name: "아기 익룡 피코",
      icon: "🪽",
      rarity: "common",
      condText: "일일 올클리어 4회 달성",
      target: 4,
      metric: s => s.totalAllClears,
      sprite: "./assets/sprites/pets/pet_ptero.png",
      glow: "rgba(45, 212, 191, 0.55)"
    },
    {
      id: "pet_egg",
      slot: "pet",
      name: "알껍질 아기 공룡",
      icon: "🥚",
      rarity: "common",
      condText: "퀘스트 34개 완료",
      target: 34,
      metric: s => s.totalQuestsClaimed,
      sprite: "./assets/sprites/pets/pet_egg.png",
      glow: "rgba(74, 222, 128, 0.55)"
    },
    {
      id: "pet_drone",
      slot: "pet",
      name: "미니 화석 드론",
      icon: "🤖",
      rarity: "rare",
      condText: "퀘스트 74개 완료 (또는 공룡 5마리)",
      target: 74,
      metric: s => (s.unlockedDinos.length >= 5 ? 74 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/pets/pet_drone.png",
      glow: "rgba(56, 189, 248, 0.6)"
    },
    {
      id: "pet_flame",
      slot: "pet",
      name: "호박 불꽃 정령",
      icon: "🔥",
      rarity: "rare",
      condText: "14일 연속 올클리어 (또는 퀘스트 128개)",
      target: 14,
      metric: (s, st) => (s.totalQuestsClaimed >= 128 ? 14 : Math.max(s.bestStreak, st)),
      sprite: "./assets/sprites/pets/pet_flame.png",
      glow: "rgba(251, 146, 60, 0.65)"
    },
    {
      id: "pet_star",
      slot: "pet",
      name: "은하수 꼬마별",
      icon: "🌟",
      rarity: "rare",
      condText: "공룡 도감 8마리 수집 (또는 퀘스트 175개)",
      target: 8,
      metric: s => (s.totalQuestsClaimed >= 175 ? 8 : s.unlockedDinos.length),
      sprite: "./assets/sprites/pets/pet_star.png",
      glow: "rgba(192, 132, 252, 0.65)"
    },
    {
      id: "pet_dragon",
      slot: "pet",
      name: "황금 미니 드래곤",
      icon: "🐉",
      rarity: "legendary",
      condText: "퀘스트 245개 완료 (또는 공룡 11마리)",
      target: 245,
      metric: s => (s.unlockedDinos.length >= 11 ? 245 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/pets/pet_dragon.png",
      glow: "rgba(251, 191, 36, 0.72)"
    },
    {
      id: "pet_heukbaek",
      slot: "pet",
      name: "흑백 쌍검 무사",
      icon: "⚔️",
      rarity: "legendary",
      condText: "퀘스트 310개 완료 (또는 공룡 12마리 완성)",
      target: 310,
      metric: s => (s.unlockedDinos.length >= 12 ? 310 : s.totalQuestsClaimed),
      sprite: "./assets/sprites/pets/pet_heukbaek.png",
      glow: "rgba(226, 232, 240, 0.85)",
      speeches: [
        "백의 빛과 흑의 그림자! 흑백 쌍검 무사와 함께라면 천하무적이야! ⚔️",
        "흑백 쌍검 무사가 두 자루 검으로 오늘 숙제를 완벽하게 수호하고 있어! ☯️",
        "전설의 흑백 쌍검 무사 출격! 어떤 어려운 미션도 단칼에 클리어하자! ✨"
      ]
    },
    {
      id: "pet_snowman",
      slot: "pet",
      name: "크리스마스 꼬마 눈사람",
      icon: "☃️",
      rarity: "legendary",
      condText: "🎄 크리스마스 특별 선물 상자에서 획득",
      target: 999999,
      metric: () => 0,
      sprite: "./assets/sprites/pets/pet_snowman.png",
      glow: "rgba(186, 230, 253, 0.88)",
      speeches: [
        "메리 크리스마스! ☃️ 꼬마 눈사람이 별 지팡이로 오늘 숙제를 응원할게! ✨",
        "하얀 눈이 펄펄~ 지섭이와 함께라면 겨울 탐험도 따뜻하고 신나! ❄️",
        "반짝반짝 별 마법 뿅! 오늘도 멋지게 올클리어하고 선물 받자! 🎄"
      ]
    }
  ];

  /* ===================== EQUIPMENT SETS (장비 세트 효과 · 24종 · 순수 꾸미기) ===================== */
  const SETS = [
    {
      id: "set_explorer",
      name: "쥬라기 탐험대",
      shortName: "탐험대",
      icon: "🧭",
      color: "#34d399",
      glow: "rgba(52, 211, 153, 0.52)",
      items: ["hat_explorer", "face_goggles", "back_pack"],
      speeches: [
        "탐험 장비 풀세팅 완료! 오늘 숙제 정글도 씩씩하게 돌파하자! 🧭",
        "나침반 확인 끝! 지섭 탐험가, 오늘의 보물을 찾으러 출동! 🎒",
        "고글 쓰고 준비 완료~ 어떤 어려운 문제도 다 찾아낼 수 있어! 🥽"
      ]
    },
    {
      id: "set_fossil_doc",
      name: "공룡 화석 박사",
      shortName: "화석 박사",
      icon: "🦴",
      color: "#fbbf24",
      glow: "rgba(251, 191, 36, 0.52)",
      items: ["hat_explorer", "face_round_glasses", "hand_hammer"],
      speeches: [
        "똑똑한 공룡 박사 변신 완료! 오늘 숙제 속에 숨은 지식 화석을 발굴하자! 🦴",
        "동글이 안경 반짝! 황금 망치로 어려운 문제를 톡톡 풀어볼까? 🔨",
        "지섭 박사님 연구실 오픈! 오늘 공부도 100점 완벽 분석이다! 👓"
      ]
    },
    {
      id: "set_sports",
      name: "번개 스포츠 챔피언",
      shortName: "스포츠 스타",
      icon: "⚡",
      color: "#f43f5e",
      glow: "rgba(244, 63, 94, 0.54)",
      items: ["hat_cap", "face_flame_shades", "aura_crimson"],
      speeches: [
        "번개 캡 장착! 오늘 숙제도 운동 경기처럼 신나게 골인하자! 🧢",
        "스피드 고글 ON! 지섭 챔피언의 초고속 집중력이 폭발한다! ⚡",
        "준비~ 땅! 오늘의 퀘스트 트랙을 신기록으로 완주해 보자! 🏁"
      ]
    },
    {
      id: "set_pirate",
      name: "대해적 선장",
      shortName: "대해적",
      icon: "🏴‍☠️",
      color: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.56)",
      items: ["hat_pirate", "face_eyepatch", "back_treasure"],
      speeches: [
        "요호호! 오늘 숙제 보물상자도 싹쓸이해 볼까, 선원 지섭! 🏴‍☠️",
        "황금 보물이 가득한 섬이 보인다! 돛을 올려라~ 💰",
        "대해적 선장 출동! 오늘의 퀘스트를 모두 정복하러 가자! ⚓"
      ]
    },
    {
      id: "set_chef",
      name: "미슐랭 공룡 셰프",
      shortName: "공룡 셰프",
      icon: "👨‍🍳",
      color: "#fb923c",
      glow: "rgba(251, 146, 60, 0.56)",
      items: ["hat_chef", "face_chef_glasses", "hand_fryingpan"],
      speeches: [
        "보글보글 지글지글~ 오늘 숙제도 맛있게 뚝딱 요리해 버리자! 🍳",
        "콧수염 셰프 지섭 등장! 별 다섯 개짜리 완벽한 숙제 완성할 시간! 👨‍🍳",
        "황금 프라이팬 준비 끝! 어려운 문제도 바삭바삭 해결해 줄게! ✨"
      ]
    },
    {
      id: "set_detective",
      name: "셜록 명탐정",
      shortName: "명탐정",
      icon: "🔍",
      color: "#d97706",
      glow: "rgba(217, 119, 6, 0.54)",
      items: ["hat_detective", "face_monocle", "hand_magnifier"],
      speeches: [
        "흠흠, 진실은 언제나 하나! 황금 돋보기로 정답을 찾아내자! 🔍",
        "명탐정 지섭 출동! 숨겨진 힌트도 내 단안경은 못 피하지! 🧐",
        "수수께끼 같은 수학 문제? 명탐정 공룡에겐 식은 죽 먹기야! 🕵️"
      ]
    },
    {
      id: "set_viking",
      name: "북극 바이킹 전사",
      shortName: "바이킹",
      icon: "🪓",
      color: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.55)",
      items: ["hat_viking", "back_viking_shield", "hand_viking_axe"],
      speeches: [
        "우오오! 용맹한 바이킹 전사 출격! 어떤 숙제 파도도 거뜬히 넘는다! 🪓",
        "룬 문양 방패가 빛나고 있어! 끝까지 포기하지 않는 진짜 전사지! 🛡️",
        "지섭 바이킹 대장, 오늘의 퀘스트 원정을 힘차게 시작하자! ⛵"
      ]
    },
    {
      id: "set_ninja",
      name: "불꽃 그림자 닌자",
      shortName: "불꽃 닌자",
      icon: "🥷",
      color: "#fb7185",
      glow: "rgba(251, 113, 133, 0.56)",
      items: ["hat_bandana", "back_swords", "aura_flame"],
      speeches: [
        "슉슉! 불꽃 닌자의 번개 같은 집중력으로 숙제를 끝내보자! 🥷",
        "화염 인술 발동! 잡생각은 날려버리고 초집중 모드~ 🔥",
        "그림자처럼 조용하고 빠르게! 오늘 퀘스트 임무 완수하겠소! ⚔️"
      ]
    },
    {
      id: "set_cowboy",
      name: "황야의 카우보이 보안관",
      shortName: "카우보이",
      icon: "🤠",
      color: "#ea580c",
      glow: "rgba(234, 88, 12, 0.55)",
      items: ["hat_cowboy", "face_shades", "aura_sandstorm"],
      speeches: [
        "이랴! 황야의 보안관 지섭 등장! 오늘 숙제 마을의 평화를 지키자! 🤠",
        "황금 별 배지 반짝! 멋진 선글라스 쓰고 여유롭게 올클리어~ 🕶️",
        "모래바람을 뚫고 질주! 어떤 미션도 카우보이처럼 멋지게 성공! 🏜️"
      ]
    },
    {
      id: "set_wizard",
      name: "별빛 대마법사",
      shortName: "대마법사",
      icon: "🧙",
      color: "#c084fc",
      glow: "rgba(192, 132, 252, 0.58)",
      items: ["hat_wizard", "hand_staff", "aura_galaxy"],
      speeches: [
        "별빛 마법 주문 완료! 오늘 숙제도 순식간에 클리어~ ✨",
        "지혜의 별빛이 지섭 탐험가를 비추고 있어! 머리가 맑아진다~ 🧙",
        "은하수 마법 지팡이 뾰로롱! 어려운 문제도 술술 풀릴 거야! 🌌"
      ]
    },
    {
      id: "set_knight",
      name: "전설의 기사단",
      shortName: "기사단",
      icon: "🛡️",
      color: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.56)",
      items: ["hat_knight", "back_cape", "back_shield"],
      speeches: [
        "기사단의 명예를 걸고! 오늘 숙제도 끝까지 멋지게 완수하자! 🛡️",
        "단단한 황금 방패로 딴생각 완벽 방어! 집중 출격! ⚔️",
        "붉은 망토 휘날리며 전진! 지섭 기사님, 준비되셨나요? 🦸"
      ]
    },
    {
      id: "set_santa",
      name: "산타 클로스 선물대장",
      shortName: "산타 대장",
      icon: "🎅",
      color: "#ef4444",
      glow: "rgba(239, 68, 68, 0.56)",
      items: ["hat_santa", "back_gift_sack", "hand_candycane"],
      speeches: [
        "호호호! 착하게 숙제를 끝내면 선물 보따리가 활짝 열릴 거야! 🎅",
        "달콤한 마법 지팡이 사탕 파워! 오늘도 기분 좋게 공부하자! 🍬",
        "징글벨~ 지섭 산타 대장, 오늘의 올클리어 선물을 받으러 가자! 🎁"
      ]
    },
    {
      id: "set_hero",
      name: "슈퍼 히어로",
      shortName: "히어로",
      icon: "🦸",
      color: "#ef4444",
      glow: "rgba(239, 68, 68, 0.56)",
      items: ["face_mask", "back_cape", "aura_bolt"],
      speeches: [
        "번개 파워 충전 100%! 슈퍼 히어로 공룡 출동합니다! ⚡",
        "히어로에겐 불가능한 숙제란 없지! 지섭, 함께 해내자! 🦸",
        "짜릿한 스파크와 함께 초스피드 집중 타임 시작! 💥"
      ]
    },
    {
      id: "set_superstar",
      name: "록스타 슈퍼스타",
      shortName: "슈퍼스타",
      icon: "🎸",
      color: "#ec4899",
      glow: "rgba(236, 72, 153, 0.58)",
      items: ["hat_headphones", "face_star_shades", "hand_guitar"],
      speeches: [
        "원, 투, 쓰리, 포! 번개 기타 리듬에 맞춰 신나게 숙제 클리어! 🎸",
        "네온 헤드셋 볼륨 UP! 오늘 무대의 주인공은 바로 지섭 슈퍼스타! 🎧",
        "별 선글라스 반짝반짝~ 올클리어 앙코르 공연 준비됐지?! ⭐"
      ]
    },
    {
      id: "set_retro_gamer",
      name: "픽셀 게임 마스터",
      shortName: "픽셀 마스터",
      icon: "👾",
      color: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.58)",
      items: ["hat_headphones", "face_pixel_shades", "aura_cyber"],
      speeches: [
        "STAGE START! 8비트 픽셀 선글라스 장착 완료, 오늘 스테이지 깨러 가자! 👾",
        "네온 매트릭스 가동! 지섭 플레이어의 콤보 점수가 하늘을 찌른다! 💠",
        "보스 문제도 단숨에 CLEAR! 최고 스코어를 향해 레벨업하자! 🕹️"
      ]
    },
    {
      id: "set_specops",
      name: "특수작전 코만도",
      shortName: "코만도",
      icon: "🎖️",
      color: "#4ade80",
      glow: "rgba(74, 222, 128, 0.54)",
      items: ["hat_beret", "face_nvg", "back_tactical_pack"],
      speeches: [
        "치직- 본부 응답하라! 특수요원 지섭, 오늘의 숙제 작전을 개시한다! 📻",
        "야간 투시경 ON! 어떤 숨은 실수도 놓치지 않고 완벽 작전 성공! 🔭",
        "레드 베레모의 자부심! 목표 퀘스트 100% 달성할 때까지 전진! 🎖️"
      ]
    },
    {
      id: "set_diver",
      name: "심해 보물 잠수부",
      shortName: "심해 잠수부",
      icon: "🤿",
      color: "#06b6d4",
      glow: "rgba(6, 182, 212, 0.56)",
      items: ["face_snorkel", "back_scuba", "hand_trident"],
      speeches: [
        "보글보글~ 산소통 체크 완료! 깊은 바닷속 지혜의 보물을 찾아 떠나자! 🤿",
        "포세이돈 황금 삼지창이 빛난다! 거센 문제 파도도 한 방에 돌파! 🔱",
        "시원한 심해 탐험 시작! 지섭 잠수부, 오늘도 상쾌하게 올클리어! 🌊"
      ]
    },
    {
      id: "set_samurai",
      name: "무적 사무라이 쇼군",
      shortName: "사무라이",
      icon: "⚔️",
      color: "#f43f5e",
      glow: "rgba(244, 63, 94, 0.58)",
      items: ["hat_samurai", "face_samurai_mask", "hand_katana"],
      speeches: [
        "천둥의 카타나 발도! 오늘의 어려운 숙제도 단칼에 베어 넘기자! ⚔️",
        "황금 투구와 붉은 가면의 위엄! 흔들리지 않는 무사의 집중력이로다! 👹",
        "지섭 대장군 출진! 완벽한 올클리어의 깃발을 높이 세우자! 🏯"
      ]
    },
    {
      id: "set_pharaoh",
      name: "고대 황금 파라오",
      shortName: "황금 파라오",
      icon: "🏺",
      color: "#eab308",
      glow: "rgba(234, 179, 8, 0.62)",
      items: ["hat_pharaoh", "hand_ankh_scepter", "aura_sandstorm"],
      speeches: [
        "태양신의 축복이 내린다! 황금 피라미드처럼 탄탄한 실력을 쌓아보자! 🏺",
        "황금 파라오 홀이 빛나고 있어! 고대의 지혜가 지섭과 함께한다! ☀️",
        "모래폭풍 너머로 전진! 오늘의 모든 퀘스트를 황금빛으로 물들이자! 🏜️"
      ]
    },
    {
      id: "set_space",
      name: "사이버 우주 레인저",
      shortName: "우주 레인저",
      icon: "🚀",
      color: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.58)",
      items: ["hat_astronaut", "face_visor", "back_jetpack"],
      speeches: [
        "우주 스캐너 가동! 오늘의 숙제 목표 포착 완료! 🚀",
        "터보 제트팩 점화! 은하계 최고 속도로 퀘스트 클리어하자! 🛸",
        "사이버 바이저 분석 결과: 지섭 탐험가의 실력은 우주 최강! ⚡"
      ]
    },
    {
      id: "set_ice_king",
      name: "서리 얼음 제왕",
      shortName: "얼음 제왕",
      icon: "❄️",
      color: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.64)",
      items: ["hat_ice_crown", "back_ice_wings", "hand_ice_spear"],
      speeches: [
        "얼음 수정 왕관과 서리 날개 강림! 차분하고 냉철한 초집중 타임! ❄️",
        "빙하 수정 창이 반짝인다! 어떤 어려운 문제도 깔끔하게 얼려버리자! 💎",
        "얼음 왕국의 수호자 지섭! 흔들리지 않는 멋진 집중력이 최고야! 👑"
      ]
    },
    {
      id: "set_cyber_mecha",
      name: "메카 사이버 전사",
      shortName: "메카 전사",
      icon: "🤖",
      color: "#0ea5e9",
      glow: "rgba(14, 165, 233, 0.64)",
      items: ["hat_mecha_helm", "back_mecha_wings", "hand_laser_blade"],
      speeches: [
        "메카 시스템 전체 가동! 플라즈마 블레이드 충전 100%, 출격 준비 완료! 🤖",
        "사이버 날개 부스터 ON! 지섭 파일럿과 함께라면 오늘 미션 완벽 승리! 🚀",
        "초정밀 AI 계산 완료: 오늘 올클리어 확률 1000%! 함께 돌진하자! ⚡"
      ]
    },
    {
      id: "set_celestial",
      name: "천공의 수호 천사",
      shortName: "수호 천사",
      icon: "👼",
      color: "#fde047",
      glow: "rgba(253, 224, 71, 0.65)",
      items: ["hat_halo", "back_wings", "aura_celestial"],
      speeches: [
        "눈부신 천공의 빛이 가득! 황금 날개를 펴고 최고의 하루를 만들어 보자! 👼",
        "반짝이는 천사의 링처럼 오늘 지섭의 마음도 환하게 빛나고 있어! ✨",
        "성광 오라 축복 발동! 차분하고 즐겁게 모든 퀘스트를 완수하자! 🕊️"
      ]
    },
    {
      id: "set_dragon_king",
      name: "황금 드래곤 제왕",
      shortName: "드래곤 제왕",
      icon: "👑",
      color: "#fbbf24",
      glow: "rgba(251, 191, 36, 0.65)",
      items: ["hat_crown", "back_dragon_wings", "aura_star"],
      speeches: [
        "황금 왕관과 드래곤 날개의 위엄! 백악기의 진정한 제왕이 왔노라! 👑",
        "전설의 황금 오라가 빛난다! 오늘도 완벽한 올클리어를 향해! 🐉",
        "하늘을 지배하는 드래곤 제왕과 함께라면 어떤 퀘스트도 문제없어! ✨"
      ]
    }
  ];

  const ITEM_MAP = new Map(ITEMS.map(i => [i.id, i]));
  const SET_MAP = new Map(SETS.map(st => [st.id, st]));
  const ITEM_TO_SETS = new Map();
  for (const st of SETS) {
    for (const gid of st.items) {
      if (!ITEM_TO_SETS.has(gid)) ITEM_TO_SETS.set(gid, []);
      ITEM_TO_SETS.get(gid).push(st);
    }
  }

  function getItem(id) {
    return ITEM_MAP.get(id) || null;
  }

  function getSet(id) {
    return SET_MAP.get(id) || null;
  }

  function getItemSets(itemId) {
    return ITEM_TO_SETS.get(itemId) || [];
  }

  function getActiveSets(equipped) {
    if (!equipped || typeof equipped !== "object") return [];
    const eqIds = new Set(Object.values(equipped).filter(Boolean));
    return SETS.filter(st => st.items.every(id => eqIds.has(id)));
  }

  function getPrimaryActiveSet(equipped) {
    const list = getActiveSets(equipped);
    return list.length > 0 ? list[0] : null;
  }

  function isItemUnlocked(item, state, curStreak) {
    if (window.DQ_DEV_UNLOCK_ALL) return true;
    if (Array.isArray(state.bonusGear) && state.bonusGear.includes(item.id)) return true;
    if (item.target <= 0) return true;
    return item.metric(state, curStreak) >= item.target;
  }

  function getUnlockedGearIds(state, curStreak) {
    return ITEMS.filter(it => isItemUnlocked(it, state, curStreak)).map(it => it.id);
  }

  const AURA_DEFS = `
    <radialGradient id="dq-aura-fire" cx="50%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.46"/>
      <stop offset="65%" stop-color="#dc2626" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-bolt" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
      <stop offset="65%" stop-color="#2563eb" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-gold" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="#f59e0b" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-frost" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.46"/>
      <stop offset="60%" stop-color="#06b6d4" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-galaxy" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#a855f7" stop-opacity="0.46"/>
      <stop offset="60%" stop-color="#4f46e5" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-rainbow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.4"/>
      <stop offset="45%" stop-color="#f472b6" stop-opacity="0.2"/>
      <stop offset="80%" stop-color="#38bdf8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-emerald" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#4ade80" stop-opacity="0.44"/>
      <stop offset="60%" stop-color="#10b981" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#064e3b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-crimson" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fb7185" stop-opacity="0.46"/>
      <stop offset="60%" stop-color="#e11d48" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#881337" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-sand" cx="50%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#fde68a" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="#d97706" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#78350f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-cyber" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.44"/>
      <stop offset="60%" stop-color="#7c3aed" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-sakura" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fbcfe8" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="#ec4899" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#831843" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dq-aura-celestial" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.52"/>
      <stop offset="55%" stop-color="#7dd3fc" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dq-aura-prism-ring" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f43f5e"/>
      <stop offset="25%" stop-color="#fbbf24"/>
      <stop offset="50%" stop-color="#34d399"/>
      <stop offset="75%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#c084fc"/>
    </linearGradient>
  `;

  return { SLOTS, ITEMS, SETS, AURA_DEFS, getItem, getSet, getItemSets, getActiveSets, getPrimaryActiveSet, isItemUnlocked, getUnlockedGearIds };
})();
