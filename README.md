# Nala

**Nala** adalah aplikasi native macOS (SwiftUI + AppKit + WidgetKit) yang menggabungkan **Poni Interaktif (Dynamic Island)**, **7 Native Desktop Widgets (Obsidian Liquid Glass)**, dan **Menu Bar Ringkas** dalam satu aplikasi tunggal yang ultra-ringan (~3,3 MB) dan hemat baterai.

**Website Resmi & Demo Interaktif:** [https://nurhasan12.github.io/nala/](https://nurhasan12.github.io/nala/)

---

## Fitur Utama

### 1. Poni Interaktif (Dynamic Island)
- **Menyatu dengan Notch MacBook:** Animasi *spring* halus dengan *frosted glass* native macOS dan otomatis bersembunyi saat mode *fullscreen*.
- **Wajah Minimalis:** Mata di sayap kiri–kanan poni yang sesekali berkedip dan tersenyum (`◡`) setelah poni ditutup (serta ekspresi senang `^ ^` saat menyelesaikan tugas *One Thing*).
- **Notifikasi Ikon Minimalis (0% Polling):**
  - **Screenshot (`⌘⇧3` / `⌘⇧4`):** Deteksi instan level kernel (`kqueue`) menampilkan thumbnail mini + centang hijau (`✓`), dan otomatis masuk ke **File Shelf**.
  - **Copy Teks (`⌘C`):** Ikon clipboard + centang (`✓`) singkat (otomatis melewati item rahasia dari password manager).
  - **Charger & Baterai:** Event hardware IOKit (colok/cabut, 20%, 100%).
  - **AirPods / Audio Eksternal:** Event CoreAudio tanpa izin Bluetooth.
  - **Masuk Waktu Sholat:** Notifikasi lembut tepat di bawah poni.
  - **Pembaruan Aplikasi Otomatis:** Cek rilis baru GitHub maksimal 1× sehari.
- **Utilitas 1-Klik di Poni:**
  - **Scan Teks Layar & Gambar (OCR Offline):** Ekstrak teks dengan Apple `Vision` (100% offline).
  - **Color Picker (`#HEX`):** Pipet warna `NSColorSampler` bawaan macOS.
  - **Quick Mirror (Cermin Kamera):** Kamera mati total saat diam & otomatis berhenti saat poni ditutup (atau 45 detik).
  - **Fokus Chronograph (`Pomodoro` · `Timer` · `Stopwatch`).**
  - **Catatan & To-Do Deadline + Launch at Login.**
- **Musik & Synced Lyrics:** Mendukung **Spotify** (dengan sinkronisasi seek cepat & deteksi iklan otomatis), **Apple Music**, serta **YouTube / YouTube Music di browser** + lirik tersinkronisasi dari [LRCLIB](https://lrclib.net).
- **File Shelf (Drag & Drop + Olah File Native):** OCR teks, kompres gambar & PDF, gabung gambar/PDF jadi 1 PDF.
- **Clipboard History (RAM-Only):** Riwayat 15 teks terakhir di memori saja (tanpa menulis ke disk & mengabaikan password manager).

### 2. 7 Widget Native macOS (WidgetKit — Obsidian Liquid Glass)
1. **Countdown & Progres Tahun**
2. **Status Sistem & Baterai**
3. **Jadwal Sholat (100% Offline)**
4. **Kutipan Harian**
5. **Focus / Pomodoro Timer**
6. **One Thing & Habit Tracker**
7. **Kalender Bulan Minimalis**

---

## Download & Install (macOS 14.0 Sonoma+)

### Cara 1 — 1 Baris di Terminal *(Direkomendasikan · Verifikasi SHA256 Otomatis)*
Buka aplikasi **Terminal** di Mac (`⌘ + Space` → ketik `Terminal` → Enter), tempel perintah ini, lalu tekan **Enter**:
```bash
curl -fsSL https://raw.githubusercontent.com/Nurhasan12/nala/main/scripts/install.sh | bash
```
Script ini otomatis mengunduh rilis terbaru, memverifikasi checksum **SHA256**, memasang **`Nala.app`** ke `Applications`, membersihkan atribut karantina, mendaftarkan ke-7 widget, lalu langsung membuka Nala.

### Cara 2 — Download Manual (`.dmg`)
1. Buka halaman **[Releases](https://github.com/Nurhasan12/nala/releases)** lalu unduh **`Nala-macOS.dmg`** *(Universal: Apple Silicon M1–M4 & Intel)*.
2. *(Opsional)* Verifikasi integritas dengan file `.sha256`: `shasum -a 256 -c Nala-macOS.dmg.sha256`.
3. Buka file `.dmg` dan seret **`Nala.app`** ke folder **`Applications`**.
4. Karena Nala dibagikan gratis tanpa sertifikat notarization berbayar Apple Developer, jalankan perintah ini satu kali di Terminal jika macOS menampilkan peringatan saat pertama dibuka:
   ```bash
   xattr -cr /Applications/Nala.app
   ```

---

## Keamanan & Privasi
Detail kebijakan keamanan, daftar izin, dan cara pelaporan bug keamanan tersedia di [SECURITY.md](SECURITY.md).

---

## Hak Cipta
Copyright © 2026 Nurhasan. All Rights Reserved.
Aplikasi Nala gratis digunakan; penyalinan atau distribusi ulang tanpa izin tertulis tidak diperkenankan.
