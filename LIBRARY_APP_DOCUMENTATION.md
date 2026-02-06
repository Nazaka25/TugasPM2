# 📚 Aplikasi Perpustakaan Digital

Aplikasi perpustakaan modern yang dibangun dengan React Native dan Expo. Aplikasi ini menyediakan antarmuka yang user-friendly untuk mengelola peminjaman buku.

## ✨ Fitur Utama

Aplikasi ini memiliki **5 halaman utama** dengan fitur lengkap:

### 1. 📖 **Home (Beranda Perpustakaan)**
- Daftar buku populer dan best seller
- Statistik peminjaman (Total buku dipinjam, Buku kembali hari ini)
- Akses cepat ke fitur utama (Pinjam Baru, Cari Buku, Riwayat, Pengaturan)
- Tips dan reminder penting tentang pengembalian buku
- Tombol aksi cepat untuk setiap buku (Pinjam/Perpanjang)

### 2. 🔍 **Halaman Pencarian (Search)**
- Fitur pencarian real-time berdasarkan judul atau penulis
- Filter hasil pencarian (Terbaru, Rating Tinggi, Populer)
- Daftar lengkap semua buku di perpustakaan
- Pencarian populer untuk memudahkan pengguna
- Tampilan empty state untuk hasil yang tidak ditemukan

### 3. 📚 **Buku Saya (My Books)**
- Daftar buku yang sedang dipinjam
- Progress membaca untuk setiap buku
- Tanggal jatuh tempo dan informasi hari tersisa
- Opsi perpanjang atau kembalikan buku
- Tab untuk melihat riwayat buku yang sudah dikembalikan
- Rating sistem untuk buku yang sudah dikembalikan
- Reminder pengingat tentang denda keterlambatan

### 4. 🏷️ **Kategori Buku (Categories)**
- Grid kategori dengan 8 genre berbeda:
  - Fiksi Klasik
  - Fiksi Ilmiah
  - Fantasi
  - Romantis
  - Drama
  - Misteri
  - Self-Help
  - Biografi
- Detail kategori saat dipilih
- Jumlah buku per kategori
- Buku populer dalam setiap kategori
- Statistik koleksi perpustakaan

### 5. 👤 **Profil Pengguna (Profile)**
- Informasi lengkap pengguna:
  - Nama, Email, ID Member
  - Tanggal bergabung
  - Status keanggotaan
- Dashboard statistik:
  - Total buku dipinjam
  - Buku dikembalikan
  - Buku jatuh tempo
  - Saldo denda
- Menu pengaturan lengkap:
  - Edit Profil
  - Ubah Kata Sandi
  - Pengaturan Notifikasi
  - Riwayat Peminjaman
  - Rating & Review
  - Bantuan & FAQ
- Informasi aplikasi
- Tombol logout

## 🎨 Desain UI/UX

### Fitur Desain
- **Dark Mode Support** - Aplikasi mendukung tema gelap dan terang
- **Responsive Layout** - Desain yang menyesuaikan dengan berbagai ukuran layar
- **Color Coding** - Warna yang konsisten untuk setiap kategori dan status
- **Emoji Icons** - Ikon emoji yang friendly dan mudah dipahami
- **Interactive Components** - Tombol dan elemen interaktif yang responsif

### Palet Warna
- Primary Color: Dinamis berdasarkan tema (Light/Dark)
- Secondary Colors: Biru, Hijau, Merah, Oranye untuk berbagai status
- Status Indicators:
  - 🟢 Tersedia (Hijau)
  - 🔴 Dipinjam (Merah)
  - 🟡 Jatuh Tempo (Oranye)

## 🛠️ Teknologi yang Digunakan

- **Framework**: React Native
- **Bundler**: Expo
- **Navigation**: Expo Router dengan Tab Navigation
- **Styling**: React Native StyleSheet
- **Language**: TypeScript

## 📱 Struktur Proyek

```
my-app/
├── app/
│   ├── _layout.tsx                # Root layout
│   ├── modal.tsx                  # Modal screen
│   └── (tabs)/
│       ├── _layout.tsx            # Tab navigation layout
│       ├── index.tsx              # Home page
│       ├── search.tsx             # Search page
│       ├── mybooks.tsx            # My Books page
│       ├── categories.tsx         # Categories page
│       └── profile.tsx            # Profile page
├── components/
├── constants/
├── hooks/
└── package.json
```

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js dan npm terinstall
- Expo CLI terinstall

### Installation
```bash
cd my-app
npm install
```

### Run Development
```bash
npm start
```

Kemudian pilih:
- Tekan `i` untuk membuka di iOS simulator
- Tekan `a` untuk membuka di Android emulator
- Tekan `w` untuk membuka di web browser
- Scan QR code dengan Expo Go app untuk menjalankan di device

## 📊 Data Sample

Aplikasi menggunakan data dummy untuk demonstrasi:
- 5 buku populer di Home
- 8 buku di halaman Search
- 3 buku sedang dipinjam
- 2 buku sudah dikembalikan
- 8 kategori buku dengan jumlah buku bervariasi

## 🎯 Fitur Interaktif

✅ **Search Real-time** - Cari buku berdasarkan judul atau penulis
✅ **Filter Results** - Filter berdasarkan kriteria berbeda
✅ **Progress Tracking** - Pantau progress membaca buku
✅ **Due Date Alerts** - Informasi jatuh tempo dengan color coding
✅ **Category Selection** - Pilih kategori untuk melihat detail
✅ **Statistics Dashboard** - Lihat statistik penggunaan aplikasi
✅ **User Menu** - Menu pengaturan lengkap
✅ **Dark Mode** - Dukungan tema gelap penuh

## 💡 Tips Penggunaan

1. **Home**: Mulai dari sini untuk melihat overview perpustakaan
2. **Search**: Gunakan untuk menemukan buku spesifik yang Anda cari
3. **My Books**: Pantau buku yang sedang Anda pinjam dan tanggal kembalinya
4. **Categories**: Jelajahi kategori untuk menemukan rekomendasi buku baru
5. **Profile**: Kelola akun dan lihat riwayat peminjaman Anda

## 📝 Notes

- Semua data yang ditampilkan adalah data sample untuk demonstrasi
- Aplikasi dapat diintegrasikan dengan backend API untuk data real-time
- Fitur-fitur dapat dikembangkan lebih lanjut sesuai kebutuhan

## 👨‍💻 Author

Dibuat dengan ❤️ menggunakan React Native dan Expo

---

**Versi**: 1.0.0  
**Last Updated**: 2024
