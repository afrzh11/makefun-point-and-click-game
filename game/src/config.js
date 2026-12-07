// config.js — all tunable data for Warung Senja: Lonceng si Kiki.
// One job: the game's facts. No drawing, no input, no state.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

export const GAME_TITLE = "Warung Senja: Lonceng si Kiki";
export const OBJECTIVE = "Bantu Mbak Rara menemukan lonceng si Kiki sebelum malam turun.";

export const INTRO_LINE =
  "Rara: \u201cLonceng si Kiki hilang begitu saja... katanya, kalau lonceng kucing hilang, ada yang diam-diam meminjamnya.\u201d";

export const HOTSPOTS = [
  {
    id: "pot",
    label: "Panci Beruap",
    x: 305,
    y: 452,
    r: 52,
    clue: "Panci: uapnya membentuk lingkaran kecil... ada sesuatu yang mengilap di dalam kuah.",
    log: "Uap panci membentuk lingkaran — ada kilau logam di dalam kuah.",
  },
  {
    id: "radio",
    label: "Radio Tua",
    x: 905,
    y: 318,
    r: 48,
    clue: "Radio: siarannya kresek-kresek, tapi di sela lagunya terdengar bunyi kelinting... kelinting...",
    log: "Radio berbisik: bunyi kelinting datang dari arah karung beras.",
  },
  {
    id: "sack",
    label: "Karung Beras",
    x: 1015,
    y: 560,
    r: 56,
    clue: "Karung beras: si Kiki tidur di atasnya, ekornya menutupi sesuatu yang bundar dan berkilau.",
    log: "Si Kiki tidur di karung beras — ekornya menyembunyikan benda berkilau.",
  },
];

export const BELL = { x: 1092, y: 466, r: 40 };

export const WIN_LINE =
  "Rara: \u201cKetemu! Lonceng si Kiki! Terima kasih — warung ini kembali ramai.\u201d";

export const INVENTORY = [
  {
    id: "key",
    name: "Kunci Kuningan",
    icon: "key",
    desc: "Kunci kuningan warung — sudah berkarat di ujungnya, tapi masih bisa membuka laci kasir.",
  },
  {
    id: "note",
    name: "Surat Lusuh",
    icon: "note",
    desc: "Surat lusuh dari almarhum Bapak: \u201cKalau Kiki gelisah, cek karung beras. Dia suka menyembunyikan yang berkilau.\u201d",
  },
];
