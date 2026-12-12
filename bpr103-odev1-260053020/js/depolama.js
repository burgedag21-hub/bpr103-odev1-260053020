const SEPET_ANAHTARI = "lilyum_sepet";

export function sepetiOku() {
  try {
    const ham = localStorage.getItem(SEPET_ANAHTARI);
    return ham ? JSON.parse(ham) : [];
  } catch {
    return [];
  }
}

export function sepetiYaz(sepet) {
  localStorage.setItem(SEPET_ANAHTARI, JSON.stringify(sepet));
}

export function sepetSayaciniGuncelle() {
  const sayacElemanlari = document.querySelectorAll("#sepet-sayac");
  const sepet = sepetiOku();
  const toplamAdet = sepet.reduce((toplam, urun) => toplam + urun.adet, 0);

  sayacElemanlari.forEach((el) => {
    el.textContent = String(toplamAdet);
  });
}
