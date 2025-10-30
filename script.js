document.addEventListener("DOMContentLoaded", () => {
  // Tombol promo
  const promoBtn = document.getElementById("promoBtn");
  promoBtn.addEventListener("click", () => {
    alert("🎉 Promo Spesial Hari Ini!\nBeli 2 produk, gratis 1 snack hewan lucu 🐾💗");
  });

  // Form kontak
  const form = document.getElementById("formKontak");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Terima kasih sudah menghubungi PawPals 💕\nKami akan segera membalas pesan Anda!");
    form.reset();
  });
});