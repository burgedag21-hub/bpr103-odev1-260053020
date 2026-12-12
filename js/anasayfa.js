import {
  kimlikYazdir,
  temaKur,
  mobilMenuKur,
  saatDurumuGuncelle
} from "./ortak.js";
import { sepetSayaciniGuncelle } from "./depolama.js";
import { MENU_URUNLERI } from "./menuVerisi.js";
import { sepeteEkle } from "./sepet.js";
import { urunListesiniCiz } from "./menuEkrani.js";

let sonOneriId = null;

function gununOnerisiniCiz() {
  const alan = document.getElementById("gunun-onerisi-alani");
  if (!alan || MENU_URUNLERI.length === 0) return;

  const adaylar = MENU_URUNLERI.filter((u) => u.id !== sonOneriId);
  const havuz = adaylar.length > 0 ? adaylar : MENU_URUNLERI;
  const secilen = havuz[Math.floor(Math.random() * havuz.length)];
  sonOneriId = secilen.id;

  alan.innerHTML = `
    <article class="oneri-kart">
      <img src="${secilen.gorsel}" alt="${secilen.ad}">
      <div class="oneri-icerik">
        <div class="kart-ust-satir">
          <h3>${secilen.ad}</h3>
          <span class="fiyat">${secilen.fiyat} TL</span>
        </div>
        <p class="aciklama">${secilen.aciklama}</p>
        <div>
          <button type="button" id="oneri-sepete-ekle" class="buton-ana">Sepete ekle</button>
        </div>
      </div>
    </article>
  `;

  const ekleBtn = document.getElementById("oneri-sepete-ekle");
  if (ekleBtn) {
    ekleBtn.addEventListener("click", () => {
      sepeteEkle(secilen.id);
      ekleBtn.textContent = "Sepete eklendi!";
      setTimeout(() => {
        ekleBtn.textContent = "Sepete ekle";
      }, 1200);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  kimlikYazdir();
  temaKur();
  mobilMenuKur();
  saatDurumuGuncelle();
  sepetSayaciniGuncelle();

  gununOnerisiniCiz();

  const baskaOnerBtn = document.getElementById("baska-oner-btn");
  if (baskaOnerBtn) {
    baskaOnerBtn.addEventListener("click", gununOnerisiniCiz);
  }

  const oneCikanlar = MENU_URUNLERI.filter((u) => u.yeni);
  urunListesiniCiz(oneCikanlar, "one-cikanlar-alani");
});
