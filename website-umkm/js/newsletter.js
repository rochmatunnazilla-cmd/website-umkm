"use strict";

(() => {
  // KEY PENYIMPANAN NEWSLETTER
  const NEWSLETTER_KEY = "nai-zell-newsletter";

  // DOM SELECTION
  const newsletterForm = document.querySelector(
    "#form-newsletter"
  );

  // Memeriksa ketersediaan form
  if (!newsletterForm) return;

  const emailInput = newsletterForm.querySelector(
    'input[type="email"]'
  );

  const status = newsletterForm.querySelector(
    "#newsletter-status"
  );

  // MENYIMPAN DATA NEWSLETTER
  function simpanNewsletter() {
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    const dataNewsletter = {
      email: emailInput.value.trim(),
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        NEWSLETTER_KEY,
        JSON.stringify(dataNewsletter)
      );

      status.textContent =
        "Berhasil berlangganan informasi nai_zell.id.";

      console.log("Newsletter berhasil disimpan.");

      newsletterForm.reset();
    } catch (error) {
      console.warn(
        "Newsletter gagal disimpan.",
        error
      );

      status.textContent =
        "Newsletter gagal disimpan.";
    }
  }

  // MEMBACA KEMBALI DATA NEWSLETTER
  function muatNewsletter() {
    try {
      const tersimpan = localStorage.getItem(
        NEWSLETTER_KEY
      );

      if (!tersimpan) {
        status.textContent =
          "Belum ada data newsletter tersimpan.";
        return;
      }

      const dataNewsletter = JSON.parse(tersimpan);

      if (
        !dataNewsletter ||
        typeof dataNewsletter !== "object" ||
        typeof dataNewsletter.email !== "string"
      ) {
        throw new Error("Data newsletter tidak valid.");
      }

      status.textContent =
        "Data newsletter sebelumnya berhasil dibaca.";

      console.log(
        "Data newsletter berhasil dimuat.",
        dataNewsletter
      );
    } catch (error) {
      console.warn(
        "Data newsletter tidak valid.",
        error
      );

      status.textContent =
        "Data newsletter tidak dapat dibaca.";

      try {
        localStorage.removeItem(NEWSLETTER_KEY);
      } catch (storageError) {
        console.warn(
          "Data gagal dihapus.",
          storageError
        );
      }
    }
  }

  // EVENT SUBMIT NEWSLETTER
  newsletterForm.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      simpanNewsletter();
    }
  );

  // MEMUAT DATA SAAT HALAMAN DIBUKA
  muatNewsletter();
})();