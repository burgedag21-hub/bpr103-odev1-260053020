// js/ortak.js
// Tüm sayfalarda ortak kullanılan fonksiyonlar

const KIMLIK = "BPR103 Ödev 1 | Bürge Dağ | 260053020";
const TEMA_ANAHTARI = "lilyum_tema";

// localStorage bazen kapalı olabilir (gizli sekme vb.), o yüzden güvenli okuma/yazma
function depoOku(anahtar) {
  try {
    return localStorage.getItem(anahtar);
  } catch {
    return null;
  }
}

function depoYaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, deger);
  } catch {
    // sessizce geç
  }
}

// KİMLİK
export function kimlikYazdir() {
  console.log(KIMLIK);
}

// MENÜ SAYISI
export function menuSayisiGuncelle(adet = 16) {
  document.querySelectorAll("[data-menu-adet]").forEach((alan) => {
    alan.textContent = adet;
  });
}

// KOYU TEMA
export function temaKur() {
  const buton = document.getElementById("tema-butonu");
  if (!buton) return;

  function uygula(koyuMu) {
    document.body.classList.toggle("koyu-tema", koyuMu);
    buton.textContent = koyuMu ? "Açık tema" : "Koyu tema";
    buton.setAttribute("aria-pressed", String(koyuMu));
  }

  uygula(depoOku(TEMA_ANAHTARI) === "koyu");

  buton.addEventListener("click", () => {
    const koyuMu = !document.body.classList.contains("koyu-tema");
    uygula(koyuMu);
    depoYaz(TEMA_ANAHTARI, koyuMu ? "koyu" : "acik");
  });
}

// SAYFALAR MENÜSÜ (aç/kapat, dışarı tıklayınca ve Escape ile kapanır)
export function mobilMenuKur() {
  const buton = document.getElementById("menu-butonu");
  const gezinme = document.getElementById("ana-gezinme");

  if (!buton || !gezinme) {
    console.error("Sayfalar menüsü bulunamadı!");
    return;
  }

  function ayarla(acik) {
    gezinme.classList.toggle("acik", acik);
    buton.setAttribute("aria-expanded", String(acik));
  }

  buton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    ayarla(!gezinme.classList.contains("acik"));
  });

  document.addEventListener("click", (event) => {
    if (!buton.contains(event.target) && !gezinme.contains(event.target)) {
      ayarla(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") ayarla(false);
  });
}

// AÇIK / KAPALI DURUMU (08.00 – 23.00)
export function saatDurumuGuncelle() {
  const rozet = document.getElementById("acik-kapali-rozet");
  if (!rozet) return;

  const saat = new Date().getHours();
  const acikMi = saat >= 8 && saat < 23;

  rozet.classList.remove("rozet-acik", "rozet-kapali");

  if (acikMi) {
    rozet.textContent = "Açık · 08.00 – 23.00";
    rozet.classList.add("rozet-acik");
  } else {
    rozet.textContent = "Kapalı · Açılış 08.00";
    rozet.classList.add("rozet-kapali");
  }
}