/* =========================================================
   TETAPAN SISTEM KSP — edit fail ini sahaja bila perlu
   ========================================================= */
window.KSP_CONFIG = {
  // 1) Tampal URL Web App Google Apps Script di sini (berakhir dengan /exec)
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzpDMy-GgpB-H_VfP91a3mB2aIWaMxD7Ghm3S--cGDY_FwUsyfxeZWST_VDDZg_-5Bp/exec",

  // 2) Tahun laporan KSP — automatik ikut tahun semasa (KSP tahun N menilai data tahun N-1).
  //    Borang juga membenarkan tahun lepas untuk hantaran lewat.
  TAHUN: Math.max(2026, new Date().getFullYear()),
  TAHUN_MULA: 2026,
  TAHUN_AKHIR: 2030,   // senarai Tahun Laporan KSP dalam borang (tambah bila perlu)

  // 3) Maklumat hubungan (dipaparkan pada borang)
  HUBUNGI_NAMA: "Urus Setia KSP, Ibu Pejabat JTM",
  HUBUNGI_EMEL: "sitiaishah@mohr.gov.my",
  HUBUNGI_TELEFON: "", // contoh: "03-8886 5000" — biarkan kosong jika tiada

  // 5) Wilayah setiap lokasi (untuk carta dashboard)
  WILAYAH: {
    "Utara": ["JMTI", "Kulim", "Taiping", "Jitra", "Ipoh", "Kangar", "Kepala Batas", "Perai", "Nibong Tebal"],
    "Tengah": ["Ibu Pejabat", "Shah Alam", "Kuala Lumpur", "Pedas", "Kuala Langat"],
    "Selatan": ["PROTON", "Batu Pahat", "Bukit Katil", "Pasir Gudang", "Tangkak", "Selandar", "Mersing"],
    "Pantai Timur": ["Kemaman", "Jerantut", "Kota Bharu", "Kuala Terengganu", "Kuantan", "Marang"],
    "Sabah, Sarawak & Labuan": ["Bintulu", "Labuan", "Kota Kinabalu", "Kota Samarahan", "Miri", "Sandakan", "Serian"]
  },

  // 4) Senarai lokasi (rujukan: Lokasi Persijilan ISO 9001:2015 JTM)
  KAMPUS: [
    "Ibu Pejabat JTM",
    "JMTI (Japan-Malaysia Technical Institute)",
    "PROTON Institute (Institut Teknologi Automotif Termaju PROTON)",
    "ADTEC JTM Kampus Batu Pahat",
    "ADTEC JTM Kampus Bintulu",
    "ADTEC JTM Kampus Bukit Katil",
    "ADTEC JTM Kampus Ipoh",
    "ADTEC JTM Kampus Jerantut",
    "ADTEC JTM Kampus Jitra",
    "ADTEC JTM Kampus Kangar",
    "ADTEC JTM Kampus Kemaman",
    "ADTEC JTM Kampus Kepala Batas",
    "ADTEC JTM Kampus Kota Bharu",
    "ADTEC JTM Kampus Kota Kinabalu",
    "ADTEC JTM Kampus Kota Samarahan",
    "ADTEC JTM Kampus Kuala Langat",
    "ADTEC JTM Kampus Kuala Lumpur",
    "ADTEC JTM Kampus Kuala Terengganu",
    "ADTEC JTM Kampus Kuantan",
    "ADTEC JTM Kampus Kulim",
    "ADTEC JTM Kampus Labuan",
    "ADTEC JTM Kampus Marang",
    "ADTEC JTM Kampus Mersing",
    "ADTEC JTM Kampus Miri",
    "ADTEC JTM Kampus Nibong Tebal",
    "ADTEC JTM Kampus Pasir Gudang",
    "ADTEC JTM Kampus Pedas",
    "ADTEC JTM Kampus Perai",
    "ADTEC JTM Kampus Sandakan",
    "ADTEC JTM Kampus Selandar",
    "ADTEC JTM Kampus Serian",
    "ADTEC JTM Kampus Shah Alam",
    "ADTEC JTM Kampus Taiping",
    "ADTEC JTM Kampus Tangkak"
  ]
};
