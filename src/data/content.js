// Semua teks website ada di file ini.
// Ubah di sini saja, komponen akan mengikuti otomatis.

export const site = {
  instagram: 'arekutim.its',
  instagramUrl: 'https://instagram.com/arekutim.its',
  event: 'INI LHO ITS! 2027',
}

export const nav = [
  { id: 'arek-kutim', label: 'Filosofi' },
  { id: 'logo', label: 'Logo' },
  { id: 'kenalan', label: 'Get to Know' },
  { id: 'divisi', label: 'Divisi' },
  { id: 'rekrutmen', label: 'Rekrutmen' },
]

export const about = {
  arkits:
    'ARKITS (Arek Kutai Timur ITS) adalah forda Kutai Timur ITS yang bertujuan untuk menjadi wadah bagi Mahasiswa ITS Kutai Timur dalam membentangkan kebersamaan, mengembangkan potensi, dan mewujudkan kontribusi nyata untuk Kutai Timur.',
  ilits:
    'Ini Lho ITS (ILITS) adalah serangkaian acara yang diselenggarakan oleh Institut Teknologi Sepuluh Nopember (ITS) untuk memperkenalkan kampus dan kehidupan perkuliahan kepada siswa/i SMA/K sederajat di seluruh Indonesia. Acara ini bertujuan untuk memberikan informasi seputar fakultas, jurusan, cara masuk ITS, dan beasiswa, serta menyebarkan semangat perguruan tinggi kepada calon mahasiswa.',
  collab:
    'INI LHO ITS! 2027 X ARKITS adalah rangkaian kegiatan promosi kampus yang diselenggarakan oleh mahasiswa ITS asal Kutai Timur untuk memperkenalkan ITS, informasi jurusan, jalur masuk, dan kehidupan perkuliahan kepada siswa/i SMA/SMK sederajat di Kutai Timur sebagai bentuk kontribusi serta semangat kolaborasi dan pengabdian ARKITS kepada daerah asalnya.',
}

// Filosofi nama: ARKITS = AR(ek) K(ut)I(m) + ITS
export const nameParts = [
  {
    word: 'Arek',
    take: 'AR',
    meaning:
      'Sapaan khas Surabaya untuk "anak" atau "kawan", kota tempat kami kuliah.',
  },
  {
    word: 'Kutim',
    take: 'K',
    meaning:
      'Kutai Timur, kabupaten di Kalimantan Timur tempat kami berasal.',
  },
  {
    word: 'ITS',
    take: 'ITS',
    meaning:
      'Institut Teknologi Sepuluh Nopember, kampus yang mempertemukan kami di Surabaya.',
  },
]

export const logoParts = [
  {
    id: 'enggang',
    name: 'Enggang',
    glow: 'terracotta',
    spot: { x: 66, y: 46, r: 30 },
    text: 'Burung enggang melambangkan identitas dan kebanggaan Kutai Timur. Warna kuning, hitam, dan oranye pada burung enggang merepresentasikan optimisme, keteguhan, dan semangat mahasiswa Kutai Timur.',
  },
  {
    id: 'anggrek',
    name: 'Anggrek Hitam',
    glow: 'olive',
    spot: { x: 28, y: 30, r: 28 },
    text: 'Anggrek hitam berwarna hijau melambangkan kekayaan alam, kesuburan, dan keunikan flora Kutai Timur serta menjadi simbol kebanggaan terhadap identitas daerah.',
  },
  {
    id: 'gerigi',
    name: 'Gerigi',
    glow: 'walnut',
    spot: { x: 80, y: 52, r: 36 },
    text: 'Gerigi melambangkan identitas Institut Teknologi Sepuluh Nopember yang dipadukan dengan warna cokelat sebagai representasi keteguhan dan kestabilan ARKITS.',
  },
]

export const divisions = [
  {
    name: 'Event',
    text: [
      'Divisi yang bertanggung jawab penuh untuk mengarahkan unit-unit kerja di bawahnya, guna memastikan kelancaran pada tahap perencanaan konsep, pengoordinasian, hingga pelaksanaan teknis untuk seluruh rangkaian event INI LHO ITS! 2027.',
    ],
  },
  {
    name: 'Operational',
    short: 'OPR',
    text: [
      'Divisi Operational merupakan divisi yang bertanggung jawab dalam memastikan seluruh kebutuhan operasional kegiatan INI LHO ITS! 2027 dapat terpenuhi dan berjalan dengan baik.',
      'Divisi Operational berperan dalam mempersiapkan, mengelola, serta mengoordinasikan berbagai kebutuhan teknis, sarana dan prasarana, keamanan, kesehatan, serta konsumsi selama rangkaian kegiatan berlangsung.',
    ],
  },
  {
    name: 'Public Relation',
    text: [
      'Divisi ini menjadi ruang untuk bertemu orang baru, membangun relasi, dan mengasah kemampuan komunikasi. Terlibat langsung dalam menjalin hubungan dengan berbagai stakeholders, serta berkontribusi dalam pelaksanaan visit ke sekolah-sekolah yang ada di Kutai Timur untuk memperkenalkan ITS dan INI LHO ITS! kepada siswa/i SMA/SMK sederajat.',
    ],
  },
  {
    name: 'Fundraise',
    text: [
      'Divisi yang bertugas mengupayakan pemasukan dana melalui berbagai kegiatan kreatif dan produktif guna menunjang keberlangsungan serta kesuksesan pendanaan acara.',
    ],
  },
  {
    name: 'Media Creative',
    text: [
      'Divisi yang bertanggung jawab untuk memvisualisasikan suatu konsep menjadi video atau foto, mulai dari proses produksi hingga editing, Media Production pun mendokumentasikan jalannya acara dalam bentuk foto maupun video. Juga mengatur sosial media mulai dari ideasi, design, sampai mengelola sosial media ARKITS.',
    ],
  },
]

export const rules = [
  'Mahasiswa Aktif ITS Angkatan 2025 dan 2026 dibuktikan dengan KTM/KRSM dan berdomisili di Kutai Timur.',
  'Membaca GuideBook Open Recruitment Staff INI LHO ITS! 2027 X ARKITS.',
  'Mengisi Formulir Pendaftaran mulai tanggal 14 November 2026.',
  'Formulir pendaftaran dibuka hingga 19 November 2026, pukul 23.59 WIB (diperpanjang dari 18 November).',
]

// start/end memakai format YYYY-MM-DD. Status (selesai/berlangsung/segera)
// dihitung otomatis dari tanggal hari ini.
export const timeline = [
  { name: 'Open Recruitment', date: '14 – 19 November 2026', start: '2026-11-14', end: '2026-11-19' },
  { name: 'Announcement', date: '23 November 2026', start: '2026-11-23', end: '2026-11-23' },
  { name: 'Welcome Party', date: '28 / 29 November 2026', start: '2026-11-28', end: '2026-11-29' },
  { name: 'Rakom ARKITS', date: '11 / 12 Desember 2026', start: '2026-12-11', end: '2026-12-12' },
  // Di Figma tertulis "4-31 JANUARI 2026". Diasumsikan 2027 karena urutannya setelah Desember 2026.
  { name: 'Visit Forda', date: '4 – 31 Januari 2027', start: '2027-01-04', end: '2027-01-31' },
]

export const links = [
  { label: 'Guidebook', url: 'https://its.id/m/GuidebookOPRECILITSXARKITS2027' },
  { label: 'Formulir pendaftaran', url: 'https://its.id/m/OpenRecruitmentStaffILITSXARKITS2027' },
  { label: 'Pengumuman staff', url: 'https://its.id/m/PENGUMUMANLOLOSILITSXARKITS2027', highlight: true },
]

export const marqueeWords = ['INI LHO ITS! 2027', 'ARKITS', 'Sang Konstelator', 'Arek Kutim', 'Konstelasi', 'Kreasi']
