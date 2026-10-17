document.addEventListener("DOMContentLoaded", function () {
  // Fungsi tombol promo
  const promoButton = document.querySelector("#promoButton");

  if (promoButton) {
    promoButton.addEventListener("click", function () {
      promoButton.textContent =
        "Promo: Gratis kartu ucapan untuk setiap buket!";

      console.log("Promo nai_zell.id berhasil ditampilkan.");
    });
  }

  // Fungsi menu hamburger
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");

      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Buka menu navigasi");
      });
    });
  }
});