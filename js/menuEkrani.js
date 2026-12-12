import { sepeteEkle } from "./sepet.js";

const FAVORI_ANAHTARI = "lilyum_favoriler";

function favorileriGetir() {
  try {
    return JSON.parse(localStorage.getItem(FAVORI_ANAHTARI)) || [];
  } catch {
    return [];
  }
}

function favorileriKaydet(favoriler) {
  try {
    localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriler));
  } catch {
    // depolama kapalıysa sessizce geç
  }
}

function favoriMi(id) {
  return favorileriGetir().some((favori) => String(favori) === String(id));
}

export function urunKartOlustur(urun, onEkle, onFavoriDegisti) {
  const kart = document.createElement("article");
  kart.className = "kart";

  const secili = favoriMi(urun.id);

  kart.innerHTML = `
    <img src="${urun.gorsel}" alt="${urun.ad}">

    <div class="kart-ust-satir">
      <h3>${urun.ad}</h3>
      <span class="fiyat">${urun.fiyat} TL</span>
    </div>

    <p class="aciklama">${urun.aciklama}</p>

    <button
      type="button"
      class="favori-btn ${secili ? "favori-secili" : ""}"
      aria-pressed="${secili}"
      title="Favorilere ekle">
      ${secili ? "♥ Favorilerimde" : "♡ Favorilere ekle"}
    </button>

    <button
      type="button"
      class="buton-ana sepete-ekle-btn"
      data-id="${urun.id}">
      Sepete ekle
    </button>
  `;

  const favoriBtn = kart.querySelector(".favori-btn");

  favoriBtn.addEventListener("click", () => {
    let favoriler = favorileriGetir();

    if (favoriMi(urun.id)) {
      favoriler = favoriler.filter(
        (id) => String(id) !== String(urun.id)
      );
    } else {
      favoriler.push(urun.id);
    }

    favorileriKaydet(favoriler);

    const aktif = favoriMi(urun.id);

    favoriBtn.classList.toggle("favori-secili", aktif);
    favoriBtn.setAttribute("aria-pressed", String(aktif));
    favoriBtn.textContent = aktif
      ? "♥ Favorilerimde"
      : "♡ Favorilere ekle";

    if (typeof onFavoriDegisti === "function") {
      onFavoriDegisti(urun);
    }
  });

  const ekleBtn = kart.querySelector(".sepete-ekle-btn");

  ekleBtn.addEventListener("click", () => {
    sepeteEkle(urun.id);

    if (typeof onEkle === "function") {
      onEkle(urun);
    }
  });

  return kart;
}

export function urunListesiniCiz(urunler, hedefId, onEkle, onFavoriDegisti) {
  const kapsayici = document.getElementById(hedefId);

  if (!kapsayici) return;

  kapsayici.innerHTML = "";

  if (urunler.length === 0) {
    kapsayici.innerHTML = `
      <p class="aciklama">
        Aradığınız kritere uygun ürün bulunamadı.
      </p>
    `;
    return;
  }

  urunler.forEach((urun) => {
    kapsayici.appendChild(
      urunKartOlustur(urun, onEkle, onFavoriDegisti)
    );
  });
}