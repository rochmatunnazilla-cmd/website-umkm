"use strict";

console.log("P10 JavaScript aktif");

// Data produk
const produkUmkm = [
  {
    nama: "Buket Uang",
    kategori: "Buket Hadiah",
    harga: 75000,
    stok: 10,
    gambar: "assets/images/buket-uang.jpg",
    unggulan: true,
    deskripsi: "Buket uang yang cocok diberikan sebagai hadiah ulang tahun, wisuda, dan momen spesial."
  },
  {
    nama: "Buket Boneka",
    kategori: "Buket Hadiah",
    harga: 85000,
    stok: 4,
    gambar: "assets/images/buket-boneka.jpg",
    unggulan: true,
    deskripsi: "Buket boneka dengan tampilan manis untuk orang tersayang."
  },
  {
    nama: "Buket Bunga Artificial",
    kategori: "Buket Bunga",
    harga: 70000,
    stok: 8,
    gambar: "assets/images/buket-artificial.jpg",
    unggulan: true,
    deskripsi: "Buket bunga artificial yang cantik sebagai hadiah untuk berbagai kesempatan."
  },
  {
    nama: "Buket Bunga Satin",
    kategori: "Buket Bunga",
    harga: 100000,
    stok: 0,
    gambar: "assets/images/buket-satin.jpg",
    unggulan: false,
    deskripsi: "Buket bunga satin dengan tampilan elegan untuk momen istimewa."
  },
  {
    nama: "Buket Snack",
    kategori: "Buket Hadiah",
    harga: 60000,
    stok: 3,
    gambar: "assets/images/buket-snack.jpg",
    unggulan: true,
    deskripsi: "Buket snack yang unik dan cocok untuk hadiah menyenangkan."
  },
  {
    nama: "Buket Custom",
    kategori: "Buket Custom",
    harga: 80000,
    stok: 12,
    gambar: "assets/images/buket-custom.jpg",
    unggulan: false,
    deskripsi: "Buket yang dapat disesuaikan dengan keinginan dan kebutuhanmu."
  },
  {
    nama: "Hampers Hari Guru",
    kategori: "Hampers",
    harga: 55000,
    stok: 6,
    gambar: "assets/images/hampers-hari-guru.jpg",
    unggulan: false,
    deskripsi: "Hampers sebagai ungkapan terima kasih untuk guru tercinta."
  },
  {
    nama: "Hampers Scrapframe",
    kategori: "Hampers",
    harga: 175000,
    stok: 2,
    gambar: "assets/images/hampers-scrapframe.jpg",
    unggulan: true,
    deskripsi: "Hampers scrapframe untuk menyimpan kenangan bersama orang tersayang."
  },
  {
    nama: "Hampers Wisuda",
    kategori: "Hampers",
    harga: 185000,
    stok: 5,
    gambar: "assets/images/hampers-wisuda.jpg",
    unggulan: true,
    deskripsi: "Hampers spesial untuk merayakan kelulusan dan memberikan ucapan selamat."
  }
];

// Function format harga Rupiah
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

// Function status stok
function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "warning" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

// Switch untuk menentukan label kategori
function labelKategori(kategori) {
  switch (kategori) {
    case "Buket Hadiah":
      return "Buket hadiah pilihan";

    case "Buket Bunga":
      return "Koleksi buket bunga";

    case "Buket Custom":
      return "Buket sesuai pesanan";

    case "Hampers":
      return "Hampers spesial";

    default:
      return "Produk UMKM";
  }
}

// Function membuat kartu produk
function buatKartuProduk(produk) {
  const status = statusStok(produk.stok);
  const kategori = labelKategori(produk.kategori);

  const labelAksi = produk.stok > 0
    ? "Siap dipesan"
    : "Hubungi admin";

  const badgeUnggulan = produk.unggulan
    ? `<span class="product-badge">Produk Unggulan</span>`
    : "";

  return `
    <article class="product-card js-product-card">
      ${badgeUnggulan}

      <h3>${produk.nama}</h3>

      <p>${produk.deskripsi}</p>

      <p class="kategori-produk">${kategori}</p>

      <p class="price">
        ${formatRupiah(produk.harga)}
      </p>

      <span class="stock-badge ${status.className}">
        ${status.label}
      </span>

      <p>${labelAksi}</p>

      <div class="card-actions">
        <a class="button" href="kontak.html">Beli</a>
        <a href="#harga-title">Detail</a>
      </div>
    </article>
  `;
}

// Debugging dengan for each
produkUmkm.forEach((produk) => {
  console.log(
    "Debug produk:",
    produk.nama,
    "stok:",
    produk.stok
  );
});

// Menampilkan tabel data produk
console.table(produkUmkm);

// Function Render produk
function renderProduk() {
  const grid = document.querySelector("#produk-dinamis");
  const ringkasan = document.querySelector("#produk-ringkasan");
  const unggulan = document.querySelector("#produk-unggulan");

  if (!grid || !ringkasan || !unggulan) {
    console.warn("Target render produk belum lengkap.");
    return;
  }

  // Filter produk yang stoknya tersedia
  const produkTersedia = produkUmkm.filter(
    (produk) => produk.stok > 0
  );

  // Mencari produk unggulan pertama
  const produkUnggulan = produkUmkm.find(
    (produk) => produk.unggulan === true
  );

  // Mengubah produk menjadi HTML
  const markupProduk = produkTersedia
    .map(buatKartuProduk)
    .join("");

  // Menampilkan produk
  grid.innerHTML = markupProduk;

  // Menampilkan ringkasan
  ringkasan.textContent =
    `${produkTersedia.length} produk tersedia dari ${produkUmkm.length} data.`;

  // Menampilkan produk unggulan
  unggulan.textContent = produkUnggulan
    ? `Produk unggulan: ${produkUnggulan.nama}`
    : "Belum ada produk unggulan.";

  // Debugging hasil render
  console.log("Jumlah produk tersedia:", produkTersedia.length);
  console.log("Produk unggulan:", produkUnggulan);

  console.table(produkUmkm);
}
// Jalankan render setelah dokumen siap
document.addEventListener("DOMContentLoaded", renderProduk);