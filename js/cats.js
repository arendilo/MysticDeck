// Kucing lompat turun saat muncul di layar, dan saat diklik
(() => {
  const jump = cat => {
    cat.classList.remove("jump");
    void cat.getBoundingClientRect(); // ulang animasi dari awal
    cat.classList.add("jump");
  };
  document.querySelectorAll(".cat").forEach(cat => {
    cat.addEventListener("click", () => jump(cat));
    // yang dipantau pembungkusnya, supaya posisi lompatan tidak memicu ulang
    new IntersectionObserver(([e]) => e.isIntersecting && jump(cat), { threshold: 0.2 })
      .observe(cat.parentElement);
  });
})();
