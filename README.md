# KidzZone

Website edukasi interaktif untuk anak TK (4-6 tahun) bertema **belajar sambil bermain**. Dibangun dengan React + Vite + TypeScript + Tailwind CSS.

## Fitur (MVP — Fase 1, 2, 3, 4, 5, 6, 7, 9A, 9B)

KidzZone mendukung **3 kelompok usia**, dengan konten yang menyesuaikan:

### TK (4-6 tahun) — 4 pulau, 12 mini-game

  **Drag & Drop**
  - **Tebak Awalan** — cocokkan huruf dengan gambar (26 huruf A-Z).
  - **Hitung Buah** — drag angka yang benar ke keranjang (1-12).
  - **Sortir Warna** — kelompokkan benda ke 7 keranjang warna.
  - **Rumah Hewan** — antar hewan ke 6 habitat (laut, hutan, langit, kutub, gurun, padang).

  **Memory Matching**
  - **Memori Huruf** — pasangan huruf besar & kecil.
  - **Memori Angka** — angka & jumlah benda.
  - **Memori Bentuk** — pasangan kartu bentuk yang sama.
  - **Memori Alam** — hewan & makanan kesukaannya.

  **Arcade**
  - **Tangkap Huruf** — tangkap huruf yang benar saat jatuh.
  - **Pop Balon** — pop balon urut dari angka 1.
  - **Pelari Bentuk** — kumpulkan bentuk yang diminta saja.
  - **Tumbuhkan Tanaman** — siram tanaman saat haus.

### SD Awal (7-9 tahun) & SD Akhir (10-12 tahun) — 8 zona, 16 mini-game

Konten sama, tapi **kesulitan menyesuaikan** kelompok usia.

  **Zona Matematika**
  - **Hitung Cepat** — soal aritmatika dengan numpad on-screen. SD Awal: ±, ×. SD Akhir: ×, ÷, pecahan.
  - **Soal Cerita** — paragraf pendek + pilihan ganda (~30 cerita pool).

  **Zona Bahasa Indonesia**
  - **Susun Kata** — susun huruf jadi kata sesuai gambar (~30 kata pool).
  - **Baca & Jawab** — paragraf + pertanyaan comprehension (12 paragraf pool).

  **Zona Bahasa Inggris** (UI Indonesia, konten Inggris)
  - **Word Match** — cocokkan kata Inggris dengan emoji (~50 kata).
  - **Dengar & Pilih** — TTS browser baca kata, pilih ejaan yang benar.

  **Zona IPA**
  - **Tubuh & Fungsi** — cocokkan organ tubuh dengan fungsinya (15 organ).
  - **Siklus Air** — susun urutan: penguapan → kondensasi → presipitasi → pengumpulan.

  **Zona Logika & Coding**
  - **Block Code** — drag perintah agar robot 🤖 sampai ke 🎯 (5 level per usia). SD Akhir bisa pakai loop.
  - **Pola Lanjutan** — lanjutkan urutan angka/bentuk (~30 pola pool).

  **Zona Geografi Indonesia** (Fase 9B)
  - **Tebak Ibukota** — cocokkan provinsi dengan ibukotanya (25 provinsi).
  - **Khas Daerah** — kenali rumah adat, makanan khas, & tarian tradisional setiap provinsi.

  **Zona Sejarah** (Fase 9B)
  - **Pahlawan Kita** — quiz tentang 10 pahlawan & jasanya.
  - **Garis Waktu** — urutkan peristiwa sejarah Indonesia (Budi Utomo → Sumpah Pemuda → Proklamasi → dst).

  **Zona Cerita** (Fase 9B)
  - **Cerita Pilihan** — cerita interaktif bercabang dengan pesan moral (3 cerita berbeda, banyak ending).
  - **Kuis Kilat** — jawab sebanyak mungkin dalam 60 detik (matematika + pengetahuan umum).

### Fitur Umum

- **Akun orang tua** (Firebase Auth) dengan sinkronisasi progres lintas device via Firestore.
- **Dashboard orang tua**: statistik per anak, progres per pulau/zona, koleksi lencana, edit profil & ganti kelas.
- **20 lencana otomatis** dengan modal selebrasi (umum + per-pulau TK + per-zona SD).
- **Multi profil anak**, masing-masing punya kelas (TK / SD Awal / SD Akhir).
- Maskot ramah (Kio si Rubah) sebagai pemandu.
- Efek suara generatif + tombol mute, animasi konfeti saat menang.
- Mode online (Firestore) atau offline (localStorage), otomatis switch berdasarkan login.

## Cara Menjalankan

Pastikan Node.js ≥ 18 sudah terpasang.

```bash
npm install
npm run dev
```

Lalu buka [http://localhost:5173](http://localhost:5173).

## Build Produksi

```bash
npm run build
npm run preview
```

## Deploy

KidzZone siap deploy ke beberapa platform. Pilih salah satu:

### Option 1: Vercel (paling cepat)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) → New Project → Import dari GitHub
3. **Tambahkan Environment Variables** (Settings → Environment Variables) — copy dari `.env.local`:
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, dst.
4. Deploy. Vercel auto-detect Vite, config sudah ada di `vercel.json`.

### Option 2: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```

Config sudah ada di `firebase.json` & `.firebaserc`. Pastikan domain Firebase Auth diizinkan di Console → Auth → Authorized domains.

### Option 3: Netlify

Drag & drop folder `dist/` setelah `npm run build`. Tambahkan environment variables di Site Settings.

## Struktur Folder

```
src/
├─ App.tsx                 # routing utama
├─ main.tsx                # entry point
├─ routes/                 # halaman: Landing, ProfileSelect, IslandMap, IslandPage
├─ games/
│  ├─ shared/              # GameShell, DnDWrapper (komponen reusable)
│  ├─ letters/             # LetterMatch
│  ├─ numbers/             # CountTheFruit
│  ├─ colors/              # ColorSort
│  └─ science/             # AnimalHabitat
├─ components/
│  ├─ layout/              # TopBar
│  └─ ui/                  # BigButton, Modal, Mascot, Stars, ProgressBar, ConfettiBurst
├─ hooks/                  # useSound
├─ lib/                    # storage (LocalStorage adapter), sound (WebAudio)
├─ store/                  # kidStore (Zustand)
├─ data/                   # konfigurasi pulau & game
├─ types/                  # tipe TypeScript
└─ styles/                 # globals.css
```

## Roadmap

- [x] **Fase 1** — Pondasi proyek, tema, komponen UI dasar
- [x] **Fase 2** — Firebase Auth (email/password) + Firestore sinkron progres
- [x] **Fase 3** — Landing, pilih profil, peta pulau, halaman pulau
- [x] **Fase 4** — 4 game drag & drop TK
- [x] **Fase 5** — 4 game memory matching TK
- [x] **Fase 6** — 4 mini-game arcade TK
- [x] **Fase 7** — Dashboard orang tua & sistem lencana
- [x] **Fase 9A** — Multi-level (TK / SD Awal / SD Akhir) + 5 zona SD inti (10 game)
- [x] **Fase 9B** — 3 zona SD tambahan: Geografi, Sejarah, Cerita (6 game)
- [x] **Fase 9C** — 24 game tambahan (2 per zona) + perluasan pool soal
- [x] **Fase 8** — Polish: lazy-load Firebase, PWA, lupa password, deploy config

## Setup Firebase

1. **Salin** `.env.example` ke `.env.local` dan isi dengan kunci proyek Firebase Anda.
2. Di [Firebase Console](https://console.firebase.google.com), aktifkan:
   - **Authentication → Sign-in method → Email/Password** (Enable).
   - **Firestore Database** (mode production).
3. Buka tab **Firestore → Rules**, salin isi [`firestore.rules`](./firestore.rules), lalu **Publish**.
4. Jalankan `npm run dev`. Klik tombol "👤 Orang Tua" di pojok kanan atas landing page untuk daftar/login.

> Tanpa setup Firebase, aplikasi tetap jalan dalam mode offline (progres tersimpan di `localStorage`).

## Migrasi ke Firebase Nanti

Storage diakses lewat abstraksi `StorageAdapter` di `src/lib/storage.ts`. Saat orang tua login, sistem otomatis menukar adapter aktif dari `localStorageAdapter` ke `firestoreAdapter` (lihat `src/store/authStore.ts:33`). Saat logout, kembali ke localStorage. Tidak ada perubahan yang diperlukan di kode game maupun store.

## Lisensi & Aset

Lihat [`ASSETS.md`](./ASSETS.md) untuk daftar aset & lisensinya. Saat ini semua visual menggunakan emoji Unicode + SVG inline, dan suara dihasilkan via Web Audio API — sehingga proyek tidak menyertakan file media eksternal apa pun.
# Kidzzone
