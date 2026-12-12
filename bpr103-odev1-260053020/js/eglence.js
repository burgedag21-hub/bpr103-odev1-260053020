// js/eglence.js
// Haftanın Eğlencesi + Bugünün Kokteyli + Yılbaşı Oylaması

/* ===================== AYARLAR ===================== */

const HAFTALIK_GUN = 5;
const HAFTALIK_SAAT = 21;

// Her gün bir kokteyl. Pzt=0, Sal=1, ..., Paz=6
const KOKTEYLLER = [
  {
    gun: "Pazartesi",
    ad: "Mojito",
    emoji: "🌿",
    icerik: ["Beyaz rom", "Taze nane", "Lime", "Soda", "Esmer şeker"],
    soylem: "Haftaya ferah bir başlangıç. Nane kokusuyla uyan."
  },
  {
    gun: "Salı",
    ad: "Aperol Spritz",
    emoji: "🍊",
    icerik: ["Aperol", "Prosecco", "Soda", "Portakal dilimi"],
    soylem: "Gün batımının rengi bardağında. Hafif, acımtırak, İtalyan."
  },
  {
    gun: "Çarşamba",
    ad: "Caipirinha",
    emoji: "🎱",
    icerik: ["Cachaça", "Lime", "Beyaz şeker", "Buz"],
    soylem: "Bilardo gecesinin Brezilya ruhu. Masanın başında yudumla."
  },
  {
    gun: "Perşembe",
    ad: "Espresso Martini",
    emoji: "☕",
    soylem: "Votka, kahve likörü, taze espresso. Geceye doğru uyanış."
  },
  {
    gun: "Cuma",
    ad: "Margarita",
    emoji: "🎸",
    icerik: ["Tequila", "Triple sec", "Lime suyu", "Tuz kenarı"],
    soylem: "Müzik akşamının klasik yoldaşı. Tuzlu kenarı unutturma."
  },
  {
    gun: "Cumartesi",
    ad: "Long Island Iced Tea",
    emoji: "🎧",
    icerik: ["Votka", "Rom", "Cin", "Tekila", "Triple sec", "Kola"],
    soylem: "DJ gecesinin yakıtı. Çay gibi görünür, şaka yapmaz."
  },
  {
    gun: "Pazar",
    ad: "Mimosa",
    emoji: "🥂",
    icerik: ["Prosecco", "Taze portakal suyu", "Portakal kabuğu"],
    soylem: "Brunch & Caz gününün zarif başlangıcı. Geç uyananlara selam."
  }
];

const SANATCILAR = [
  {
    id: "pnd",
    ad: "PND",
    kisa: "PND",
    foto: "img/sanatcilar/pnd.jpg",
    tarih: new Date(2026, 11, 25, 21, 0),
    etiket: "",
    baslangic: 42
  },
  {
    id: "brysontiller",
    ad: "Bryson Tiller",
    kisa: "BT",
    foto: "img/sanatcilar/bryson.jpg",
    tarih: new Date(2026, 11, 31, 21, 0),
    etiket: "Yılbaşı Gecesi 🎆",
    baslangic: 31
  },
  {
    id: "megan",
    ad: "Megan Thee Stallion",
    kisa: "MTS",
    foto: "img/sanatcilar/megan.jpg",
    tarih: new Date(2027, 0, 1, 21, 0),
    etiket: "",
    baslangic: 27
  },
  {
    id: "future",
    ad: "Future",
    kisa: "F",
    foto: "img/sanatcilar/future.jpg",
    tarih: new Date(2027, 0, 8, 21, 0),
    etiket: "",
    baslangic: 38
  }
];
const OY_ANAHTARI = "lilyum_yilbasi_oy";

/* ===================== CSS ===================== */

const CSS = `
  .eglence-afis {
    display: flex;
    align-items: center;
    gap: 28px;
    padding: 28px 32px;
    color: #fff;
    background: linear-gradient(135deg, #d94f7c 0%, #f08fb0 100%);
    border: none;
    border-radius: 28px;
    box-shadow: 0 18px 40px rgba(217, 79, 124, .3);
  }

  .afis-tarih {
    flex: none;
    min-width: 120px;
    padding: 16px 20px;
    text-align: center;
    background: rgba(255, 255, 255, .22);
    border: 1px solid rgba(255, 255, 255, .5);
    border-radius: 20px;
  }

  .afis-tarih small {
    display: block;
    font-size: .8rem;
    letter-spacing: .12em;
    text-transform: uppercase;
    opacity: .9;
  }

  .afis-tarih strong {
    display: block;
    margin: 4px 0;
    font-family: "Playfair Display", Georgia, serif;
    font-size: 2.2rem;
    line-height: 1;
  }

  .afis-bilgi h3 {
    margin: 0 0 8px;
    font-size: 1.6rem;
    color: #fff;
  }

  .afis-bilgi p {
    margin: 0;
    line-height: 1.6;
    color: rgba(255, 255, 255, .95);
  }

  .afis-kalan {
    display: inline-block;
    margin-top: 14px !important;
    padding: 6px 16px;
    font-weight: 600;
    background: rgba(255, 255, 255, .25);
    border-radius: 999px;
  }

  /* ========== BUGÜNÜN KOKTEYLİ ========== */
  .kokteyl-afis {
    display: flex;
    align-items: center;
    gap: 28px;
    padding: 28px 32px;
    color: #fff;
    background: linear-gradient(135deg, #f4a261 0%, #e76f51 100%);
    border: none;
    border-radius: 28px;
    box-shadow: 0 18px 40px rgba(231, 111, 81, .3);
    margin-top: 20px;
  }

  .kokteyl-emoji {
    flex: none;
    width: 140px;
    height: 140px;
    display: grid;
    place-items: center;
    font-size: 5rem;
    background: rgba(255, 255, 255, .2);
    border: 1px solid rgba(255, 255, 255, .4);
    border-radius: 24px;
    animation: kokteyl-sallan 3s ease-in-out infinite;
  }

  @keyframes kokteyl-sallan {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }

  .kokteyl-bilgi {
    flex: 1;
  }

  .kokteyl-bilgi small {
    display: block;
    font-size: .8rem;
    letter-spacing: .15em;
    text-transform: uppercase;
    opacity: .9;
    margin-bottom: 6px;
  }

  .kokteyl-bilgi h3 {
    margin: 0 0 12px;
    font-family: "Playfair Display", Georgia, serif;
    font-size: 2rem;
    color: #fff;
  }

  .kokteyl-icerik {
    margin: 0 0 12px;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .kokteyl-icerik li {
    padding: 4px 12px;
    font-size: .85rem;
    font-weight: 600;
    background: rgba(255, 255, 255, .25);
    border-radius: 999px;
  }

  .kokteyl-bilgi .soylem {
    margin: 0;
    font-style: italic;
    opacity: .95;
    line-height: 1.5;
  }

  /* ========== DİĞER ========== */
  .eglence-alt-baslik {
    margin: 44px 0 6px;
    font-size: 1.5rem;
  }

  .sanatci-izgara {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 20px;
    margin-top: 22px;
  }

  .sanatci-kart {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    text-align: center;
    transition: transform .25s ease, box-shadow .25s ease;
  }

  .sanatci-kart:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 30px rgba(217, 79, 124, .16);
  }

  .sanatci-kart.secili {
    outline: 2px solid #d94f7c;
  }

  .sanatci-avatar {
    width: 84px;
    height: 84px;
    overflow: hidden;
    display: grid;
    place-items: center;
    margin-bottom: 6px;
    font-family: "Playfair Display", Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #f08fb0, #d94f7c);
    border-radius: 50%;
    box-shadow: 0 10px 22px rgba(217, 79, 124, .3);
  }

  .sanatci-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .sanatci-kart h4 {
    margin: 0;
    font-size: 1.25rem;
  }

  .sanatci-tarih {
    margin: 0;
    font-size: .92rem;
  }

  .sanatci-etiket {
    padding: 3px 12px;
    font-size: .8rem;
    font-weight: 600;
    color: #b23a64;
    background: #fde4ec;
    border-radius: 999px;
  }

  .sanatci-onde {
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 3px 10px;
    font-size: .75rem;
    font-weight: 700;
    color: #fff;
    background: #d94f7c;
    border-radius: 999px;
  }

  .oy-alan {
    width: 100%;
    margin: 10px 0 4px;
  }

  .oy-cubuk {
    height: 10px;
    overflow: hidden;
    background: #f6dbe5;
    border-radius: 999px;
  }

  .oy-dolgu {
    width: var(--yuzde);
    height: 100%;
    background: linear-gradient(90deg, #f08fb0, #d94f7c);
    border-radius: 999px;
    animation: oy-buyu .9s ease;
  }

  @keyframes oy-buyu {
    from { width: 0; }
  }

  .oy-bilgi {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    font-size: .85rem;
    font-weight: 600;
  }

  .sanatci-kart .oy-butonu {
    width: 100%;
    margin-top: 8px;
    cursor: pointer;
  }

  .sanatci-kart .oy-butonu:disabled {
    cursor: not-allowed;
    opacity: .6;
  }

  .eglence-not {
    margin-top: 18px;
    font-size: .85rem;
    opacity: .75;
  }

  .koyu-tema .sanatci-etiket {
    color: #f6b9cd;
    background: rgba(217, 79, 124, .2);
  }

  .koyu-tema .oy-cubuk {
    background: #4a2b38;
  }

  @media (max-width: 700px) {
    .eglence-afis,
    .kokteyl-afis {
      flex-direction: column;
      align-items: flex-start;
      padding: 24px 22px;
    }
    .kokteyl-emoji {
      width: 100px;
      height: 100px;
      font-size: 3.5rem;
    }
  }
`;

/* ===================== YARDIMCILAR ===================== */

function oyuOku() {
  try { return localStorage.getItem(OY_ANAHTARI) || ""; } catch { return ""; }
}

function oyuYaz(id) {
  try { localStorage.setItem(OY_ANAHTARI, id); } catch {}
}

function gunBasi(tarih) {
  return new Date(tarih.getFullYear(), tarih.getMonth(), tarih.getDate());
}

function kacGunKaldi(hedef, simdi) {
  return Math.round((gunBasi(hedef) - gunBasi(simdi)) / 86400000);
}

function tarihYazisi(tarih) {
  const gun = tarih.toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", weekday: "long"
  });
  return `${gun} · ${String(tarih.getHours()).padStart(2, "0")}:${String(tarih.getMinutes()).padStart(2, "0")}`;
}

// JS getDay(): Pazar=0, Pzt=1... → Pzt=0 yapan dönüşüm
function bugununKokteylIndex(simdi) {
  return (simdi.getDay() + 6) % 7;
}

/* ===================== HAFTALIK PLAYLIST ===================== */

function siradakiCanliMuzik(simdi) {
  const hedef = new Date(simdi);
  hedef.setHours(HAFTALIK_SAAT, 0, 0, 0);
  const fark = (HAFTALIK_GUN - simdi.getDay() + 7) % 7;
  hedef.setDate(simdi.getDate() + fark);
  if (fark === 0 && simdi.getHours() >= 23) {
    hedef.setDate(hedef.getDate() + 7);
  }
  return hedef;
}

function haftalikKalanYazisi(hedef, simdi) {
  const gun = kacGunKaldi(hedef, simdi);
  if (gun === 0) {
    return simdi.getHours() >= HAFTALIK_SAAT
      ? "🎶 Şu an çalan playlistimiz var!"
      : `🎶 Bu akşam ${HAFTALIK_SAAT}.00'da başlıyor`;
  }
  if (gun === 1) return "Yarın akşam seni bekliyoruz";
  return `${gun} gün sonra`;
}

function afisHtml() {
  const simdi = new Date();
  const hedef = siradakiCanliMuzik(simdi);
  const gunAdi = hedef.toLocaleDateString("tr-TR", { weekday: "long" });
  const tarihKisa = hedef.toLocaleDateString("tr-TR", { day: "numeric", month: "long" });

  return `
    <article class="kart eglence-afis">
      <div class="afis-tarih">
        <small>${gunAdi}</small>
        <strong>${String(HAFTALIK_SAAT).padStart(2, "0")}:00</strong>
        <small>${tarihKisa}</small>
      </div>
      <div class="afis-bilgi">
        <h3>🎸 Müzik Akşamı</h3>
        <p>Her ${gunAdi} akşamı Lilyum'da sizlerin oylarıyla oluşan playlistimiz var. Sevdiğin içeceği al, gün batımında sahilde şarkılara eşlik et.</p>
        <p class="afis-kalan">${haftalikKalanYazisi(hedef, simdi)}</p>
      </div>
    </article>
  `;
}

/* ===================== BUGÜNÜN KOKTEYLİ ===================== */

function kokteylHtml() {
  const simdi = new Date();
  const k = KOKTEYLLER[bugununKokteylIndex(simdi)];

  const icerikListesi = k.icerik
    .map((i) => `<li>${i}</li>`)
    .join("");

  return `
    <article class="kart kokteyl-afis">
      <div class="kokteyl-emoji" aria-hidden="true">${k.emoji}</div>
      <div class="kokteyl-bilgi">
        <small>🍹 Bugünün Kokteyli · ${k.gun}</small>
        <h3>${k.ad}</h3>
        <ul class="kokteyl-icerik">${icerikListesi}</ul>
        <p class="soylem">"${k.soylem}"</p>
      </div>
    </article>
  `;
}

/* ===================== YILBAŞI OYLAMASI ===================== */

function avatarHtml(s) {
  if (s.foto) {
    return `
      <div class="sanatci-avatar">
        <img
          src="${s.foto}"
          alt="${s.ad}"
          loading="lazy"
          onerror="console.warn('[eglence] foto bulunamadi:', this.src); const p = this.parentElement; this.remove(); if (p) p.textContent = '${s.kisa}';"
        />
      </div>
    `;
  }
  return `<div class="sanatci-avatar" aria-hidden="true">${s.kisa}</div>`;
}

function oylamaHtml() {
  const simdi = new Date();
  const secili = oyuOku();

  const oylar = SANATCILAR.map((s) => s.baslangic + (secili === s.id ? 1 : 0));
  const toplam = oylar.reduce((a, b) => a + b, 0);
  const enYuksek = Math.max(...oylar);
  const onde = oylar.indexOf(enYuksek);

  const kartlar = SANATCILAR.map((s, i) => {
    const yuzde = toplam ? Math.round((oylar[i] / toplam) * 100) : 0;
    const gecti = s.tarih < simdi;
    const buSecili = secili === s.id;
    const kalan = kacGunKaldi(s.tarih, simdi);

    let butonYazi = "Oy ver";
    if (gecti) butonYazi = "Etkinlik tamamlandı";
    else if (buSecili) butonYazi = "✓ Oyun burada";
    else if (secili) butonYazi = "Oyumu buraya taşı";

    return `
      <article class="kart sanatci-kart${buSecili ? " secili" : ""}">
        ${i === onde ? '<span class="sanatci-onde">🔥 Önde</span>' : ""}
        ${avatarHtml(s)}
        <h4>${s.ad}</h4>
        <p class="sanatci-tarih aciklama">${tarihYazisi(s.tarih)}</p>
        ${s.etiket ? `<span class="sanatci-etiket">${s.etiket}</span>` : ""}
        ${!gecti && kalan > 0 ? `<p class="sanatci-tarih aciklama">${kalan} gün kaldı</p>` : ""}
        <div class="oy-alan">
          <div class="oy-cubuk" aria-hidden="true">
            <div class="oy-dolgu" style="--yuzde:${yuzde}%"></div>
          </div>
          <div class="oy-bilgi">
            <span>%${yuzde}</span>
            <span>${oylar[i]} oy</span>
          </div>
        </div>
        <button
          type="button"
          class="oy-butonu ${buSecili ? "buton-ikincil" : "buton-ana"}"
          data-sanatci="${s.id}"
          ${gecti || buSecili ? "disabled" : ""}
        >
          ${butonYazi}
        </button>
      </article>
    `;
  }).join("");

  return `
    <h3 class="eglence-alt-baslik">🎤 Yılbaşı Playlisti: Sen Seç</h3>
    <p class="aciklama">Yılbaşında hangi şarkıcıyı dinlemek istersin? Oyunu ver, en çok oy alan sanatçı Lilyum kafesinde çalsın.</p>
    <div class="sanatci-izgara">${kartlar}</div>
    <p class="eglence-not">Oylar bu cihazda saklanır. Her kişi tek oy kullanır, istediği zaman değiştirebilir. Başlangıç oyları örnektir.</p>
  `;
}

/* ===================== BÖLÜMÜ OLUŞTUR ===================== */

function kur() {
  if (document.getElementById("eglence")) return;

  const stil = document.createElement("style");
  stil.textContent = CSS;
  document.head.appendChild(stil);

  const bolum = document.createElement("section");
  bolum.id = "eglence";
  bolum.className = "kap bolum";

  function ciz() {
    bolum.innerHTML = `
      <div class="bolum-baslik-satiri">
        <h2>Haftanın Eğlencesi</h2>
      </div>
      ${afisHtml()}
      ${kokteylHtml()}
      ${oylamaHtml()}
    `;
  }

  bolum.addEventListener("click", (e) => {
    const buton = e.target.closest(".oy-butonu");
    if (!buton || buton.disabled) return;
    oyuYaz(buton.dataset.sanatci);
    ciz();
  });

  ciz();

  const hedef = document.querySelector(".lilyum-tanitim");
  if (hedef) {
    hedef.before(bolum);
  } else {
    (document.querySelector("main") || document.body).appendChild(bolum);
  }
}

kur();