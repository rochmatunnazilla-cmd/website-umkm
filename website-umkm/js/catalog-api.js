"use strict";
// P13 - Fetch API dan JSON

// Lokasi file JSON
const DATA_URL = "data/products.json";

// DOM Selection
const produkGrid = document.querySelector("#produk-dinamis");
const produkStatus = document.querySelector("#catalog-status");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

// Data produk dari JSON
let products = [];
let activeCategory = "Semua";

// Helper Functions

// Format harga ke Rupiah
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

// Menentukan status stok produk
function statusStok(stok) {
  if (stok <= 0) {
    return {
      label: "Habis",
      className: "warning"
    };
  }

  if (stok <= 5) {
    return {
      label: "Stok terbatas",
      className: "warning"
    };
  }

  return {
    label: "Tersedia",
    className: ""
  };
}

// Mengatur pesan dan status katalog
function setStatus(state, message) {
  if (!produkStatus) return;

  produkStatus.className = "catalog-status";

  if (state) {
    produkStatus.classList.add(state);
  }

  produkStatus.textContent = message;
}

// Membuat Elemen Produk
function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card", "js-product-card");

  // Badge produk unggulan
  if (produk.featured) {
    const badge = document.createElement("span");
    badge.classList.add("product-badge");
    badge.textContent = "Produk Unggulan";
    card.append(badge);
  }

  // Gambar produk
  const image = document.createElement("img");
  image.classList.add("product-image");
  image.src = produk.image;
  image.alt = produk.name;
  image.loading = "lazy";
  card.append(image);

  // Nama produk
  const title = document.createElement("h3");
  title.textContent = produk.name;
  card.append(title);

  // Deskripsi produk
  const description = document.createElement("p");
  description.textContent = produk.description;
  card.append(description);

  // Kategori produk
  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = produk.category;
  card.append(category);

  // Harga produk
  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.price);
  card.append(price);

  // Status stok
  const status = statusStok(produk.stock);
  const stock = document.createElement("span");
  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;
  card.append(stock);

  // Informasi aksi produk
  const actionText = document.createElement("p");
  actionText.textContent = produk.stock > 0
    ? "Siap dipesan"
    : "Hubungi admin";
  card.append(actionText);

  // Tombol aksi
  const actions = document.createElement("div");
  actions.classList.add("card-actions");

  const buyLink = document.createElement("a");
  buyLink.classList.add("button");
  buyLink.href = "kontak.html";
  buyLink.textContent = "Beli";

  const detailLink = document.createElement("a");
  detailLink.href = "#harga-title";
  detailLink.textContent = "Detail";

  actions.append(buyLink, detailLink);
  card.append(actions);

  return card;
}

// Empty State

function buatEmptyState(kategori) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = `Belum ada produk pada kategori ${kategori}.`;

  return empty;
}

// Render Produk
function renderProduk(items) {
  if (!produkGrid) return;

  // Menghapus tampilan sebelumnya
  produkGrid.replaceChildren();

  // Memperbarui ringkasan
  if (produkRingkasan) {
    produkRingkasan.textContent =
      `${items.length} produk ditampilkan dari ${products.length} data.`;
  }

  // Memperbarui produk unggulan
  if (produkUnggulan) {
    const unggulan = items.find((produk) => produk.featured);

    produkUnggulan.textContent = unggulan
      ? `Produk unggulan: ${unggulan.name}`
      : "Belum ada produk unggulan pada kategori ini.";
  }

  // Empty state jika tidak ada produk
  if (items.length === 0) {
    produkGrid.append(buatEmptyState(activeCategory));

    setStatus(
      "success",
      "Data berhasil dimuat, tetapi produk tidak ditemukan."
    );

    return;
  }

  // Menampilkan kartu produk
  items.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  setStatus("success", `${items.length} produk ditampilkan.`);
}

// Filter Kategori
function applyFilter(kategori) {
  activeCategory = kategori;

  const produkTampil = kategori === "Semua"
    ? products
    : products.filter((produk) => produk.category === kategori);

  renderProduk(produkTampil);
}

// Fetch Data Produk
async function loadProducts() {
  try {
    // Loading state
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    // Memeriksa status HTTP
    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    // Mengubah response menjadi data JSON
    const data = await response.json();

    // Memastikan data berbentuk array
    if (!Array.isArray(data)) {
      throw new Error("Format data produk harus berupa array.");
    }

    // Menyimpan data hasil fetch
    products = data;

    // Menampilkan produk
    applyFilter(activeCategory);

    // Menampilkan data di Console
    console.table(products);
  } catch (error) {
    // Menampilkan error di Console
    console.error("Gagal memuat produk:", error);

    // Menghapus tampilan produk
    if (produkGrid) {
      produkGrid.replaceChildren();
    }

    // Memperbarui ringkasan
    if (produkRingkasan) {
      produkRingkasan.textContent =
        "Data produk belum dapat ditampilkan.";
    }

    // Memperbarui informasi unggulan
    if (produkUnggulan) {
      produkUnggulan.textContent =
        "Produk unggulan belum tersedia.";
    }

    // Error state
    setStatus("error", `Gagal memuat produk. ${error.message}`);
  }
}

// Event Listener Filter

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    const kategori = tombolAktif.dataset.filter || "Semua";

    // Menghapus class aktif dari semua tombol
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    // Menambahkan class aktif
    tombolAktif.classList.add("is-active");

    // Menampilkan produk sesuai kategori
    applyFilter(kategori);
  });
});

// Menjalankan Fetch

loadProducts();