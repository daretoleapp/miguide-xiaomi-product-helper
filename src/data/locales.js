// UI strings in English and Indonesian.
// Keep keys flat and short. Use string templates for variables.

export const locales = {
  en: {
    code: 'en',
    label: 'EN',
    nav: { brand: 'MiGuide', external: 'Xiaomi Global' },
    hero: {
      eyebrow: 'Product helper concept',
      title: 'Choose a Xiaomi device without reading endless specs.',
      desc: 'MiGuide turns everyday needs into simple product suggestions for phones, tablets, and smart home devices.',
      cta: 'Try example',
      note: 'Built with React and local recommendation rules',
      seedQuery: 'Recommend a phone for photos and gaming',
    },
    signal: {
      label: 'Example need',
      value: 'Photos + Gaming + Daily use',
      hint: 'Suggested match',
    },
    catalog: {
      kicker: 'Product list',
      title: 'Curated Xiaomi picks',
      addCompare: 'Add to compare',
      removeCompare: 'Remove',
      compareFull: 'Compare slots full (max 2)',
    },
    chat: {
      kicker: 'Chat helper',
      title: 'MiGuide',
      status: 'Online',
      placeholder: 'Example: I need a mid-range phone for photos',
      send: 'Send',
      hello: 'Hi, tell me what you need the device for. I can suggest a Xiaomi product and explain why it fits.',
      reply: ({ pick, runnerUp }) =>
        `My recommendation is ${pick.name}. ${pick.pitch} For another option, compare it with ${runnerUp.name}.`,
    },
    prompts: [
      'I need a phone for gaming and photos',
      'I want to start a simple smart home setup',
      'What is good for online classes?',
      'I need something for better bedroom air quality',
    ],
    compare: {
      kicker: 'Compare',
      title: 'Side-by-side',
      empty: 'Pick up to two products from the list to compare them here.',
      slot: (n) => `Slot ${n}`,
      remove: 'Remove',
      reset: 'Clear all',
    },
    footer: 'Independent portfolio concept. Not affiliated with Xiaomi.',
  },
  id: {
    code: 'id',
    label: 'ID',
    nav: { brand: 'MiGuide', external: 'Xiaomi Global' },
    hero: {
      eyebrow: 'Konsep product helper',
      title: 'Pilih perangkat Xiaomi tanpa baca spesifikasi panjang.',
      desc: 'MiGuide ubah kebutuhan harian jadi saran produk sederhana untuk handphone, tablet, dan smart home.',
      cta: 'Coba contoh',
      note: 'Dibuat dengan React dan aturan rekomendasi lokal',
      seedQuery: 'Sarankan handphone untuk foto dan gaming',
    },
    signal: {
      label: 'Contoh kebutuhan',
      value: 'Foto + Gaming + Pemakaian harian',
      hint: 'Saran cocok',
    },
    catalog: {
      kicker: 'Daftar produk',
      title: 'Pilihan Xiaomi terkurasi',
      addCompare: 'Tambah ke compare',
      removeCompare: 'Hapus',
      compareFull: 'Slot compare penuh (maks 2)',
    },
    chat: {
      kicker: 'Chat helper',
      title: 'MiGuide',
      status: 'Online',
      placeholder: 'Contoh: butuh handphone mid-range untuk foto',
      send: 'Kirim',
      hello: 'Hai, ceritakan kebutuhan kamu. Aku bisa kasih saran produk Xiaomi dan alasannya.',
      reply: ({ pick, runnerUp }) =>
        `Rekomendasi aku ${pick.name}. ${pick.pitch} Sebagai alternatif, bandingkan dengan ${runnerUp.name}.`,
    },
    prompts: [
      'Butuh handphone untuk gaming dan foto',
      'Mau mulai smart home sederhana',
      'Bagus untuk kelas online apa ya?',
      'Cari yang bisa bantu udara kamar tidur',
    ],
    compare: {
      kicker: 'Compare',
      title: 'Bandingkan langsung',
      empty: 'Pilih sampai dua produk dari daftar untuk dibandingkan di sini.',
      slot: (n) => `Slot ${n}`,
      remove: 'Hapus',
      reset: 'Reset',
    },
    footer: 'Proyek portfolio independen. Tidak berafiliasi dengan Xiaomi.',
  },
}
