# Website Profil UMKM - nai_zell.id (Buket & Hampers)
Website nai_zell.id merupakan website profil UMKM yang menyediakan berbagai pilihan buket dan hampers untuk berbagai momen spesial. Website ini dibuat sebagai media informasi dan promosi produk agar pengunjung dapat mengenal usaha, melihat katalog produk, serta menghubungi penjual dengan lebih mudah.

## Fitur
- Beranda yang menampilkan profil singkat UMKM.
- Halaman Tentang Kami yang berisi informasi mengenai usaha.
- Halaman Produk dengan katalog yang mengambil data dari file JSON.
- Fitur filter untuk memudahkan pencarian produk berdasarkan kategori.
- Galeri yang menampilkan dokumentasi produk.
- Formulir kontak dengan validasi input.
- Penyimpanan preferensi pengguna menggunakan Local Storage.
- Tampilan responsif dengan dukungan Bootstrap 5.

## Struktur Folder
text
pemrogramanweb-1/
│
├── README.md
│
└── website-umkm/
    ├── assets/
    │   └── images/
    ├── css/
    │   └── style.css
    ├── data/
    │   └── products.json
    ├── js/
    │   ├── app.js
    │   ├── catalog-api.js
    │   ├── form.js
    │   ├── newsletter.js
    │   └── script.js
    ├── index.html
    ├── tentang.html
    ├── produk.html
    ├── galeri.html
    └── kontak.html


## Cara Menjalankan
1. Buka folder proyek menggunakan Visual Studio Code.
2. Masuk ke folder website-umkm.
3. Jalankan file index.html menggunakan ekstensi Live Server.
4. Website akan terbuka melalui browser dan dapat digunakan secara lokal.

## Live URL
Website telah di-deploy menggunakan Vercel dan dapat diakses melalui tautan berikut:
https://website-umkm-lyart.vercel.app

## Catatan Quality Assurance
Pengujian dilakukan untuk memastikan website berjalan dengan baik pada berbagai halaman dan ukuran layar.

### 1. Pengujian Fungsional
- Seluruh halaman (Beranda, Tentang Kami, Produk, Galeri, dan Kontak) berhasil dibuka.
- Navigasi antarhalaman berjalan dengan baik.
- Filter produk dan accordion berfungsi sesuai kegunaannya.
- Data produk berhasil ditampilkan dari file JSON.

### 2. Validasi HTML dan CSS
- **HTML Validator:** Seluruh halaman HTML berhasil divalidasi tanpa error.
- **CSS Validator:** File `style.css` dinyatakan valid tanpa error, dengan 5 peringatan.

### 3. Pengujian Fitur Website
- **Console:** Tidak ditemukan error saat pemeriksaan awal.
- **Network:** File `products.json` berhasil dimuat dengan status HTTP 200.
- **Responsive:** Tampilan website telah diuji pada ukuran desktop dan mobile.
- **Keyboard:** Navigasi dapat dilakukan menggunakan tombol Tab dan Enter.
- **Application:** Local Storage ditemukan berisi data preferensi pengguna.

### 4. Hasil Lighthouse
Pengujian dilakukan pada tampilan mobile dengan hasil berikut:

| Halaman | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Beranda | 82 | 95 | 96 | 91 |
| Produk | 89 | 96 | 96 | 91 |
| Kontak | 99 | 95 | 96 | 90 |

**Catatan:** Beberapa aspek masih dapat ditingkatkan, terutama performa pemuatan halaman, kontras warna, dan optimasi SEO.