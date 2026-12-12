import { kimlikYazdir, temaKur, mobilMenuKur } from "./ortak.js";
import { sepetSayaciniGuncelle } from "./depolama.js";

function formKontrolKur() {
  const form = document.getElementById("iletisim-formu");
  if (!form) return;

  const adInput = document.getElementById("ad-soyad");
  const epostaInput = document.getElementById("eposta");
  const konuSelect = document.getElementById("konu");
  const mesajTextarea = document.getElementById("mesaj");

  const hataAd = document.getElementById("hata-ad");
  const hataEposta = document.getElementById("hata-eposta");
  const hataKonu = document.getElementById("hata-konu");
  const hataMesaj = document.getElementById("hata-mesaj");
  const sonucKutusu = document.getElementById("form-sonuc");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    hataAd.textContent = "";
    hataEposta.textContent = "";
    hataKonu.textContent = "";
    hataMesaj.textContent = "";
    if (sonucKutusu) sonucKutusu.innerHTML = "";

    let gecerli = true;

    const ad = adInput.value.trim();
    if (ad.length < 2) {
      hataAd.textContent = "Lütfen adınızı ve soyadınızı girin.";
      gecerli = false;
    }

    const eposta = epostaInput.value.trim();
    const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!epostaDeseni.test(eposta)) {
      hataEposta.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      gecerli = false;
    }

    const konu = konuSelect.value;
    if (!konu) {
      hataKonu.textContent = "Lütfen bir konu seçin.";
      gecerli = false;
    }

    const mesaj = mesajTextarea.value.trim();
    if (mesaj.length < 10) {
      hataMesaj.textContent = "Mesajınız en az 10 karakter olmalıdır.";
      gecerli = false;
    }

    if (!gecerli) return;

    if (sonucKutusu) {
      sonucKutusu.innerHTML = `
        <div class="basari-kutusu">
          <strong>Mesajınız alındı!</strong> Teşekkürler ${ad}, Lilyum Kafe ekibi en kısa sürede dönüş yapacaktır.
        </div>
      `;
    }

    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  kimlikYazdir();
  temaKur();
  mobilMenuKur();
  sepetSayaciniGuncelle();
  formKontrolKur();
});
