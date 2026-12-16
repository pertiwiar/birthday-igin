// ✏️ Edit everything about Virgine's page here — index.html doesn't need to change.
const CONFIG = {
  name: "Virgine",
  fullName: "Seraphim Virgine Tadja",
  nick: "Igin",
  emoji: "🌙",

  // BIRTHDAY DATE — month: 1 = January ... 12 = December
  day: 15,
  month: 12,
  year: 2005, // birth year — used to show the age
  age: 21, // fixed age shown on the page (overrides the calculation)

  // onMain = text colour on buttons (dark, so it stays readable on yellow)
  // paper = page background, soft = coloured areas, onMain = text colour on buttons
  colors: { main: "#f6b800", deep: "#7a4f00", soft: "#ffe27a", paper: "#fff4c7", onMain: "#3b2a00" }, // kuning 💛

  // Background effect: "petals" (falling emoji) or "stars" (twinkling stars)
  particles: "stars",
  particleEmoji: ["✨", "🌙"],

  // Background music: put an mp3 in this folder (e.g. music.mp3). The button stays hidden if the file doesn't exist.
  music: "music.mp3",

  letterTitle: "Surat dari Tiwi 💌",
  letter: [
    "Hai, Virgine!",
    "Selamat ulang tahun yaaaa yang ke-21 tahun! Panjang umur, sehat selalu. Tuhan Yesus selalu memberkati setiap langkah Virgine ke mana pun Virgine melangkah. ❤️",
    "Selalu jadi Virgine yang periang yaaa, yang selalu membawa sukacita untuk orang-orang di sekitar. Senang banget punya sahabat baik seperti ini.",
    "Semoga kuliahnya Virgine lancar jaya yaaa. Walaupun ada masalah, pasti bisa diselesaikan, asal tetap mengandalkan Tuhan terus. ❤️",
    "Senang sama Igin yang selalu ingat gereja setiap Sabtu, selalu rajin pelayanan. Kalau tidak gereja pasti langsung sedih 😆 Ini yang Tuhan suka nih HAHAHAHAHA. Yang pasti, semoga kata-kata kasarnya dikurangi yaaa HAHAHAHA. Walaupun Tiwi sendiri terkadang jadi batu sandungannya Virgine. Maafff HAHAHAHAHA.",
    "Selalu mengandalkan Tuhan dalam keadaan apa pun yaaa.",
    "Terima kasih ya, Virgine, sudah hadir dan benar-benar mewarnai kehidupan Tiwi dari SMK sampai kuliah 🤯 Wawww, what a journey.... Kita bareng dari SMK sampai kuliah HAHAHAHA. Bahkan sekarang kuliah satu kos pula!",
    "Terima kasih banyak sudah hadir dan selalu bantu Tiwi. Banyak hal yang mungkin tidak bisa diungkapkan satu per satu karena Virgine terlalu baik, sangat baik. Tiwi benar-benar beruntung bisa kenal Virgine di perjalanan kehidupan Tiwi. Terima kasih banyak sudah mewarnai hidup Tiwi selama ini. ❤️",
    "Banyak kendala yang Tiwi alami dan Virgine bantu perbaiki. Terima kasih banyak yaaa. Mau deskripsikan satu-satu apa saja yang sudah Virgine buat untuk Tiwi, takutnya website ini sampai 10 halaman pun tidak akan habis HAHAHAHAHA.",
    "Love u, Ginnn! Semangat kuliahnya yaaa! Kalau ada kendala, kabari saja Tiwi. Pasti ada buat Igin, kalau Tiwi tidak sibuk HAHAHAHAHA.",
    "Zuzur, ini su ketik pake hati paling dalam dan b sedikit sedih HAHAHAHA 🥲🙏",
    "Mohon maaf kalau selama ini Tiwi ngeselin yaaa hehehehehe.",
    "Selamat ulang tahun ya, Virgine sayang! ❤️",
    "Lancar-lancar kuliahnya sampai wisuda nanti yaaaa. Tuhan Yesus berkati Virgine selalu. ❤️",
  ],
  letterClosing: "Tiwi selalu sayang Virgine❤️❤️❤️🫰🏼🫰🏼🫰🏼🫰🏼",
  letterSign: "— Tiwi",

  // Opening screen: a chat that types itself out, then a gift to open. Remove this block to get the plain gift screen back.
  // A message that is only emoji is shown big, like a sticker. avatar: an emoji, or a photo path like "photos/sekarang/1.jpg"
  intro: {
    from: "Tiwi 💛",
    avatar: "🐣",
    messages: [
      "Ginnn",
      "Ginnnnnn 😤",
      "eh tunggu dulu, jang tidur dulu 😆",
      "b ada bikin sesuatu buat lu",
      "🥹",
      "jang ketawa eee HAHAHAHA",
      "buka sudah 👇",
    ],
    giftTitle: "kado buat Igin 💛",
    giftNote: "tap buat buka",
    button: "Buka kadonya 🎁",
  },

  // Pops up right after the candles are blown: little-kid photos "edited" with a party hat, stickers and a speech bubble.
  // hat: x/y = where the bottom-centre of the hat sits (in % of the photo), w = hat width (% of photo width), r = tilt in degrees · bubbleLeft: true puts the speech bubble on the left (if it covers the hat)
  babyReveal: {
    title: "Eitsss, sebelum lanjut… ada tamu spesial 🤭",
    next: "Next ➜",
    button: "Lanjut baca surat 💌",
    slides: [
      { src: "photos/kecil/1.jpg", text: "Halooo, aku Igin kecil! 👋", caption: "Igin versi mini 🥳", hat: { x: 39, y: 25, w: 32, r: -10 }, stickers: ["🎈", "🎉", "✨", "🧁"] },
      { src: "photos/kecil/3.jpg", text: "Ini bunga buat Igin 21 tahun 💐", caption: "Datang bawa bunga 🌸", hat: { x: 68, y: 10, w: 36, r: 6 }, bubbleLeft: true, stickers: ["🌼", "🎀", "✨"] },
      { src: "photos/kecil/2.jpg", text: "Hah?? Udah 21??", caption: "Kok cepat banget sih 😳", hat: { x: 38, y: 15, w: 30, r: -6 }, stickers: ["🎂", "💛", "⭐", "🎊"] },
    ],
  },

  // Photos that shuffle next to the letter
  letterPhotos: [
    { src: "photos/kecil/2.jpg", caption: "Igin kecil 👶" },
    { src: "photos/berdua/7.jpg", caption: "Photobooth berdua 🎞️", pos: "center 20%" },
    { src: "photos/sekarang/2.jpg", caption: "Senyum khas Igin" },
    { src: "photos/sekarang/4.jpg", caption: "Igin & kuning 💛", pos: "center 30%" },
    { src: "photos/sekarang/3.jpg", caption: "Kuning favorit 💛", pos: "center 55%" },
  ],

  facts: [
    { icon: "🏷️", label: "Panggilan sayang", value: "Igin / Gin" },
    { icon: "🎒", label: "Sahabatan sejak", value: "SMK, sampai sekarang kuliah" },
    { icon: "🏠", label: "Sekarang", value: "Satu kos sama Tiwi!" },
    { icon: "⛪", label: "Tiap Sabtu", value: "Gereja & pelayanan, kalau absen langsung sedih 😆" },
    { icon: "💛", label: "Warna favorit", value: "Kuning" },
    { icon: "🏡", label: "Anak daerah", value: "Takari garis keras & Liliba, karena rumahnya di situ 😆" },
    { icon: "✨", label: "Satu kata untuknya", value: "Periang" },
  ],

  // "21 alasan sayang Igin": numbered notes, tap to open. One line per reason. Remove this block to hide the section.
  reasons: {
    title: "21 alasan sayang Igin 💛",
    note: "Tap kertasnya satu-satu yaa. Jang intip dulu yang belakang 🤭",
    done: "Sebenarnya lebih dari 21, tapi nanti websitenya tidak habis-habis HAHAHA 💛",
    items: [
      "Periangnya kebangetan. Ada Igin, pasti rame 😆",
      "Selalu bawa sukacita buat orang-orang di sekitarnya",
      "Ketawanya kencang, satu kos bisa dengar HAHAHA 😆",
      "Rajin gereja tiap Sabtu. Kalau tidak gereja langsung sedih 🥺",
      "Rajin pelayanan, Tuhan pasti senang lihat Igin ⛪",
      "Selalu bantu Tiwi, kendala apa pun",
      "Sabar sekali sama Tiwi yang ngeselin HAHAHA",
      "Bareng dari SMK sampai kuliah. What a journey 🤯",
      "Sekarang satu kos pula! Teman pulang, teman cerita 🏠",
      "Anak Takari & Liliba garis keras 😆",
      "Rajin kirim pap 📸",
      "Selalu mau diajak bikin muka-muka aneh 😜",
      "Kesayangan ortu, dan sayang keluarga juga 🏡",
      "Kesayangan kelompok softie 🧸",
      "Percakapan paling tidak jelas, tapi paling seru",
      "Cerewet, suaranya toa 📢",
      "Keras kepala, mengalahkan beton baja 🧱",
      "Banyak pola pikir yang sama kayak Tiwi HAHAHA 🤝",
      "Salah satu yang paling cantik I have ever seen ✨ HAHAHA",
      "Terlalu baik, sampai tidak bisa disebut satu-satu",
      "Karena Igin ya Igin. Tidak ada yang kedua 💛",
    ],
  },

  // ---- PHOTOS ----
  // Files live in the photos/ subfolders. Optional per photo:
  //   pos: "center 20%"  → which part of the photo stays visible when it's cropped square
  //   wide: true         → landscape photo shown twice as wide (albums only)
  // Originals (full size) are kept outside the repo in ../originals/virgine/

  // "Cerita kita": a timeline — each chapter has 1–2 photos and a short story
  story: {
    title: "Cerita kita 📖",
    note: "Dari Igin kecil sampai Igin 21 tahun, ini perjalanannya ✨",
    chapters: [
      {
        icon: "👶", step: "Awalnya",
        title: "Ada Igin kecil",
        text: "Jauh sebelum kenal Tiwi, sudah ada Igin kecil yang senyumnya selebar ini. Periangnya ternyata sudah dari dulu 😆",
        photos: [{ src: "photos/kecil/1.jpg", caption: "Igin kecil" }, { src: "photos/kecil/3.jpg", caption: "Igin & bunga 💐", pos: "center 15%" }],
      },
      {
        icon: "🎒", step: "Zaman SMK",
        title: "Ketemu di SMK",
        text: "Seragam SMK, filter kupu-kupu, dan dua orang yang belum tahu kalau bakal bareng terus sampai sekarang.",
        photos: [{ src: "photos/berdua/1.jpg", caption: "Zaman SMK 🦋" }, { src: "photos/berdua/6.jpg", caption: "Paling kyutii di SMK 😚", pos: "center 40%" }],
      },
      {
        icon: "🎓", step: "Zaman kuliah",
        title: "Lanjut kuliah, masih bareng",
        text: "Lulus SMK, ternyata masih bareng juga. Foto berdua dulu sebelum daftar Telkom, terus ketawa, balon, foto berdua di mana-mana 🎈",
        photos: [{ src: "photos/berdua/10.jpg", caption: "Sebelum daftar Telkom 📝", wide: true }, { src: "photos/berdua/2.jpg", caption: "Balon & ketawa 🎈" }],
      },
      {
        icon: "🚐", step: "Pulang bareng",
        title: "Dari bemo sampai jalan ke kos",
        text: "2022, pulang sekolah naik bemo bareng. Padahal Tiwi dijemput, tapi Igin tidak ada teman, jadi Tiwi ikut pulang sama Igin saja 😆 Bertahun-tahun kemudian, 1 Desember 2026, masih jalan di belakang Igin, kali ini pulang kampus ke kos yang sama.",
        photos: [{ src: "photos/berdua/8.jpg", caption: "Pulang SMK, 2022 🎒", pos: "center 30%" }, { src: "photos/berdua/9.jpg", caption: "1 Desember 2026, pulang ke kos 🌙", pos: "center 30%" }],
      },
      {
        icon: "🏠", step: "Sekarang",
        title: "Bahkan satu kos pula!",
        text: "Dari SMK sampai kuliah, sekarang satu kos. Wawww, what a journey... 🤯",
        photos: [{ src: "photos/berdua/4.jpg", caption: "Muka andalan 😜", wide: true }, { src: "photos/berdua/5.jpg", caption: "Sampai ketemu di kos lagi 😭", pos: "center 20%" }],
      },
      {
        icon: "🌟", step: "Hari ini",
        title: "Igin, 21 tahun",
        text: "Masih periang, masih rajin pelayanan, masih bawa sukacita buat orang-orang di sekitarnya. Selamat 21 tahun, Gin! 💛",
        photos: [{ src: "photos/sekarang/1.jpg", caption: "Virgine, 21 tahun 🌟", pos: "center 30%" }],
      },
    ],
  },

  albums: [
    {
      title: "Bareng-bareng 🫶",
      note: "Sebenarnya Tiwi punya banyaaak banget foto kita, mau ditaruh semua di sini. Tapi sambil kerjain skripsi, baru sempat segini dulu. Maaf yaa Gin 🥹 Yang penting isinya yang paling Tiwi sayang 💛",
      photos: [
        { src: "photos/bareng/2.jpg", caption: "Kelompok softie 🧸" },
        { src: "photos/bareng/1.jpg", caption: "Potobot sama Yoan 📸", pos: "center 60%" },
        { src: "photos/bareng/3.jpg", caption: "Softie 2026, agak maksa 😆", pos: "center 60%" },
        { src: "photos/bareng/7.jpg", caption: "Softie zaman SMK 🧸" },
        { src: "photos/bareng/8.jpg", caption: "Softie 2025 🎬", pos: "center 40%" },
        { src: "photos/bareng/4.jpg", caption: "Rame-rame zaman SMK 📸", wide: true },
        { src: "photos/bareng/6.jpg", caption: "Perpisahan SMK 🎓", pos: "center 40%" },
        { src: "photos/bareng/9.jpg", caption: "Virgine, Andini & Tiwi 💛", wide: true },
        { src: "photos/bareng/5.jpg", caption: "Menang lomba kitaa, Oktober kemarin 🏆", wide: true },
      ],
    },
    {
      title: "Berdua aja 👯",
      note: "",
      photos: [
        { src: "photos/berdua/11.jpg", caption: "Preman TKJ 4 😎", wide: true },
        { src: "photos/berdua/12.jpg", caption: "Virgine pertama kali ikut Natal, 2024 🎄" },
        { src: "photos/berdua/7.jpg", caption: "Photobooth berdua 🎞️", pos: "center 20%" },
      ],
    },
    {
      title: "Kesayangan ortu 🏡",
      note: "",
      photos: [
        { src: "photos/bareng/10.jpg", caption: "Virgine kesayangan ortu 🥰", pos: "center 60%" },
        { src: "photos/bareng/11.jpg", caption: "Masih kesayangan ortu 💐" },
      ],
    },
    {
      title: "Igin, 21 tahun 🌟",
      note: "Makin cantik, makin periang 💛",
      photos: [
        { src: "photos/sekarang/14.jpg", caption: "Ketawa andalan 😆", pos: "center 30%" },
        { src: "photos/sekarang/15.jpg", caption: "Pose mikir dulu 🤔", pos: "center 30%" },
        { src: "photos/sekarang/18.jpg", caption: "Malang 2k26 ✨" },
        { src: "photos/sekarang/16.jpg", caption: "Malang 2026 💛", pos: "center 60%" },
        { src: "photos/sekarang/17.jpg", caption: "Kuning lagi, pasti 💛", pos: "center 65%" },
        { src: "photos/sekarang/6.jpg", caption: "Gaya dulu 💪", pos: "center 30%" },
        { src: "photos/sekarang/5.jpg", caption: "Senyum hitam putih 🖤", pos: "center 40%" },
        { src: "photos/sekarang/20.jpg", caption: "Dua hp, warna menyala gojreng 📱", pos: "center 35%" },
      ],
    },
    {
      title: "Pap-pap dari Igin 📸",
      note: "Koleksi pap yang Igin kirim ke Tiwi 😆",
      photos: [
        { src: "photos/sekarang/11.jpg", caption: "Pap 😗", pos: "center 60%" },
        { src: "photos/sekarang/8.jpg", caption: "Pap habis gunting rambut ✂️", wide: true, pos: "center 30%" },
        { src: "photos/sekarang/12.jpg", caption: "Papp lagi 🤔", pos: "center 40%" },
        { src: "photos/sekarang/7.jpg", caption: "Entah pap dari kapan haha 😆" },
        { src: "photos/sekarang/9.jpg", caption: "Pap magang pas SMK 💼" },
        { src: "photos/sekarang/10.jpg", caption: "Masih magang SMK 🌿" },
        { src: "photos/sekarang/19.jpg", caption: "Pap nangis pas magang 🥲", pos: "center 60%" },
      ],
    },
  ],

  // "Dulu & sekarang": two photos side by side with an arrow in between
  thenNow: {
    title: "Dulu & sekarang",
    then: { src: "photos/kecil/1.jpg", caption: "Igin kecil 👶", label: "Dulu" },
    now: { src: "photos/sekarang/13.jpg", caption: "Igin, 21 tahun 🌟", label: "Sekarang", pos: "center 25%" },
  },

  // Big closing screen at the end of the page.
  // All photos on the page fly in and form the age (21) above the title. mosaic: false turns that off.
  finale: {
    title: "Love u, Ginnn! 💛",
    text: "Selamat ulang tahun ya, Virgine sayang! Lancar-lancar kuliahnya sampai wisuda nanti. Tuhan Yesus berkati Virgine selalu. ❤️",
  },

  // Lanterns after the finale: Igin types a wish and it flies up into the night sky. Nothing is saved anywhere.
  lanterns: {
    title: "Sekarang giliran Igin 🏮",
    note: "Tulis satu harapan buat umur 21, terus terbangkan. Tenang, tidak ada yang bisa baca, Tiwi juga tidak 🤫",
    placeholder: "Di umur 21 ini, aku berharap…",
    button: "Terbangkan 🏮",
    done: "Sudah terbang! Amin 🙏✨",
  },

  // One last chat at the very bottom (same sender as the opening chat).
  // Voice note: put an audio file in this folder and add a line like { voice: "voice.mp3", length: "0:24" }
  outro: {
    messages: [
      "udah sampai bawah ko? 🥹",
      "makasih udah baca sampai habis yaa Gin",
      "maaf kalau websitenya masih banyak kurangnya, Tiwi kerjain di sela-sela skripsi HAHAHA 😭",
      "foto sama videonya juga baru segini, padahal masih banyak banget yang mau Tiwi taruh",
      "pokoknya panjang umur, sehat selalu, lancar kuliah sampai wisuda 🎓",
      "love u Ginnn 💛",
      "🫰🏼🫰🏼🫰🏼",
    ],
  },

  // Memory videos: put the file in videos/ or paste a YouTube link.
  // year: label on top · portrait: true for vertical videos · poster: still image shown before playing
  // soon: "text" → a placeholder card instead of a video (for a celebration that hasn't happened yet)
  videosTitle: "Ultah Igin dari tahun ke tahun 🎂",
  videosNote: "Tiap tahun dirayain, tiap tahun ada videonya 😆 Videonya baru segini yang Tiwi punya, sisanya nanti nyusul ya 🤭",
  videos: [
    { year: "2024", src: "videos/ultah-2024.mp4", poster: "videos/ultah-2024.jpg", portrait: true, caption: "HBD Igin, pepe perempuan periang 🎉" },
    { year: "2025", src: "videos/ultah-2025.mp4", poster: "videos/ultah-2025.jpg", portrait: true, caption: "Ultah Igin putri kayangan takari 👑" },
    { year: "2026", soon: "Soon… 🤫", caption: "tunggu yaaa, Gin!" },
  ],

  // A second group of videos that aren't birthday ones (landscape is fine here). Remove this block to hide it.
  moreVideos: {
    title: "Video random kita 🎥",
    note: "Bukan video ultah, tapi justru momen random begini yang nanti paling Tiwi kangen 🥹 Dokumentasi kita sebenarnya jauh lebih banyak, tapi untuk sekarang cukup ini dulu ya, Gin 💛",
    videos: [
      { year: "Almet 🎓", src: "videos/ambil-almet.mp4", poster: "videos/ambil-almet.jpg", caption: "Temenin Igin ambil almet… walaupun ujung-ujungnya Tiwi tunggu di swkk karena Igin sudah ada teman 😆" },
      { year: "SMK 🎒", src: "videos/smk-random.mp4", poster: "videos/smk-random.jpg", caption: "Zaman SMK: percakapan yang sangat sangat tidak jelas 😆" },
      { year: "Makan 🍜", src: "videos/makan-bareng.mp4", poster: "videos/makan-bareng.jpg", portrait: true, caption: "Makan bareng, met makan Ginnn 😋" },
      { year: "Dikunci 🔒", src: "videos/igin-dikunci.mp4", poster: "videos/igin-dikunci.jpg", portrait: true, caption: "Igin Tiwi kunci di luar, gara-gara tidak habiskan tahu tek HAHAHAHA 😤" },
      { year: "Konser 🎤", src: "videos/igin-nyanyi.mp4", poster: "videos/igin-nyanyi.jpg", portrait: true, caption: "Siapa yang menyakitimu, Virgine? Suara toa-nya akhirnya kepakai 😆" },
    ],
  },

  // Heartfelt card between the albums and the videos
  heartNote: {
    title: "Igin keren banget pas pelayanan 🙏",
    text: "Kemarin Tiwi ikut Igin ke gereja Advent, dan itu pertama kalinya Tiwi lihat langsung Igin pelayanan.\nWaww. Jujur, rasanya bangga banget, Gin. Mungkin buat Igin itu sudah biasa, tapi buat Tiwi yang baru lihat langsung, Igin keren banget 💛\nSayangnya Tiwi tidak sempat dokumentasi, huhuhu 😭 Tapi momen itu Tiwi simpan di kepala, dan sudah Tiwi tulis di sini supaya Igin tahu.",
  },

  // Closing note under the photos & videos
  closingNote: {
    title: "Sebenarnya masih banyaaak 🤭",
    text: "Tiwi punya banyak banget dokumentasi Igin yang lucu-lucu, hehehe.\nTapi untuk sekarang, foto dan video yang ada ini dulu yang Tiwi masukkan.\nHope u like ya, Gin! Love u, love u, love u more 💛",
  },

  // Wishes from friends — the section stays hidden while this list is empty.
  // Example: { from: "Nama", msg: "Ucapannya..." },
  wishes: [],

  // kebun bunga yang mekar, sebelum mozaik angka
  garden: {
    title: "Bunga buat Igin 🌼",
    hint: "Tap bunganya, ada harapan buat Igin 🌱",
    wishes: [
      "Semoga Igin sehat terus 🌼",
      "Semoga magang dan urusan kampusnya lancar 🎓",
      "Semoga Igin periang terus 💛",
      "Semoga ketawanya tetap kencang 😆",
      "Semoga apa yang Igin doakan diam-diam terkabul ✨",
      "Semoga selalu ada orang baik di dekat Igin 🤍",
      "Semoga capeknya cepat hilang, senangnya lama tinggal 🌤️",
      "Semoga kita masih sering makan bareng 🍽️",
      "Selamat 21, Gin. Sayang Igin banyak-banyak 🌻",
    ],
  },
};
