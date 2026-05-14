# Aset & Lisensi — KidzZone

Untuk MVP ini, **aset visual & audio dibuat sepenuhnya inline / generatif** agar tidak perlu mengunduh file eksternal:

- **Karakter Maskot (Kio si Rubah)** — ilustrasi inline SVG di `src/components/ui/Mascot.tsx`. Dibuat khusus untuk proyek ini.
- **Ikon objek (buah, hewan, warna, dll.)** — menggunakan **emoji standar Unicode** yang dirender oleh sistem operasi pengguna. Tidak ada file gambar yang dibundle.
- **Efek suara** — dihasilkan secara real-time dari Web Audio API (oscillator). Lihat `src/lib/sound.ts`. Tidak ada file audio yang dibundle.
- **Font** — dimuat dari Google Fonts (CDN) via `<link>` di `index.html`:
  - [Fredoka](https://fonts.google.com/specimen/Fredoka) — SIL Open Font License 1.1.
  - [Nunito](https://fonts.google.com/specimen/Nunito) — SIL Open Font License 1.1.

## Sumber Aset Eksternal yang Direkomendasikan (jika nanti ditambahkan)

Saat fase berikutnya menambahkan ilustrasi / audio sungguhan, gunakan sumber berikut beserta lisensinya:

| Aset | Sumber | Lisensi | Catatan |
|---|---|---|---|
| Ilustrasi karakter & latar | [unDraw](https://undraw.co) | [unDraw License](https://undraw.co/license) (bebas, tanpa attribution) | Cocok untuk landing & ilustrasi besar. |
| Ilustrasi gaya garis | [Open Doodles](https://www.opendoodles.com) | CC0 | Bebas dipakai komersial. |
| Animasi Lottie | [LottieFiles](https://lottiefiles.com) | Bervariasi — pilih yang **Free License** | Cek lisensi per file. |
| Ikon emoji konsisten | [OpenMoji](https://openmoji.org) | CC BY-SA 4.0 | Wajib attribution di footer / about. |
| Efek suara | [Pixabay Sound Effects](https://pixabay.com/sound-effects/) | [Pixabay Content License](https://pixabay.com/service/license-summary/) | Bebas komersial, tanpa attribution. |
| Efek suara alternatif | [Mixkit](https://mixkit.co/free-sound-effects/) | [Mixkit License](https://mixkit.co/license/) | Bebas komersial. |
| Musik latar | [Pixabay Music](https://pixabay.com/music/) | Pixabay Content License | Pilih track ceria & loop-friendly. |

## Cara Menambah Aset Eksternal

1. Unduh aset, taruh di `public/sounds/` atau `public/images/`.
2. Untuk audio: tambahkan key baru di `src/lib/sound.ts` dan buat instance `Howl` baru.
3. Untuk gambar: import dari `/sounds/...` atau `/images/...` (path absolut dari `public/`).
4. Catat sumber + lisensi di tabel di atas.
