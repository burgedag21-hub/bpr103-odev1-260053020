import { kimlikYazdir, temaKur, mobilMenuKur } from "./ortak.js";
import { sepetSayaciniGuncelle } from "./depolama.js";
import { EKIP_UYELERI, GALERI_GORSELLERI } from "./menuVerisi.js";

function ekibiCiz() {
  const alan = document.getElementById("ekip-alani");
  if (!alan) return;

  alan.innerHTML = EKIP_UYELERI.map(
    (uye) => `
    <article class="kart">
      <img src="${uye.gorsel}" alt="${uye.ad} - ${uye.gorev}">
      <h3>${uye.ad}</h3>
      <p><strong>${uye.gorev}</strong></p>
      <p class="aciklama">${uye.ozet}</p>
    </article>
  `
  ).join("");
}

function galeriyiCiz() {
  const alan = document.getElementById("galeri-alani");
  if (!alan) return;

  alan.innerHTML = GALERI_GORSELLERI.map(
    (item) => `
    <article class="kart">
      <img src="${item.gorsel}" alt="${item.baslik}">
      <p><strong>${item.baslik}</strong></p>
    </article>
  `
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  kimlikYazdir();
  temaKur();
  mobilMenuKur();
  sepetSayaciniGuncelle();
  ekibiCiz();
  galeriyiCiz();
});
