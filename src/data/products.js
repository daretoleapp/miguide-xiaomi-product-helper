// Product data with bilingual fields (EN + ID).
// Specs are kept simple and consistent so they line up nicely in the compare view.

export const products = [
  {
    id: 'xiaomi-14t-pro',
    name: 'Xiaomi 14T Pro',
    type: 'phone',
    price: { en: 'Flagship', id: 'Flagship' },
    tags: ['camera', 'gaming', 'performance', 'kamera', 'foto'],
    pitch: {
      en: 'Leica-style camera system, fast charging, and a bright display for creators.',
      id: 'Sistem kamera Leica, fast charging, dan layar terang untuk konten kreator.',
    },
    specs: {
      Display: '6.67" AMOLED 144Hz',
      Chipset: 'MediaTek Dimensity 9300+',
      Camera: '50MP Leica main + 50MP tele + 12MP ultrawide',
      Battery: '5000 mAh',
      Charging: '120W wired',
    },
  },
  {
    id: 'redmi-note-13-pro-plus',
    name: 'Redmi Note 13 Pro+',
    type: 'phone',
    price: { en: 'Mid-range', id: 'Mid-range' },
    tags: ['battery', 'value', 'camera', 'foto', 'baterai', 'hemat'],
    pitch: {
      en: 'A balanced pick with strong battery life, sharp camera, and premium feel.',
      id: 'Pilihan seimbang: baterai awet, kamera tajam, dan terasa premium.',
    },
    specs: {
      Display: '6.67" AMOLED 120Hz',
      Chipset: 'Dimensity 7200 Ultra',
      Camera: '200MP main + 8MP ultrawide + 2MP macro',
      Battery: '5000 mAh',
      Charging: '120W wired',
    },
  },
  {
    id: 'xiaomi-pad-6',
    name: 'Xiaomi Pad 6',
    type: 'tablet',
    price: { en: 'Productivity', id: 'Produktivitas' },
    tags: ['study', 'work', 'entertainment', 'kuliah', 'sekolah', 'kerja', 'tablet'],
    pitch: {
      en: 'Great for notes, video calls, split-screen work, and streaming.',
      id: 'Cocok untuk catatan, video call, kerja split-screen, dan streaming.',
    },
    specs: {
      Display: '11" 2.8K 144Hz',
      Chipset: 'Snapdragon 870',
      Camera: '13MP rear + 8MP front',
      Battery: '8840 mAh',
      Extras: 'Quad speakers, stylus optional',
    },
  },
  {
    id: 'mi-air-purifier-4',
    name: 'Mi Smart Air Purifier 4',
    type: 'home',
    price: { en: 'Home care', id: 'Perawatan rumah' },
    tags: ['air', 'health', 'bedroom', 'udara', 'kamar', 'sehat', 'kualitas'],
    pitch: {
      en: 'Recommended for cleaner air, sleep comfort, and app-based automation.',
      id: 'Cocok untuk udara bersih, tidur nyaman, dan otomatisasi via app.',
    },
    specs: {
      Coverage: '28-48 m²',
      CADR: '400 m³/h',
      Filter: 'True HEPA H13',
      Sensor: 'PM2.5 laser',
      Control: 'Mi Home app, voice',
    },
  },
  {
    id: 'xiaomi-vacuum-s10',
    name: 'Xiaomi Robot Vacuum S10',
    type: 'home',
    price: { en: 'Automation', id: 'Otomatisasi' },
    tags: ['cleaning', 'automation', 'pets', 'pembersih', 'rumah', 'otomatis'],
    pitch: {
      en: 'Automates daily cleaning with smart mapping and scheduled routines.',
      id: 'Otomatisasi pembersihan harian dengan mapping pintar dan jadwal rutin.',
    },
    specs: {
      Suction: '4000 Pa',
      Navigation: 'LDS laser mapping',
      Battery: '3200 mAh',
      Mode: 'Sweep + mop',
      Control: 'Mi Home app, voice',
    },
  },
  {
    id: 'xiaomi-watch-2-pro',
    name: 'Xiaomi Watch 2 Pro',
    type: 'wearable',
    price: { en: 'Wearable', id: 'Wearable' },
    tags: ['fitness', 'health', 'sport', 'olahraga', 'jam', 'lari'],
    pitch: {
      en: 'A sporty smartwatch with GPS, heart rate, and long battery life.',
      id: 'Smartwatch sporty dengan GPS, heart rate, dan baterai awet.',
    },
    specs: {
      Display: '1.43" AMOLED',
      OS: 'Wear OS',
      GPS: 'Dual-band',
      Battery: '~65 hours typical',
      Health: 'HR, SpO2, sleep',
    },
  },
  {
    id: 'redmi-buds-5-pro',
    name: 'Redmi Buds 5 Pro',
    type: 'audio',
    price: { en: 'Audio', id: 'Audio' },
    tags: ['music', 'commute', 'audio', 'musik', 'kantor', 'tws'],
    pitch: {
      en: 'TWS earbuds with active noise cancellation for daily commute and calls.',
      id: 'TWS earbuds dengan ANC untuk perjalanan harian dan panggilan.',
    },
    specs: {
      Driver: 'Dual driver dynamic',
      ANC: 'Up to 52 dB',
      Battery: '38h with case',
      Bluetooth: '5.3',
      Codec: 'LDAC, LHDC',
    },
  },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))
