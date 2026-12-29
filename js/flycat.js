// Kucing terangkat selama halaman di-scroll, turun lagi setelah dilepas
(() => {
  const cat = document.getElementById("flyCat");
  let timer, touching = false;

  const land = () => {
    if (touching) return; // jari masih nempel di layar
    cat.classList.remove("flying");
  };
  const lift = (wait = 180) => {
    cat.classList.add("flying");
    clearTimeout(timer);
    timer = setTimeout(land, wait);
  };

  addEventListener("scroll", () => lift(), { passive: true });
  addEventListener("touchstart", () => (touching = true), { passive: true });
  ["touchend", "touchcancel"].forEach(type =>
    addEventListener(type, () => {
      touching = false;
      if (cat.classList.contains("flying")) lift();
    }, { passive: true })
  );
  cat.addEventListener("click", () => lift(700));
})();
