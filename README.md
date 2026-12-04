# Sistem Laporan KSP — JTM

**Pautan rasmi**
- Borang: https://zulhisham-aviation.github.io/ksp-jtm/borang/
- Dashboard: https://zulhisham-aviation.github.io/ksp-jtm/dashboard/

Borang dalam talian dan dashboard untuk mengumpul **Laporan Kajian Semula Pengurusan (KSP)** daripada Ibu Pejabat dan kampus ADTEC JTM.

| Bahagian | Di mana | Fungsi |
|---|---|---|
| Laman web (borang + dashboard) | GitHub Pages (repo `ksp-jtm`, Public) | Kampus isi borang; urus setia lihat dashboard |
| Data hantaran | Google Sheet dalam Google Drive `zulhisham@jtm.gov.my` | Tempat simpan semua jawapan (PERSENDIRIAN) |
| Penghubung | Google Apps Script (dalam Google Sheet tersebut) | Terima data borang & hantar ke dashboard |

**Tiada data pemohon disimpan dalam GitHub.** GitHub hanya menyimpan kod laman web.

---

## Langkah 1 — Sediakan Google Sheet (±10 minit)

1. Log masuk Google dengan **zulhisham@jtm.gov.my** → buka <https://sheets.new>.
2. Namakan fail: `Data Laporan KSP 2026`.
3. Menu **Extensions → Apps Script**.
4. Padam kod sedia ada, tampal semua isi fail `apps-script/Code.gs`, tekan **Save** (ikon disket).
5. Di bahagian atas, pilih fungsi **`setup`** → tekan **Run**.
   - Google akan minta kebenaran: **Review permissions → pilih akaun → Advanced → Go to project (unsafe) → Allow**. (Ini normal untuk skrip yang anda buat sendiri.)
6. Kembali ke Google Sheet — helaian **Hantaran**, **Log** dan **Tetapan** telah dicipta. Salin **Kunci Admin** dalam helaian *Tetapan* (untuk masuk dashboard).
7. Dalam Apps Script: **Deploy → New deployment** → ikon gear → **Web app**:
   - Description: `KSP 2026`
   - Execute as: **Me (zulhisham@jtm.gov.my)**
   - Who has access: **Anyone**
   - Tekan **Deploy** → salin **Web app URL** (berakhir dengan `/exec`).

> Jika pilihan **Anyone** tiada, bermakna pentadbir Google Workspace JTM menyekatnya. Minta BPM/ICT benarkan, atau gunakan akaun Gmail biasa untuk Google Sheet ini.

## Langkah 2 — Masukkan URL ke dalam kod

Buka `assets/config.js` dan tukar:

```js
APPS_SCRIPT_URL: "https://script.google.com/macros/s/XXXXXXXX/exec",
```

Semak juga senarai `KAMPUS` dan `HUBUNGI_TELEFON` dalam fail yang sama.

## Langkah 3 — Muat naik ke GitHub & aktifkan GitHub Pages (±10 minit)

1. Log masuk <https://github.com> (atau daftar dengan `zulhisham@jtm.gov.my`). Ingat **username** anda, contoh `zulhisham-jtm`.
2. Tekan **+ → New repository**:
   - Repository name: `KSP-Induk-JTM`
   - Pilih **Public**
   - Tekan **Create repository**.
3. Pada halaman repo, tekan **uploading an existing file** → seret SEMUA fail & folder daripada folder ini (`index.html`, `dashboard.html`, `assets/`, `apps-script/`, `README.md`) → **Commit changes**.
4. Pergi ke **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)** → **Save**.
5. Tunggu 1–2 minit. Laman anda akan berada di:
   - Borang: `https://USERNAME.github.io/ksp-jtm/borang/`
   - Dashboard: `https://USERNAME.github.io/ksp-jtm/dashboard/`

## Langkah 4 — Uji

1. Buka pautan borang, isi Maklumat Asas dan beberapa nombor, tekan **Hantar Laporan**.
2. Semak Google Sheet → helaian *Hantaran* ada satu baris baharu.
3. Buka dashboard → masukkan Kunci Admin → kampus tersebut ditanda **Dihantar**.
4. Padam baris ujian dalam Google Sheet sebelum edarkan pautan kepada kampus.

---

## Penggunaan harian

- **Kampus**: isi borang; draf disimpan automatik dalam pelayar. Boleh *Muat turun salinan* untuk sambung di komputer lain. Hantar semula akan **menggantikan** hantaran lama kampus itu (No. rujukan kekal sama; kiraan "Bil Hantaran" bertambah).
- **Urus setia**: dashboard tunjuk kampus yang sudah/belum hantar, peta warna pencapaian KPI berbanding sasaran, rumusan SPK, jumlah aduan & OFI/NCR, butang **Lihat laporan** (boleh cetak/simpan PDF) dan muat turun CSV/JSON.
- **Ubah tahun**: tukar `TAHUN` dalam `assets/config.js`.
- **Ubah kod Apps Script**: selepas edit, **Deploy → Manage deployments → Edit (pensel) → Version: New version → Deploy** (URL kekal sama).
- **Tukar Kunci Admin**: jalankan fungsi `tukarKunciAdmin` dalam Apps Script.
- **Padam hantaran**: dalam dashboard, tekan **🗑 Padam** pada baris kampus (perlu Kunci Admin). Kampus sendiri tidak boleh padam — mereka hanya boleh hantar semula untuk membetulkan. Setiap pemadaman direkodkan dalam helaian *Log*.
- **Tahun laporan**: KSP tahun N menilai data tahun N−1 (KSP 2026 = data 2025). Label sesi dalam borang berubah sendiri.
- **Tahun baharu (contoh 2027)**: tukar `TAHUN: 2026` kepada `TAHUN: 2027` dalam `assets/config.js` dan tukar `?v=` dalam `index.html` & `dashboard.html`. Data 2026 kekal dalam Google Sheet yang sama; pilih tahun dalam dashboard untuk melihat tahun lepas.

## Struktur fail

```
index.html          Halaman utama (pilih Borang / Dashboard)
borang/index.html   Borang laporan KSP
dashboard/index.html Dashboard urus setia
dashboard.html      Lencongan lama ke dashboard/
assets/config.js    Tetapan (URL, tahun, senarai kampus, hubungan)
assets/schema.js    Struktur soalan borang (ikut templat Excel KSP)
assets/render.js    Paparan borang/laporan
assets/form.js      Logik borang (draf, hantar)
assets/dashboard.js Logik dashboard
assets/style.css    Reka bentuk
apps-script/Code.gs Kod backend untuk Google Apps Script
```
