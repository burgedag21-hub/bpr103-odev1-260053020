// js/acilis.js
// Site açılırken lilyum çiçeği açılır, yaprakları dağılır ve site yavaşça görünür.
// Tek başına çalışır: HTML ve CSS'i kendisi ekler.

(function () {
  // Her yenilemede görmek istersen false yap
   var ANAHTAR = "lilyum_acilis_goruldu";

  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (SADECE_BIR_KEZ && sessionStorage.getItem(ANAHTAR)) return;
    sessionStorage.setItem(ANAHTAR, "1");
  } catch (e) {
    // depolama kapalıysa animasyon yine çalışsın
  }

  // ---------- CSS ----------
  var css = `
    .lilyum-acilis {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 18px;
      background: radial-gradient(circle at 50% 45%, #fff7fa 0%, #fdeaf1 100%);
      transition: opacity 1.1s ease;
      cursor: pointer;
    }
    .lilyum-acilis.bitiyor { opacity: 0; pointer-events: none; }

    .lilyum-acilis svg {
      width: min(62vw, 300px);
      height: auto;
      overflow: visible;
    }

    .lilyum-acilis .yaprak {
      transform-origin: 0 0;
      transform: rotate(var(--a)) scale(0);
      opacity: 0;
      animation: lilyum-ac 1s cubic-bezier(.2, .8, .3, 1) forwards;
      animation-delay: calc(var(--i) * 0.07s);
    }
    .lilyum-acilis.dagil .yaprak {
      animation: lilyum-dagil 1.2s cubic-bezier(.5, 0, .8, .6) forwards;
      animation-delay: calc(var(--i) * 0.04s);
    }

    .lilyum-acilis .organ {
      transform-origin: 0 0;
      opacity: 0;
      animation: lilyum-organ-ac .8s ease 1.1s forwards;
    }
    .lilyum-acilis.dagil .organ {
      animation: lilyum-organ-git .8s ease forwards;
    }

    .lilyum-acilis .acilis-yazi {
      margin: 0;
      font-family: "Playfair Display", Georgia, serif;
      font-size: 1.6rem;
      letter-spacing: .08em;
      color: #d94f7c;
      opacity: 0;
      animation: lilyum-yazi 1s ease 1s forwards;
    }

    @keyframes lilyum-ac {
      from { transform: rotate(var(--a)) scale(0); opacity: 0; }
      to   { transform: rotate(var(--a)) scale(var(--s)); opacity: 1; }
    }
    @keyframes lilyum-dagil {
      from { transform: rotate(var(--a)) translateY(0) rotate(0deg) scale(var(--s)); opacity: 1; }
      to   { transform: rotate(var(--a)) translateY(-300px) rotate(var(--r)) scale(.5); opacity: 0; }
    }
    @keyframes lilyum-organ-ac {
      from { opacity: 0; transform: scale(.4); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes lilyum-organ-git {
      from { opacity: 1; transform: scale(1); }
      to   { opacity: 0; transform: scale(1.5); }
    }
    @keyframes lilyum-yazi {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;

  var stil = document.createElement("style");
  stil.textContent = css;
  document.head.appendChild(stil);

  // ---------- Çiçek (SVG) ----------
  var yapraklar = "";
  var i;

  // Dış 6 yaprak
  for (i = 0; i < 6; i++) {
    yapraklar += yaprak(i * 60, 1, i, (i % 2 ? 1 : -1) * (40 + i * 9));
  }
  // İç 6 yaprak (daha küçük, arada)
  for (i = 0; i < 6; i++) {
    yapraklar += yaprak(30 + i * 60, 0.72, i + 6, (i % 2 ? -1 : 1) * (55 + i * 8));
  }

  function yaprak(aci, olcek, sira, donus) {
    return (
      '<g class="yaprak" style="--a:' + aci + "deg;--s:" + olcek + ";--i:" + sira + ";--r:" + donus + 'deg">' +
        '<path d="M0 0 C-24 -22 -30 -58 0 -90 C30 -58 24 -22 0 0Z" fill="url(#lilyumDolgu)" stroke="#c43d6b" stroke-opacity=".35" stroke-width=".8"/>' +
        '<path d="M0 -6 L0 -70" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round" fill="none"/>' +
      "</g>"
    );
  }

  // Ortadaki organlar (yaprakların üstünde)
  var organlar = '<g class="organ">';
  for (i = 0; i < 6; i++) {
    organlar +=
      '<g transform="rotate(' + (15 + i * 60) + ')">' +
        '<line x1="0" y1="0" x2="0" y2="-34" stroke="#eaa9bd" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="0" cy="-37" rx="3" ry="6" fill="#d9822b"/>' +
      "</g>";
  }
  organlar += "</g>";

  var svg =
    '<svg viewBox="-100 -100 200 200" aria-hidden="true">' +
      "<defs>" +
        '<linearGradient id="lilyumDolgu" x1="0" y1="1" x2="0" y2="0">' +
          '<stop offset="0" stop-color="#d94f7c"/>' +
          '<stop offset=".55" stop-color="#f3a6bf"/>' +
          '<stop offset="1" stop-color="#ffeaf1"/>' +
        "</linearGradient>" +
      "</defs>" +
      yapraklar +
      organlar +
    "</svg>";

  // ---------- Kaplama ----------
  var kaplama = document.createElement("div");
  kaplama.className = "lilyum-acilis";
  kaplama.setAttribute("aria-hidden", "true");
  kaplama.innerHTML = svg + '<p class="acilis-yazi">Lilyum Kafe</p>';

  // body henüz yokken bile eklenebilsin diye html elementine ekliyoruz
  document.documentElement.appendChild(kaplama);
  document.documentElement.style.overflow = "hidden";

  // ---------- Zamanlama ----------
  var zamanlar = [];
  var bitti = false;

  function kaldir() {
    if (kaplama.parentNode) kaplama.parentNode.removeChild(kaplama);
    document.documentElement.style.overflow = "";
  }

  function bitir(hizli) {
    if (bitti) return;
    bitti = true;
    zamanlar.forEach(clearTimeout);
    kaplama.classList.add("dagil", "bitiyor");
    setTimeout(kaldir, hizli ? 1200 : 1200);
  }

  zamanlar.push(setTimeout(function () { kaplama.classList.add("dagil"); }, 2200));
  zamanlar.push(setTimeout(function () { bitir(false); }, 2900));

  // Tıklayınca geç
  kaplama.addEventListener("click", function () { bitir(true); });
})();
