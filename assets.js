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

  /* ===== КАРТИНКИ КОНЦОВОК (assets/endings/) =====
     Пока null — используется assets/ui/memorial.jpg.                  */
  endings: {
    evicted:        null, // "assets/endings/evicted.png"
    unanswered:     null, // "assets/endings/unanswered.png"
    tver:           null, // "assets/endings/tver.png"
    fired:          null, // "assets/endings/fired.png"
    fever:          null, // "assets/endings/fever.png"
    clean_route:    null, // "assets/endings/clean_route.png"
    innocents:      null, // "assets/endings/innocents.png"
    oversight:      null, // "assets/endings/oversight.png"
    two_shadows:    null, // "assets/endings/two_shadows.png"
    ordinary:       null, // "assets/endings/ordinary.png"
    fired_mem:      null, // "assets/endings/fired_mem.png"
    death_hospital: null, // "assets/endings/death_hospital.png"
    death_eaten:    null  // "assets/endings/death_eaten.png"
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

  /* ===== СОБЫТИЯ ВНУТРИ СМЕНЫ ===== */
  events: {
    memoryAbs: {
      counter:       "assets/events/mem_counter.png",
      choke:         "assets/events/mem_choke.png",
      eaten:         "assets/events/mem_eaten.png",
      hospitalBg:    "assets/events/hospital_bg.png",
      hospitalCreep: "assets/events/mem_hospital_creep.png",
      slides: [
        "assets/events/mem_watch_1.png",
        "assets/events/mem_watch_2.png",
        "assets/events/mem_watch_3.png",
        "assets/events/mem_watch_4.png",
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
    gun:     null,
    crunch:  null,
    phone:   null,
    popcorn: null,
    memory:  null
  }
};
