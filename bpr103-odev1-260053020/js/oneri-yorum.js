// js/oneri-yorum.js
// 1) Günün Önerisi: menüdeki gerçek ürünlerin fotoğraflarıyla ikili öneri
// 2) Müşteri memnuniyeti: yorumlar, ortalama puan ve "Sen de puan ver"

import { MENU_URUNLERI } from "./menuVerisi.js";

/* =====================================================
   GÜNÜN ÖNERİSİ
   ids: menuVerisi.js içindeki ürün id'leri
   ===================================================== */
const ONERILER = [
  {
    ids: ["iced-latte", "kruvasan-sandvic"],
    baslik: "Buzlu Latte & Kruvasan",
    aciklama: "Gün batımı eşliğinde hafif ve ferah bir mola ikilisi."
  },
  {
    ids: ["brownie", "latte"],
    baslik: "Brownie & Lilyum Latte",
    aciklama: "Akşam saatlerinde tatlı krizine birebir, sıcak ve yoğun bir ikili."
  },
  {
    ids: ["americano", "tiramisu"],
    baslik: "Americano & Tiramisu",
    aciklama: "Uzun sohbetler ve ders molaları için klasik uyum."
  },
  {
    ids: ["turk-kahvesi", "san-sebastian"],
    baslik: "Türk Kahvesi & San Sebastian",
    aciklama: "Kahve ve tatlının en güzel buluşması."
  },
  {
    ids: ["limonata", "akdeniz-salata"],
    baslik: "Limonata & Akdeniz Salata",
    aciklama: "Sıcak günlerde ferah ve hafif bir öğle molası."
  },
  {
    ids: ["berry-smoothie", "avokado-tost"],
    baslik: "Smoothie & Avokadolu Tost",
    aciklama: "Öğleden sonraya enerji katan doyurucu ve taze bir ikili."
  }
];

function urunBul(id) {
  return MENU_URUNLERI.find((urun) => urun.id === id);
}

function oneriCiz(alan, oneri) {
  const urunler = oneri.ids.map(urunBul).filter(Boolean);
  const toplam = urunler.reduce((t, u) => t + u.fiyat, 0);

  const gorseller = urunler
    .map(
      (u) => `
        <figure class="oneri-urun">
          <img src="${u.gorsel}" alt="${u.ad}" loading="lazy">
          <figcaption>
            ${u.ad}
            <span>${u.fiyat} TL</span>
          </figcaption>
        </figure>`
    )
    .join('<span class="oneri-arti" aria-hidden="true">+</span>');

  alan.innerHTML = `
    <div class="oneri-gorseller">${gorseller}</div>

    <div class="oneri-bilgi">
      <h3>${oneri.baslik}</h3>
      <p class="aciklama">${oneri.aciklama}</p>
      <p class="oneri-fiyat">Birlikte <strong>${toplam} TL</strong></p>
      <a href="./menu.html" class="buton-ana">Menüde gör</a>
    </div>
  `;
}

function oneriKur() {
  const alan = document.getElementById("gunun-onerisi-alani");
  const buton = document.getElementById("baska-oner-btn");

  if (!alan) return;

  // Her gün farklı bir öneriyle başlar
  let sira = Math.floor(Date.now() / 86400000) % ONERILER.length;
  oneriCiz(alan, ONERILER[sira]);

  if (!buton) return;

  buton.addEventListener("click", () => {
    sira = (sira + 1) % ONERILER.length;

    alan.classList.add("degisiyor");

    setTimeout(() => {
      oneriCiz(alan, ONERILER[sira]);
      alan.classList.remove("degisiyor");
    }, 200);
  });
}

/* =====================================================
   MÜŞTERİ MEMNUNİYETİ
   Not: Aşağıdaki yorumlar örnektir (ödev için hazırlanmıştır).
   ===================================================== */
const YORUMLAR = [
  {
    ad: "Elif K.",
    puan: 5,
    urun: "Lilyum Latte",
    yorum: "Gün batımında sahilde içtiğim en güzel latteydi. Köpüğü tam kıvamında, ortam çok huzurlu."
  },
  {
    ad: "Mert A.",
    puan: 5,
    urun: "San Sebastian Cheesecake",
    yorum: "Bu civarda yediğim en iyi cheesecake. Kesinlikle tekrar geleceğim."
  },
  {
    ad: "Zeynep T.",
    puan: 4,
    urun: "Naneli Ev Limonatası",
    yorum: "Limonata çok ferahlatıcıydı. Hafta sonları biraz kalabalık oluyor ama değer."
  },
  {
    ad: "Can Y.",
    puan: 5,
    urun: "Avokadolu Ekşi Mayalı Tost",
    yorum: "Tost doyurucu ve çok tazeydi. Çalışanlar da gerçekten güler yüzlü."
  },
  {
    ad: "Defne S.",
    puan: 5,
    urun: "Klasik Tiramisu",
    yorum: "Ders çalışmaya gelmiştim, tiramisu ve kahve eşliğinde saatlerce oturdum."
  },
  {
    ad: "Burak D.",
    puan: 5,
    urun: "Cold Brew",
    yorum: "Hiç acı değil, çok yumuşak içimli. Arkadaşlarla gelmelik bir yer."
  }
];

const PUAN_ANAHTARI = "lilyum_puan";

function puanOku() {
  try {
    const puan = Number(localStorage.getItem(PUAN_ANAHTARI));
    return puan >= 1 && puan <= 5 ? puan : 0;
  } catch {
    return 0;
  }
}

function puanYaz(puan) {
  try {
    localStorage.setItem(PUAN_ANAHTARI, String(puan));
  } catch {
    // depolama kapalıysa sessizce geç
  }
}

function yildizlar(adet) {
  return Array.from(
    { length: 5 },
    (_, i) => `<span class="yildiz${i < adet ? " dolu" : ""}">★</span>`
  ).join("");
}

function yorumlariCiz() {
  const alan = document.getElementById("yorumlar-alani");
  if (!alan) return;

  const kullaniciPuani = puanOku();

  const puanlar = YORUMLAR.map((y) => y.puan);
  if (kullaniciPuani) puanlar.push(kullaniciPuani);

  const ortalama = puanlar.reduce((a, b) => a + b, 0) / puanlar.length;

  const kartlar = YORUMLAR.map(
    (y) => `
      <article class="kart yorum-kart">
        <div class="yorum-ust">
          <span class="yorum-avatar" aria-hidden="true">${y.ad.charAt(0)}</span>
          <div>
            <strong>${y.ad}</strong>
            <div class="yildiz-satir" aria-label="${y.puan} yıldız">${yildizlar(y.puan)}</div>
          </div>
        </div>
        <p class="yorum-metin">${y.yorum}</p>
        <span class="yorum-urun">${y.urun}</span>
      </article>`
  ).join("");

  const puanButonlari = [5, 4, 3, 2, 1]
    .map(
      (n) => `
        <button
          type="button"
          class="puan-yildiz${n <= kullaniciPuani ? " secili" : ""}"
          data-puan="${n}"
          aria-label="${n} yıldız ver">★</button>`
    )
    .join("");

  alan.innerHTML = `
    <div class="yorum-ozet">
      <div class="ozet-puan">${ortalama.toFixed(1).replace(".", ",")}</div>
      <div>
        <div class="yildiz-satir buyuk" aria-label="5 üzerinden ${ortalama.toFixed(1)}">
          ${yildizlar(Math.round(ortalama))}
        </div>
        <p class="aciklama">${puanlar.length} değerlendirmeye göre müşteri memnuniyeti</p>
      </div>
    </div>

    <div class="yorum-izgara">${kartlar}</div>

    <div class="kart puan-kutu">
      <h3>${kullaniciPuani ? `Teşekkürler! Puanın: ${kullaniciPuani} ★` : "Sen de puan ver"}</h3>
      <p class="aciklama">
        ${kullaniciPuani ? "Puanını istediğin zaman değiştirebilirsin." : "Lilyum Kafe deneyimini yıldızlarla değerlendir."}
      </p>
      <div class="puan-yildizlar" role="group" aria-label="Puan ver">
        ${puanButonlari}
      </div>
    </div>
  `;

  alan.querySelectorAll(".puan-yildiz").forEach((buton) => {
    buton.addEventListener("click", () => {
      puanYaz(Number(buton.dataset.puan));
      yorumlariCiz();
    });
  });
}

oneriKur();
yorumlariCiz();
