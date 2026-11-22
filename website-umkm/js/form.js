"use strict";
// p12
// DOM SELECTION
const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const statusPreferensi = document.querySelector("#status-preferensi");

const fields = [
  "nama",
  "email",
  "whatsapp",
  "paket",
  "pesan",
  "setuju",
].map((id) => document.querySelector(`#${id}`));

const waktuInputs = document.querySelectorAll(
  'input[name="waktu"]'
);
const topikInputs = document.querySelectorAll(
  'input[name="topik"]'
);
const channelInputs = document.querySelectorAll(
  "[data-channel]"
);
const STORAGE_KEY = "nai-zell-preferensi-kontak";

// HELPER PESAN ERROR
function getFieldError(field) {
  const validity = field.validity;
  if (validity.valueMissing) {
    return "Bagian ini wajib diisi.";
  }
  if (validity.typeMismatch) {
    return "Format data belum sesuai.";
  }
  if (validity.tooShort) {
    return `Isi minimal ${field.minLength} karakter.`;
  }
  if (validity.patternMismatch) {
    return "Format nomor WhatsApp belum sesuai.";
  }
  return "";
}

// MENAMPILKAN ERROR
function tampilkanError(field, pesan) {
  const error = document.querySelector(
    `#${field.id}-error`
  );

  field.setCustomValidity(pesan);

  field.setAttribute(
    "aria-invalid",
    pesan ? "true" : "false"
  );

  if (error) {
    error.textContent = pesan;
  }
}


// VALIDASI FIELD
function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

// VALIDASI RADIO GROUP
function validasiGrup(inputs, errorId, namaGrup) {
  const daftarInput = Array.from(inputs);
  const inputPertama = daftarInput[0];
  const error = document.querySelector(`#${errorId}`);
  if (!inputPertama) return false;
  daftarInput.forEach((input) => {
    input.setCustomValidity("");
  });
  const terpilih = daftarInput.some(
    (input) => input.checked
  );
  const pesan = terpilih
    ? ""
    : `Silakan pilih ${namaGrup}.`;
  inputPertama.setCustomValidity(pesan);
  daftarInput.forEach((input) => {
    input.setAttribute(
      "aria-invalid",
      pesan ? "true" : "false"
    );
  });

  if (error) {
    error.textContent = pesan;
  }

  return terpilih;
}

// VALIDASI SELURUH FORM
function validasiSemua() {
  const hasilField = fields.map((field) =>
    validasiField(field)
  );

  const waktuValid = validasiGrup(
    waktuInputs,
    "waktu-error",
    "waktu yang diinginkan"
  );

  const topikValid = validasiGrup(
    topikInputs,
    "topik-error",
    "topik pertanyaan"
  );

  return (
    hasilField.every(Boolean) &&
    waktuValid &&
    topikValid &&
    form.checkValidity()
  );
}

// PREVIEW DATA
function tampilkanPreview() {
  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `WhatsApp: ${data.get("whatsapp")}`,
    `Paket: ${data.get("paket")}`,
    `Waktu Kontak: ${data.get("waktu")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  preview.hidden = false;

  formFeedback.textContent =
    "Form valid. Preview berhasil dibuat.";

  formFeedback.classList.add("success");
}

// MENYIMPAN PREFERENSI
function simpanPreferensi() {
  const data = new FormData(form);

  const channels = Array.from(
    document.querySelectorAll("[data-channel]:checked")
  ).map((input) => input.value);

  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    channels: channels,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(preferensi)
    );

    statusPreferensi.textContent =
      "Preferensi berhasil disimpan.";

    console.log("Preferensi berhasil disimpan.");

  } catch (error) {
    console.warn("Preferensi gagal disimpan.", error);

    statusPreferensi.textContent =
      "Preferensi gagal disimpan.";
  }
}


// MEMUAT PREFERENSI
function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);

    if (
      !preferensi ||
      typeof preferensi !== "object" ||
      Array.isArray(preferensi)
    ) {
      throw new Error("Data preferensi tidak valid.");
    }

    const paket = document.querySelector("#paket");

    const paketAda = Array.from(paket.options).some(
      (option) => option.value === preferensi.paket
    );

    if (paketAda) {
      paket.value = preferensi.paket;
    }

    const topik = Array.from(topikInputs).find(
      (input) => input.value === preferensi.topik
    );

    if (topik) {
      topik.checked = true;
    }

    channelInputs.forEach((input) => {
      input.checked =
        Array.isArray(preferensi.channels) &&
        preferensi.channels.includes(input.value);
    });

    statusPreferensi.textContent =
      "Preferensi berhasil dimuat.";

    console.log("Preferensi berhasil dimuat.");

  } catch (error) {
    console.warn("Preferensi tidak valid.", error);

    localStorage.removeItem(STORAGE_KEY);
  }
}

// MENGHAPUS PREFERENSI
function hapusPreferensi() {
  try {
    localStorage.removeItem(STORAGE_KEY);

    channelInputs.forEach((input) => {
      input.checked = false;
    });

    document.querySelector("#paket").value = "";

    topikInputs.forEach((input) => {
      input.checked = false;
    });

    statusPreferensi.textContent =
      "Preferensi berhasil dihapus.";

    console.log("Preferensi berhasil dihapus.");

  } catch (error) {
    console.warn("Preferensi gagal dihapus.", error);
  }
}


// EVENT SUBMIT FORM
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = validasiSemua();

  if (!semuaValid) {
    formFeedback.textContent =
      "Periksa kembali bagian yang ditandai.";

    formFeedback.classList.remove("success");

    preview.hidden = false;
    preview.textContent =
      "Preview akan muncul setelah form valid.";

    form.reportValidity();

    form.querySelector(":invalid")?.focus();

    return;
  }

  tampilkanPreview();
});


// MEMPERBARUI ERROR KETIKA INPUT DIUBAH
form.addEventListener("input", (event) => {
  const field = event.target;

  if (
    fields.includes(field) &&
    field.getAttribute("aria-invalid") === "true"
  ) {
    validasiField(field);
  }

  if (
    waktuInputs[0]?.getAttribute("aria-invalid") === "true"
  ) {
    validasiGrup(
      waktuInputs,
      "waktu-error",
      "waktu yang diinginkan"
    );
  }

  if (
    topikInputs[0]?.getAttribute("aria-invalid") === "true"
  ) {
    validasiGrup(
      topikInputs,
      "topik-error",
      "topik pertanyaan"
    );
  }
});


// EVENT TOMBOL PREFERENSI
document
  .querySelector("#simpan-preferensi")
  .addEventListener("click", simpanPreferensi);

document
  .querySelector("#hapus-preferensi")
  .addEventListener("click", hapusPreferensi);


// MENJALANKAN SAAT HALAMAN DIBUKA
preview.hidden = false;

muatPreferensi();