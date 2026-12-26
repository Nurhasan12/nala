<div align="center">
  <img src="docs/nala-icon.png" alt="Nala Logo" width="96" height="96" />

  <h1>Nala</h1>

  <p><strong>Dynamic Island, 7 Desktop Widgets, dan Utilitas Produktivitas Native untuk macOS.</strong></p>

  <p>
    Satu aplikasi native yang menyulap notch MacBook menjadi pusat kendali musik, file, fokus, dan pengingat harian — dirancang ringan di memori, nyaris tanpa beban saat idle, dan ramah baterai.
  </p>

  <p>
    <a href="https://nurhasan12.github.io/nala/"><strong>🌐 Website &amp; Demo Interaktif</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/Nurhasan12/nala/releases/latest"><strong>⬇️ Download Terbaru</strong></a>
    &nbsp;·&nbsp;
    <a href="RELEASE_NOTES.md"><strong>📋 Catatan Rilis</strong></a>
    &nbsp;·&nbsp;
    <a href="SECURITY.md"><strong>🔒 Keamanan &amp; Privasi</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/github/v/release/Nurhasan12/nala?label=Versi&color=2563eb&style=flat-square" alt="Latest Release" />
    <img src="https://img.shields.io/badge/macOS-14.0%20Sonoma%2B-111827?style=flat-square&logo=apple&logoColor=white" alt="macOS 14+" />
    <img src="https://img.shields.io/badge/Arsitektur-Apple%20Silicon%20%26%20Intel-111827?style=flat-square" alt="Universal" />
    <img src="https://img.shields.io/badge/Bahasa-Indonesia%20%7C%20English-111827?style=flat-square" alt="ID & EN" />
    <img src="https://img.shields.io/badge/Harga-Gratis-16a34a?style=flat-square" alt="Gratis" />
  </p>
</div>

---

## Kenapa Nala?

Banyak aplikasi produktivitas macOS berjalan berat di background atau memaksa kamu memasang beberapa aplikasi terpisah. **Nala** dibangun sepenuhnya secara native dengan **SwiftUI, AppKit, dan WidgetKit** agar terasa menyatu dengan macOS:

- **Native & Ultra-Ringan** — Tanpa framework web berat, animasi mulus, dan ukuran aplikasi tetap ringkas.
- **Hemat Memori & Ramah Baterai** — Arsitektur berbasis event yang tidur saat poni tertutup, serta langsung melepas memori pemrosesan alat berat setelah selesai dipakai.
- **Privasi Utama & Offline-First** — OCR teks, hapus background, konversi/kompres file, jadwal sholat, dan riwayat clipboard diproses sepenuhnya secara lokal di Mac tanpa akun atau pengumpulan data pribadi.
- **Dukungan Multi-Bahasa** — Tersedia dalam **Bahasa Indonesia**, **English**, atau otomatis mengikuti bahasa sistem macOS.

---

## Fitur Utama

### 1. Dynamic Island (Poni Interaktif)
Arahkan kursor ke area poni atas untuk membuka pusat kendali cepat bergaya *frosted glass* native macOS (otomatis tersembunyi saat mode layar penuh).

| Fitur | Ringkasan |
|---|---|
| **Musik & Lirik Tersinkronisasi** | Mendukung **Spotify**, **Apple Music**, serta **YouTube & YouTube Music di browser** (Safari, Chrome, Arc, Brave, Edge) lengkap dengan lirik berjalan di poni terbuka maupun tertutup, sinkronisasi seek, dan deteksi iklan otomatis. |
| **File Shelf & Alat Olah File** | Tarik-lepas file dan tangkap screenshot terbaru secara otomatis. Langsung **Bagikan / AirDrop**, **Hapus Background offline (PNG)**, **Konversi JPG / PNG**, **Kompres gambar & PDF (Kecil / Sedang / Tinggi)**, **Gabung PDF**, dan **OCR teks** dari toolbar ikon ringkas. |
| **Fokus Chronograph** | **Pomodoro**, **Timer**, dan **Stopwatch** presisi lengkap dengan indikator hitung mundur ringkas di sayap poni saat tertutup. |
| **Utilitas Instan** | **Scan Teks Layar (OCR)**, **Color Picker (`#HEX`)**, **Mode Cermin Cepat** (tetap terbuka sampai kamu matikan), **Catatan & To-Do Deadline**, serta **Clipboard History** khusus memori yang otomatis melewati password/OTP. |
| **Ekspresi Karakter & Notifikasi Halus** | 8 ekspresi karakter kontekstual di poni dan notifikasi ikon minimalis untuk screenshot, charger/baterai, perangkat audio, waktu sholat, serta pembaruan aplikasi. |

---

### 2. 7 Desktop Widgets Native (*Obsidian Liquid Glass*)
Terintegrasi langsung dengan **WidgetKit macOS** — klik kanan di Desktop → **Edit Widgets...** → cari **Nala**:

1. **Countdown & Progres Tahun** — Pantau target tanggal penting dan progres tahun berjalan.
2. **Status Sistem & Baterai** — Pantau CPU, memori, penyimpanan, dan kesehatan baterai.
3. **Jadwal Sholat (100% Offline)** — Hitung waktu sholat otomatis tanpa butuh koneksi internet.
4. **Kutipan Harian** — Pengingat motivasi singkat yang berganti setiap hari.
5. **Focus / Pomodoro Timer** — Hitung mundur sesi fokus langsung di desktop.
6. **One Thing & Habit Tracker** — Fokus pada satu prioritas utama dan kebiasaan harian.
7. **Kalender Bulan Minimalis** — Tampilan kalender ringkas bergaya kaca gelap.

---

### 3. Menu Bar Ringkas
Akses cepat status fokus, jadwal sholat berikutnya, kontrol cepat, dan pengaturan aplikasi langsung dari Menu Bar tanpa mengganggu alur kerja.

---

## Instalasi (macOS 14.0 Sonoma atau Lebih Baru)

### Opsi 1 — Instalasi 1 Baris di Terminal *(Direkomendasikan)*
Buka **Terminal** (`⌘ + Space` → ketik `Terminal` → Enter), lalu jalankan:

```bash
curl -fsSL https://raw.githubusercontent.com/Nurhasan12/nala/main/scripts/install.sh | bash
```

Installer akan otomatis mengunduh rilis terbaru, memverifikasi integritas file (**SHA256**), memasang **`Nala.app`** ke folder `Applications`, mendaftarkan ke-7 widget, dan langsung menjalankan Nala.

### Opsi 2 — Instalasi Manual (`.dmg`)
1. Unduh **`Nala-macOS.dmg`** *(Universal: Apple Silicon & Intel)* dari halaman **[Releases](https://github.com/Nurhasan12/nala/releases/latest)**.
2. Buka file `.dmg` dan seret **`Nala.app`** ke folder **`Applications`**.
3. Karena Nala dibagikan gratis tanpa notarization berbayar Apple Developer, jalankan perintah ini satu kali di Terminal bila macOS menampilkan peringatan saat pertama kali dibuka:
   ```bash
   xattr -cr /Applications/Nala.app
   ```

<details>
<summary><strong>Verifikasi integritas file secara manual (opsional)</strong></summary>

```bash
shasum -a 256 -c Nala-macOS.dmg.sha256
```

</details>

---

## Privasi & Keamanan
- Tanpa akun wajib, tanpa pelacakan iklan, dan tanpa pengumpulan data pribadi (statistik penggunaan anonim bersifat opsional dan dapat dimatikan kapan saja di Pengaturan).
- Seluruh pemrosesan OCR, penghapusan background, kompresi/konversi file, dan jadwal sholat berjalan **100% offline** di perangkat kamu.
- Riwayat clipboard hanya disimpan di memori sementara (tidak ditulis ke disk) dan otomatis mengabaikan data sensitif dari password manager.

Informasi lengkap mengenai izin sistem dan kebijakan keamanan tersedia di [SECURITY.md](SECURITY.md).

---

## Lisensi & Hak Cipta
Copyright © 2026 **Nurhasan**. All Rights Reserved.  
Nala gratis digunakan untuk pemakaian pribadi maupun profesional. Penyalinan ulang atau distribusi kembali tanpa izin tertulis tidak diperkenankan.
