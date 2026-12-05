/* =====================================================================
   assets.js — ВСЁ, ЧТО НУЖНО ЗАПОЛНИТЬ, ЛЕЖИТ ЗДЕСЬ.
   ===================================================================== */

window.ASSETS = {

  /* ===== СЛОЙ 1: ФОН ===== */
  background: "assets/layers/1_background.png",

  /* ===== СЛОЙ 2: ПЕРСОНАЖИ ===== */
  npcs: [
    { file: "assets/npc/schoolgirl_01.png", gender: "f", age: 15 },
    { file: "assets/npc/schoolboy_01.png",  gender: "m", age: 16 },
    { file: "assets/npc/schoolboy_02.png",  gender: "m", age: 13 },
    { file: "assets/npc/office_woman.png",  gender: "f", age: 30 },
    { file: "assets/npc/pensioner_m.png",   gender: "m", age: 68 },
    { file: "assets/npc/student_m.png",     gender: "m", age: 19, look: 18 },
    { file: "assets/npc/guy_leather.png",   gender: "m", age: 27, look: 32 },
    { file: "assets/npc/schoolgirl2.png",   gender: "f", age: 17 },
    { file: "assets/npc/babka1.png",        gender: "f", age: 72 },
    { file: "assets/npc/pensioner_m2.png",  gender: "m", age: 61 },
    { file: "assets/npc/student_f.png",     gender: "f", age: 19, look: 22 },
    { file: "assets/npc/eblan.png",         gender: "m", age: 23 },
    { file: "assets/npc/meneger_m.png",     gender: "m", age: 34 },
    { file: "assets/npc/babka2.png",        gender: "f", age: 52 },
    { file: "assets/npc/mat_f.png",         gender: "f", age: 41 },
    //{ file: "assets/npc/maria.png",       gender: "f", age: 24, name: "Мария Любина", only: ["normal"] },
  ],
   events: {
    memoryAbs: {
      counter:       "assets/events/mem_counter.png",
      choke:         "assets/events/mem_choke.jpg",
      eaten:         "assets/events/mem_eaten.jpg",
      hospitalBg:    "assets/events/hospital_bg.jpg",
      hospitalCreep: "assets/events/mem_hospital_creep.png",
      slides: [
        "assets/events/mem_watch_1.jpg",
        "assets/events/mem_watch_2.jpg",
        "assets/events/mem_watch_3.jpg",
        "assets/events/mem_watch_4.jpg",
      ]
    }
  },

  /* Антон Авдеев */
  anton: { file: "assets/npc/anton.png", age: 24, look: 24 },

  /* ===== СЛОЙ 3: СТОЛ (ВИД ОТ НИКИТЫ) ===== */
  desk: "assets/layers/3_desk.png",
  deskRatio: null,

  /* Подгонка персонажей */
  charScale: 100,
  charY: 0,

  /* ===== ЭКРАНЫ UI ===== */
  ui: {
    street:   "assets/ui/street.jpg",
    room:     "assets/ui/room.jpg",
    food:     "assets/ui/food.jpg",
    poster:   "assets/ui/poster.jpg",
    memorial: "assets/ui/memorial.jpg"
  },

  /* ===== ДИАЛОГИ В КОНЦЕ ДНЯ (VN) ===== */
  vn: {
    bg: {
      default: "assets/ui/room.jpg",
      fff:     "assets/vn/street2.jpg",
    },
    characters: {
      "Никита":        "assets/vn/nikita.png",
      "Орлова":        "assets/vn/orlova.png",
      "Администратор": "assets/vn/admin.png",
      "Антон":         "assets/vn/anton.png",
    }
  },

  /* ===== СОБЫТИЯ ВНУТРИ СМЕНЫ =====
     Пока тут null, игра рисует встроенные заглушки.
     Как нарисуешь свои кадры — положи их, например, в assets/events/
     и замени null на путь в кавычках.                                  */
  events: {
    memoryAbs: {
      counter:       null, // Абсолют Памяти прямо у прилавка, напр. "assets/events/mem_counter.png"
      choke:         null, // Кадр удушения, напр. "assets/events/mem_choke.jpg"
      eaten:         null, // Кадр, где он сжирает Никиту, напр. "assets/events/mem_eaten.jpg"
      hospitalBg:    null, // Фон палаты с ТВ и попкорном, напр. "assets/events/hospital_bg.jpg"
      hospitalCreep: null, // PNG Абсолюта (прозрачный фон), выезжает слева как Эннард
      slides: [            // 3–5 кадров плавной анимации, как он смотрит на Никиту
        // "assets/events/mem_watch_1.jpg",
        // "assets/events/mem_watch_2.jpg",
        // "assets/events/mem_watch_3.jpg",
        // "assets/events/mem_watch_4.jpg",
      ]
    }
  },

  /* ===== ЗВУКИ ===== */
  sounds: {
    click:   null,
    paper:   null,
    zip:     null,
    stamp:   null,
    ding:    null,
    buzz:    null,
    ok:      null,
    pager:   null,
    door:    null,
    blip:    null,
    ambient: null,
    // Звуки для события с Абсолютом Памяти (если null — синтезируются сами):
    gun:     null, // достать пистолет / щелчок затвора
    crunch:  null, // хруст / удар
    phone:   null, // звонок телефона от Орловой
    popcorn: null, // хрумканье попкорном в больнице
    memory:  null  // тревожный гул при появлении Абсолюта Памяти (зацикленный)
  }
};
