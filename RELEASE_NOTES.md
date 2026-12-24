### Apa yang Baru di v1.1.0

- **Sinkronisasi Lirik Spotify Saat Loncat/Seek:** Lirik kini otomatis mengikuti posisi baru (<1 detik) saat kamu loncat menit maju/mundur di Spotify, bahkan saat Spotify tidak mengirim notifikasi event.
- **Deteksi Iklan Spotify Otomatis:** Iklan Spotify (`spotify:ad:` maupun iklan tanpa artist/album) langsung terdeteksi, lirik dijeda otomatis (tidak lagi lanjut memutar lirik lagu sebelumnya), dan tampil badge **IKLAN** di Notch.
- **Timing Lirik Lebih Presisi:** Menghapus lead offset berlebih (`+0.45s` → `0.10s`), menambahkan deteksi buffering & koreksi drift halus, matching LRCLIB berdasarkan album/versi rilis, serta dukungan LRC `[offset:±ms]`, multi-timestamp, dan Enhanced LRC.
- **Perbaikan Tampilan Thumbnail File Shelf:** Screenshot super lebar kini terpotong rapi di dalam kartu masing-masing tanpa lagi melebar atau menumpuk kartu di sebelahnya.
- **Peningkatan Keamanan & Privasi:** Clipboard History kini otomatis melewati password/OTP dari password manager (1Password, Bitwarden, iCloud Keychain, dll.), validasi ketat HTTPS/host GitHub pada Update Checker, izin file lokal `0600`, dan verifikasi otomatis checksum **SHA256** di `install.sh`.
