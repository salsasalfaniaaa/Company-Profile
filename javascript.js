// JAVASCRIPT TAB INTERAKTIF OTOMATIS
document.addEventListener("DOMContentLoaded", function () {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // 1. Ambil ID target dari atribut data-tab
      const targetId = this.getAttribute("data-tab");

      if (!targetId) return;

      // 2. Hapus class 'active' dari semua tombol
      tabButtons.forEach((btn) => btn.classList.remove("active"));

      // 3. Hapus class 'active' dari semua isi tab
      tabPanes.forEach((pane) => pane.classList.remove("active"));

      // 4. Tambahkan class 'active' pada tombol & isi tab yang diklik
      this.classList.add("active");
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add("active");
      }
    });
  });
});