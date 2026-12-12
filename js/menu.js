import { sepetSayaciniGuncelle } from "./depolama.js";
import { MENU_URUNLERI } from "./menuVerisi.js";
import { urunListesiniCiz } from "./menuEkrani.js";
import { sepetiCiz } from "./sepet.js";

let seciliKategori = "Tümü";
let aramaMetni = "";

const FAVORI_ANAHTARI = "lilyum_favoriler";

function favorileriGetir() {
  try {
    return JSON.parse(localStorage.getItem(FAVORI_ANAHTARI)) || [];
  } catch {
    return [];
  }
}

function favorileriCiz() {
  const favoriAlani = document.getElementById("favori-listesi");
  if (!favoriAlani) return;

  const favoriler = favorileriGetir();

  const favoriUrunler = MENU_URUNLERI.filter((urun) =>
    favoriler.some((id) => String(id) === String(urun.id))
  );

  if (favoriUrunler.length === 0) {
    favoriAlani.innerHTML =
      '<p class="aciklama">Henüz favorin yok. Bir kalbe dokunarak ekle. ♡</p>';
    return;
  }

  urunListesiniCiz(
    favoriUrunler,
    "favori-listesi",
    () => {
      sepetiCiz("sepet-icerik");
    },
    filtreleVeCiz
  );
}

function filtreleVeCiz() {
  const filtreli = MENU_URUNLERI.filter((urun) => {
    const kategoriUygun =
      seciliKategori === "Tümü" ||
      urun.kategori === seciliKategori;

    const aranan = aramaMetni.trim().toLowerCase();

    const aramaUygun =
      aranan === "" ||
      urun.ad.toLowerCase().includes(aranan) ||
      urun.aciklama.toLowerCase().includes(aranan);

    return kategoriUygun && aramaUygun;
  });

  urunListesiniCiz(
    filtreli,
    "menu-listesi",
    () => {
      sepetiCiz("sepet-icerik");
    },
    filtreleVeCiz
  );

  favorileriCiz();
}

function kategoriButonlariniKur() {
  const butonlar = document.querySelectorAll(".filtre-btn");

  butonlar.forEach((btn) => {
    btn.addEventListener("click", () => {
      seciliKategori = btn.dataset.kategori || "Tümü";

      butonlar.forEach((b) => {
        b.classList.remove("buton-ana");
        b.classList.add("buton-ikincil");
      });

      btn.classList.remove("buton-ikincil");
      btn.classList.add("buton-ana");

      filtreleVeCiz();
    });
  });
}

function aramaKutusunuKur() {
  const aramaInput = document.getElementById("urun-arama");

  if (!aramaInput) return;

  aramaInput.addEventListener("input", (e) => {
    aramaMetni = e.target.value;
    filtreleVeCiz();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  sepetSayaciniGuncelle();
  sepetiCiz("sepet-icerik");
  kategoriButonlariniKur();
  aramaKutusunuKur();
  filtreleVeCiz();
});