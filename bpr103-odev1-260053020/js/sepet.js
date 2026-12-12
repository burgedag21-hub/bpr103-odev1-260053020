import { MENU_URUNLERI } from "./menuVerisi.js";
import { sepetiOku, sepetiYaz, sepetSayaciniGuncelle } from "./depolama.js";

export function sepeteEkle(urunId) {
  const urun = MENU_URUNLERI.find((item) => item.id === urunId);
  if (!urun) return;

  const sepet = sepetiOku();
  const mevcut = sepet.find((item) => item.id === urunId);

  if (mevcut) {
    mevcut.adet += 1;
  } else {
    sepet.push({
      id: urun.id,
      ad: urun.ad,
      fiyat: urun.fiyat,
      adet: 1
    });
  }

  sepetiYaz(sepet);
  sepetSayaciniGuncelle();
}

export function sepetAdetDegistir(urunId, degisim) {
  let sepet = sepetiOku();
  sepet = sepet
    .map((item) => (item.id === urunId ? { ...item, adet: item.adet + degisim } : item))
    .filter((item) => item.adet > 0);

  sepetiYaz(sepet);
  sepetSayaciniGuncelle();
}

export function sepetiTemizle() {
  sepetiYaz([]);
  sepetSayaciniGuncelle();
}

export function sepetiCiz(hedefId = "sepet-icerik") {
  const alan = document.getElementById(hedefId);
  if (!alan) return;

  const sepet = sepetiOku();
  if (sepet.length === 0) {
    alan.innerHTML = `<p class="aciklama">Sepetiniz şu an boş. Menüden ürün ekleyebilirsiniz.</p>`;
    return;
  }

  const satirlarHtml = sepet
    .map(
      (item) => `
      <div class="sepet-satir">
        <div>
          <strong>${item.ad}</strong>
          <span class="aciklama"> (${item.fiyat} TL)</span>
        </div>
        <div class="sepet-adet-kontrol">
          <button type="button" class="buton-ikincil sepet-azalt" data-id="${item.id}">-</button>
          <span>${item.adet}</span>
          <button type="button" class="buton-ikincil sepet-arttir" data-id="${item.id}">+</button>
          <span class="fiyat">${item.fiyat * item.adet} TL</span>
        </div>
      </div>
    `
    )
    .join("");

  const genelToplam = sepet.reduce((toplam, item) => toplam + item.fiyat * item.adet, 0);

  alan.innerHTML = `
    ${satirlarHtml}
    <div class="sepet-alt-toplam">
      <strong>Toplam: <span class="fiyat">${genelToplam} TL</span></strong>
      <button type="button" id="sepeti-temizle-btn" class="buton-ikincil">Sepeti temizle</button>
    </div>
  `;

  alan.querySelectorAll(".sepet-arttir").forEach((btn) => {
    btn.addEventListener("click", () => {
      sepetAdetDegistir(btn.dataset.id, 1);
      sepetiCiz(hedefId);
    });
  });

  alan.querySelectorAll(".sepet-azalt").forEach((btn) => {
    btn.addEventListener("click", () => {
      sepetAdetDegistir(btn.dataset.id, -1);
      sepetiCiz(hedefId);
    });
  });

  const temizleBtn = alan.querySelector("#sepeti-temizle-btn");
  if (temizleBtn) {
    temizleBtn.addEventListener("click", () => {
      sepetiTemizle();
      sepetiCiz(hedefId);
    });
  }
}
