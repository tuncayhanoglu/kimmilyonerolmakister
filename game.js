/**
 * Zirveye Doğru - Oyun Motoru
 * ---------------------------------------------------------------------------
 * Ödül merdiveni, süre yönetimi, 4 joker, Web Audio API ses sentezi,
 * konfeti efektleri, klavye kısayolları, mobil yatay görünüm zorlaması ve
 * localStorage tabanlı En İyi 10 Skor Tablosunu yönetir.
 */

(function () {
  "use strict";

  // =========================================================================
  // SABİTLER VE OYUN AYARLARI
  // =========================================================================
  const ODUL_MERDIVENI = [
    1000, 2000, 3000, 5000, 7500,
    15000, 30000, 50000, 100000, 200000,
    300000, 500000, 750000, 1000000, 5000000
  ];

  // 5. soru (indeks 4 -> 7.500 TL) ve 10. soru (indeks 9 -> 200.000 TL) barajları
  const BARAJ_INDEKSLERI = [4, 9];
  const SIK_HARFLERI = ["A", "B", "C", "D"];
  const SKOR_DEPOLAMA_ANAHTARI = "zirveyeDogruSkorlar";
  const SES_DEPOLAMA_ANAHTARI = "zirveyeDogruSesAcik";
  const DAIRESEL_CEVRE = 2 * Math.PI * 23; // SVG r=23 -> ~144.51

  const ARKADAS_ISIMLERI = [
    "Emre", "Zeynep", "Kerem", "Defne", "Burak", "Selin", "Mert", "Elif"
  ];

  // =========================================================================
  // DOM ÖĞELERİ
  // =========================================================================
  const el = {
    girisEkrani: document.getElementById("giris-ekrani"),
    oyunEkrani: document.getElementById("oyun-ekrani"),
    bitisEkrani: document.getElementById("bitis-ekrani"),

    baslamaFormu: document.getElementById("baslama-formu"),
    oyuncuAdiInput: document.getElementById("oyuncu-adi-input"),
    isimHata: document.getElementById("isim-hata"),
    nasilOynanirButon: document.getElementById("nasil-oynanir-butonu"),
    girisSkorButon: document.getElementById("giris-skor-butonu"),

    sesButon: document.getElementById("ses-butonu"),
    sesIkonAcik: document.getElementById("ses-ikon-acik"),
    sesIkonKapali: document.getElementById("ses-ikon-kapali"),
    sesEtiket: document.getElementById("ses-etiket"),

    yatayUyari: document.getElementById("yatay-uyari"),
    yatayZorlaButon: document.getElementById("yatay-zorla-buton"),

    oyuncuAdiGoster: document.getElementById("oyuncu-adi-goster"),
    soruSayacGoster: document.getElementById("soru-sayac-goster"),
    hedefOdulGoster: document.getElementById("hedef-odul-goster"),
    sureKapsayici: document.getElementById("sure-kapsayici"),
    sureIlerleme: document.getElementById("sure-ilerleme"),
    sureMetin: document.getElementById("sure-metin"),

    cekilButon: document.getElementById("cekil-butonu"),
    merdivenAcButon: document.getElementById("merdiven-ac-butonu"),
    merdivenKapatButon: document.getElementById("merdiven-kapat-butonu"),
    merdivenPanel: document.getElementById("merdiven-panel"),
    odulMerdiveniListe: document.getElementById("odul-merdiveni-liste"),

    jokerYari: document.getElementById("joker-yari"),
    jokerSeyirci: document.getElementById("joker-seyirci"),
    jokerTelefon: document.getElementById("joker-telefon"),
    jokerDegistir: document.getElementById("joker-degistir"),

    oyunDurumMesaj: document.getElementById("oyun-durum-mesaj"),
    soruKategori: document.getElementById("soru-kategori"),
    soruZorlukMetin: document.getElementById("soru-zorluk-metin"),
    soruGarantiMetin: document.getElementById("soru-garanti-metin"),
    soruMetni: document.getElementById("soru-metni"),
    sikButonlar: Array.from(document.querySelectorAll(".sik-buton")),

    bitisDurumEtiket: document.getElementById("bitis-durum-etiket"),
    bitisBaslik: document.getElementById("bitis-baslik"),
    bitisOdul: document.getElementById("bitis-odul"),
    bitisOzet: document.getElementById("bitis-ozet"),
    bitisDogruCevapKutu: document.getElementById("bitis-dogru-cevap-kutu"),
    bitisDogruCevapMetin: document.getElementById("bitis-dogru-cevap-metin"),
    bitisSkorTablosu: document.getElementById("bitis-skor-tablosu"),
    tekrarOynaButon: document.getElementById("tekrar-oyna-butonu"),
    anaSayfaButon: document.getElementById("ana-sayfa-butonu"),

    onayModal: document.getElementById("onay-modal"),
    onayModalAciklama: document.getElementById("onay-modal-aciklama"),
    onayIptalButon: document.getElementById("onay-iptal-buton"),
    onayEvetButon: document.getElementById("onay-evet-buton"),

    cekilModal: document.getElementById("cekil-modal"),
    cekilModalAciklama: document.getElementById("cekil-modal-aciklama"),
    cekilIptalButon: document.getElementById("cekil-iptal-buton"),
    cekilEvetButon: document.getElementById("cekil-evet-buton"),

    seyirciModal: document.getElementById("seyirci-modal"),
    seyirciGrafik: document.getElementById("seyirci-grafik"),
    seyirciKapatButon: document.getElementById("seyirci-kapat-buton"),

    telefonModal: document.getElementById("telefon-modal"),
    telefonAramaDurum: document.getElementById("telefon-arama-durum"),
    telefonDurumMetin: document.getElementById("telefon-durum-metin"),
    telefonMesajKutu: document.getElementById("telefon-mesaj-kutu"),
    telefonKisiAd: document.getElementById("telefon-kisi-ad"),
    telefonMesajMetin: document.getElementById("telefon-mesaj-metin"),
    telefonKapatButon: document.getElementById("telefon-kapat-buton"),

    kurallarModal: document.getElementById("kurallar-modal"),
    kurallarKapatButon: document.getElementById("kurallar-kapat-buton"),

    skorModal: document.getElementById("skor-modal"),
    girisSkorTablosu: document.getElementById("giris-skor-tablosu"),
    skorSifirlaButon: document.getElementById("skor-sifirla-buton"),
    skorKapatButon: document.getElementById("skor-kapat-buton"),

    konfetiTuval: document.getElementById("konfeti-tuval")
  };

  // =========================================================================
  // OYUN DURUMU
  // =========================================================================
  const durum = {
    ekran: "giris",
    asama: "bekliyor", // bekliyor | onay | gerilim | sonuc | bitti
    oyuncuAdi: "",
    basamak: 0, // 0..14
    garantiOdul: 0,
    aktifSoru: null,
    kullanilanSoruMetinleri: new Set(),
    elenmisSiklar: new Set(),
    secilenSik: null,
    kalanSure: 30,
    toplamSure: 30,
    sureDuraklatildi: false,
    zamanlayiciId: null,
    gerilimId: null,
    sonrakiId: null,
    telefonId: null,
    telefonAramaDevam: false,
    jokerler: {
      yariYariya: false,
      seyirci: false,
      telefon: false,
      degistir: false
    }
  };

  // =========================================================================
  // WEB AUDIO API SES MOTORU (Harici ses dosyası kullanmaz)
  // =========================================================================
  class SesMotoru {
    constructor() {
      this.baglam = null;
      this.acik = this.sesTercihiOku();
      this.nabizAralikId = null;
    }

    sesTercihiOku() {
      try {
        const kayit = localStorage.getItem(SES_DEPOLAMA_ANAHTARI);
        return kayit === null ? true : kayit === "true";
      } catch (_hata) {
        return true;
      }
    }

    sesTercihiKaydet() {
      try {
        localStorage.setItem(SES_DEPOLAMA_ANAHTARI, String(this.acik));
      } catch (_hata) {
        // Depolama erişilemiyorsa sessizce geç
      }
    }

    baglamHazirla() {
      if (!this.acik) return null;
      if (!this.baglam) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.baglam = new AudioCtx();
      }
      if (this.baglam.state === "suspended") {
        this.baglam.resume().catch(function () {});
      }
      return this.baglam;
    }

    tonCal(frekans, sure, tur, sesSeviyesi, gecikme) {
      const ctx = this.baglamHazirla();
      if (!ctx) return;

      const baslangic = ctx.currentTime + (gecikme || 0);
      const osilator = ctx.createOscillator();
      const kazanc = ctx.createGain();

      osilator.type = tur || "sine";
      osilator.frequency.setValueAtTime(frekans, baslangic);

      kazanc.gain.setValueAtTime(0.0001, baslangic);
      kazanc.gain.exponentialRampToValueAtTime(sesSeviyesi || 0.12, baslangic + 0.015);
      kazanc.gain.exponentialRampToValueAtTime(0.0001, baslangic + sure);

      osilator.connect(kazanc);
      kazanc.connect(ctx.destination);

      osilator.start(baslangic);
      osilator.stop(baslangic + sure + 0.02);
    }

    tikTak(kritik) {
      if (!this.acik) return;
      if (kritik) {
        this.tonCal(980, 0.06, "triangle", 0.09, 0);
        this.tonCal(740, 0.05, "sine", 0.05, 0.05);
      } else {
        this.tonCal(620, 0.035, "sine", 0.04, 0);
      }
    }

    onay() {
      this.tonCal(440, 0.12, "triangle", 0.09, 0);
      this.tonCal(587.33, 0.16, "triangle", 0.1, 0.07);
    }

    joker() {
      this.tonCal(523.25, 0.11, "sine", 0.09, 0);
      this.tonCal(659.25, 0.11, "sine", 0.09, 0.08);
      this.tonCal(783.99, 0.18, "sine", 0.1, 0.16);
    }

    gerilimNabziBaslat() {
      this.gerilimNabziDurdur();
      if (!this.acik) return;

      const tekNabiz = () => {
        this.tonCal(72, 0.14, "sine", 0.18, 0);
        this.tonCal(64, 0.16, "sine", 0.13, 0.16);
      };

      tekNabiz();
      this.nabizAralikId = setInterval(tekNabiz, 520);
    }

    gerilimNabziDurdur() {
      if (this.nabizAralikId !== null) {
        clearInterval(this.nabizAralikId);
        this.nabizAralikId = null;
      }
    }

    dogru() {
      this.gerilimNabziDurdur();
      const notalar = [523.25, 659.25, 783.99, 1046.5];
      notalar.forEach((frekans, i) => {
        this.tonCal(frekans, 0.24, "triangle", 0.12, i * 0.085);
      });
    }

    yanlis() {
      this.gerilimNabziDurdur();
      const notalar = [311.13, 277.18, 233.08, 174.61];
      notalar.forEach((frekans, i) => {
        this.tonCal(frekans, 0.3, "sawtooth", 0.07, i * 0.11);
      });
    }

    kazanmaFanfari() {
      this.gerilimNabziDurdur();
      const dizi = [
        [523.25, 0.18, 0],
        [659.25, 0.18, 0.11],
        [783.99, 0.18, 0.22],
        [1046.5, 0.32, 0.34],
        [783.99, 0.16, 0.56],
        [1046.5, 0.55, 0.7]
      ];
      dizi.forEach(([frekans, sure, gecikme]) => {
        this.tonCal(frekans, sure, "triangle", 0.13, gecikme);
      });
    }

    durumDegistir() {
      this.acik = !this.acik;
      if (!this.acik) {
        this.gerilimNabziDurdur();
      } else {
        this.baglamHazirla();
        this.tonCal(660, 0.08, "sine", 0.07, 0);
      }
      this.sesTercihiKaydet();
      sesButonunuGuncelle();
    }
  }

  const ses = new SesMotoru();

  function sesButonunuGuncelle() {
    if (ses.acik) {
      el.sesIkonAcik.classList.remove("gizli");
      el.sesIkonKapali.classList.add("gizli");
      el.sesEtiket.textContent = "Ses Açık";
      el.sesButon.setAttribute("aria-label", "Sesi kapat");
      el.sesButon.setAttribute("aria-pressed", "false");
    } else {
      el.sesIkonAcik.classList.add("gizli");
      el.sesIkonKapali.classList.remove("gizli");
      el.sesEtiket.textContent = "Ses Kapalı";
      el.sesButon.setAttribute("aria-label", "Sesi aç");
      el.sesButon.setAttribute("aria-pressed", "true");
    }
  }

  // =========================================================================
  // KONFETİ EFEKTİ (Büyük ödüller ve baraj geçişlerinde)
  // =========================================================================
  let konfetiAnimasyonId = null;

  function konfetiBaslat(yogunluk) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tuval = el.konfetiTuval;
    const ctx = tuval.getContext("2d");
    if (!ctx) return;

    tuval.width = window.innerWidth;
    tuval.height = window.innerHeight;

    const renkler = ["#ffd86b", "#f0b429", "#10b981", "#f8fafc", "#60a5fa", "#f472b6"];
    const adet = yogunluk || 110;
    const parcaciklar = [];

    for (let i = 0; i < adet; i++) {
      parcaciklar.push({
        x: Math.random() * tuval.width,
        y: -20 - Math.random() * tuval.height * 0.4,
        boyut: 6 + Math.random() * 7,
        hizX: (Math.random() - 0.5) * 4.5,
        hizY: 2.8 + Math.random() * 4.5,
        aci: Math.random() * Math.PI * 2,
        donusHizi: (Math.random() - 0.5) * 0.16,
        renk: renkler[i % renkler.length]
      });
    }

    if (konfetiAnimasyonId !== null) {
      cancelAnimationFrame(konfetiAnimasyonId);
    }

    const bitisZamani = performance.now() + 3600;

    function kareCiz(simdi) {
      ctx.clearRect(0, 0, tuval.width, tuval.height);
      let aktifVar = false;

      for (const p of parcaciklar) {
        p.x += p.hizX;
        p.y += p.hizY;
        p.hizY += 0.05;
        p.aci += p.donusHizi;

        if (p.y < tuval.height + 30) {
          aktifVar = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.aci);
          ctx.fillStyle = p.renk;
          ctx.fillRect(-p.boyut / 2, -p.boyut / 3, p.boyut, p.boyut * 0.6);
          ctx.restore();
        }
      }

      if (aktifVar && simdi < bitisZamani) {
        konfetiAnimasyonId = requestAnimationFrame(kareCiz);
      } else {
        ctx.clearRect(0, 0, tuval.width, tuval.height);
        konfetiAnimasyonId = null;
      }
    }

    konfetiAnimasyonId = requestAnimationFrame(kareCiz);
  }

  // =========================================================================
  // YARDIMCI FONKSİYONLAR
  // =========================================================================
  function paraBicimle(miktar) {
    return new Intl.NumberFormat("tr-TR").format(miktar) + " TL";
  }

  function basamakZorluguGetir(basamakIndeksi) {
    return Math.min(5, Math.floor(basamakIndeksi / 3) + 1);
  }

  function basamakSuresiGetir(basamakIndeksi) {
    if (basamakIndeksi <= 4) return 30;
    if (basamakIndeksi <= 9) return 60;
    return null; // 11. sorudan sonra süre sınırı yok
  }

  function diziKaristir(dizi) {
    const kopya = dizi.slice();
    for (let i = kopya.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const gecici = kopya[i];
      kopya[i] = kopya[j];
      kopya[j] = gecici;
    }
    return kopya;
  }

  function soruSecVeKaristir(zorlukSeviyesi) {
    const uygunlar = SORU_BANKASI.filter(
      (s) => s.zorluk === zorlukSeviyesi && !durum.kullanilanSoruMetinleri.has(s.soru)
    );

    // Havuz tükenirse aynı zorluktan yeniden seçim yap (güvenlik ağı)
    const havuz =
      uygunlar.length > 0
        ? uygunlar
        : SORU_BANKASI.filter((s) => s.zorluk === zorlukSeviyesi);

    const secilen = havuz[Math.floor(Math.random() * havuz.length)];
    durum.kullanilanSoruMetinleri.add(secilen.soru);

    // Şıkların sırasını karıştır ve doğru indeksi güncelle
    const eslenik = secilen.siklar.map((metin, indeks) => ({
      metin,
      dogruMu: indeks === secilen.dogru
    }));
    const karisik = diziKaristir(eslenik);

    return {
      soru: secilen.soru,
      siklar: karisik.map((o) => o.metin),
      dogru: karisik.findIndex((o) => o.dogruMu),
      zorluk: secilen.zorluk,
      kategori: secilen.kategori
    };
  }

  function mevcutKazanilanOdulGetir() {
    if (durum.basamak <= 0) return 0;
    return ODUL_MERDIVENI[durum.basamak - 1];
  }

  function tumZamanlayicilariTemizle() {
    if (durum.zamanlayiciId !== null) {
      clearInterval(durum.zamanlayiciId);
      durum.zamanlayiciId = null;
    }
    if (durum.gerilimId !== null) {
      clearTimeout(durum.gerilimId);
      durum.gerilimId = null;
    }
    if (durum.sonrakiId !== null) {
      clearTimeout(durum.sonrakiId);
      durum.sonrakiId = null;
    }
    if (durum.telefonId !== null) {
      clearTimeout(durum.telefonId);
      durum.telefonId = null;
    }
    ses.gerilimNabziDurdur();
  }

  // =========================================================================
  // MOBİL YATAY (LANDSCAPE) GÖRÜNÜM KONTROLÜ
  // =========================================================================
  function mobilCihazMi() {
    const dokunmatik =
      window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    const mobilTarayici = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    const kucukFizikselEkran = Math.min(window.screen.width, window.screen.height) <= 820;
    return (dokunmatik || mobilTarayici) && kucukFizikselEkran;
  }

  function yatayDurumuDenetle() {
    const dikeyMi = window.innerHeight > window.innerWidth;
    if (mobilCihazMi() && dikeyMi) {
      el.yatayUyari.classList.remove("gizli");
    } else {
      el.yatayUyari.classList.add("gizli");
    }
  }

  async function yatayModaGecmeyiDene() {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock("landscape");
      }
    } catch (_hata) {
      // iOS Safari veya izin vermeyen tarayıcılarda kullanıcı cihazı çevirene kadar uyarı açık kalır
    }
    yatayDurumuDenetle();
  }

  // =========================================================================
  // EKRAN GEÇİŞLERİ VE ÖDÜL MERDİVENİ OLUŞTURMA
  // =========================================================================
  function ekranGoster(hedefEkran) {
    durum.ekran = hedefEkran;
    el.girisEkrani.classList.toggle("gizli", hedefEkran !== "giris");
    el.oyunEkrani.classList.toggle("gizli", hedefEkran !== "oyun");
    el.bitisEkrani.classList.toggle("gizli", hedefEkran !== "bitis");
  }

  function odulMerdiveniCiz() {
    el.odulMerdiveniListe.innerHTML = "";

    // 15. sorudan 1. soruya doğru yukarıdan aşağıya listele
    for (let i = ODUL_MERDIVENI.length - 1; i >= 0; i--) {
      const li = document.createElement("li");
      li.className = "merdiven-basamak";

      if (BARAJ_INDEKSLERI.includes(i)) {
        li.classList.add("basamak-baraj");
      }
      if (i === ODUL_MERDIVENI.length - 1) {
        li.classList.add("basamak-zirve");
      }
      if (i < durum.basamak) {
        li.classList.add("basamak-gecildi");
      } else if (i === durum.basamak) {
        li.classList.add("basamak-aktif");
        li.setAttribute("aria-current", "step");
      }

      const noSpan = document.createElement("span");
      noSpan.className = "basamak-no";
      const barajSimge = BARAJ_INDEKSLERI.includes(i) ? " ◆" : "";
      noSpan.textContent = String(i + 1).padStart(2, "0") + barajSimge;

      const odulSpan = document.createElement("span");
      odulSpan.className = "basamak-odul";
      odulSpan.textContent = paraBicimle(ODUL_MERDIVENI[i]);

      li.appendChild(noSpan);
      li.appendChild(odulSpan);
      el.odulMerdiveniListe.appendChild(li);
    }
  }

  // =========================================================================
  // OYUN AKIŞI
  // =========================================================================
  function oyunuBaslat() {
    tumZamanlayicilariTemizle();
    tumModallariKapat();

    durum.basamak = 0;
    durum.garantiOdul = 0;
    durum.kullanilanSoruMetinleri.clear();
    durum.elenmisSiklar.clear();
    durum.secilenSik = null;
    durum.sureDuraklatildi = false;
    durum.jokerler = {
      yariYariya: false,
      seyirci: false,
      telefon: false,
      degistir: false
    };

    jokerButonlariniGuncelle();
    el.oyuncuAdiGoster.textContent = durum.oyuncuAdi;
    ekranGoster("oyun");

    if (mobilCihazMi()) {
      yatayModaGecmeyiDene();
    }

    soruyuYukle(true);
  }

  function soruyuYukle(yeniSoruSec) {
    durum.asama = "bekliyor";
    durum.secilenSik = null;
    durum.elenmisSiklar.clear();
    durum.sureDuraklatildi = false;

    if (yeniSoruSec) {
      const zorluk = basamakZorluguGetir(durum.basamak);
      durum.aktifSoru = soruSecVeKaristir(zorluk);
    }

    const soru = durum.aktifSoru;
    el.soruSayacGoster.textContent = `${durum.basamak + 1} / 15. Soru`;
    el.hedefOdulGoster.textContent = paraBicimle(ODUL_MERDIVENI[durum.basamak]);
    el.soruKategori.textContent = soru.kategori;
    el.soruZorlukMetin.textContent = `Zorluk ${soru.zorluk} / 5`;
    el.soruGarantiMetin.textContent = `Baraj Güvencesi: ${paraBicimle(durum.garantiOdul)}`;
    el.soruMetni.textContent = soru.soru;
    durumMesajiniGuncelle("", "");

    el.sikButonlar.forEach((buton, indeks) => {
      buton.disabled = false;
      buton.classList.remove(
        "sik-secili",
        "sik-bekleme",
        "sik-dogru",
        "sik-yanlis",
        "sik-elendi"
      );
      document.getElementById(`sik-metin-${indeks}`).textContent = soru.siklar[indeks];
      document.getElementById(`sik-ikon-${indeks}`).textContent = "";
    });

    odulMerdiveniCiz();
    zamanlayiciyiBaslat();
  }

  function durumMesajiniGuncelle(metin, sinif) {
    el.oyunDurumMesaj.textContent = metin;
    el.oyunDurumMesaj.classList.remove("durum-dogru", "durum-yanlis");
    if (sinif) {
      el.oyunDurumMesaj.classList.add(sinif);
    }
  }

  // =========================================================================
  // SÜRE YÖNETİMİ
  // =========================================================================
  function zamanlayiciyiBaslat() {
    if (durum.zamanlayiciId !== null) {
      clearInterval(durum.zamanlayiciId);
      durum.zamanlayiciId = null;
    }

    const sure = basamakSuresiGetir(durum.basamak);
    durum.toplamSure = sure;

    if (sure === null) {
      durum.kalanSure = null;
      el.sureKapsayici.classList.remove("sure-kritik");
      el.sureKapsayici.classList.add("sure-sinirsiz");
      el.sureMetin.textContent = "∞";
      el.sureIlerleme.style.strokeDashoffset = "0";
      return;
    }

    durum.kalanSure = sure;
    el.sureKapsayici.classList.remove("sure-sinirsiz", "sure-kritik");
    sureGorseliniGuncelle();

    durum.zamanlayiciId = setInterval(() => {
      if (durum.sureDuraklatildi || durum.asama !== "bekliyor") return;

      durum.kalanSure -= 1;
      sureGorseliniGuncelle();

      if (durum.kalanSure > 0) {
        ses.tikTak(durum.kalanSure <= 10);
      }

      if (durum.kalanSure <= 0) {
        clearInterval(durum.zamanlayiciId);
        durum.zamanlayiciId = null;
        sureDoldu();
      }
    }, 1000);
  }

  function sureGorseliniGuncelle() {
    if (durum.toplamSure === null || durum.kalanSure === null) return;

    const oran = Math.max(0, durum.kalanSure) / durum.toplamSure;
    const offset = DAIRESEL_CEVRE * (1 - oran);
    el.sureIlerleme.style.strokeDashoffset = offset.toFixed(2);
    el.sureMetin.textContent = String(Math.max(0, durum.kalanSure));

    if (durum.kalanSure <= 10) {
      el.sureKapsayici.classList.add("sure-kritik");
    } else {
      el.sureKapsayici.classList.remove("sure-kritik");
    }
  }

  function sureDoldu() {
    tumModallariKapat();
    durum.asama = "sonuc";
    ses.yanlis();
    durumMesajiniGuncelle("Süre doldu! Doğru cevap gösteriliyor.", "durum-yanlis");

    sikButonlariniKilitle();
    dogruSikkiIsaretle();

    durum.sonrakiId = setTimeout(() => {
      oyunuBitir("sure");
    }, 2200);
  }

  // =========================================================================
  // ŞIK SEÇİMİ VE "SON KARARIN MI?" ONAY AKIŞI
  // =========================================================================
  function sikSec(indeks) {
    if (durum.asama !== "bekliyor") return;
    if (durum.elenmisSiklar.has(indeks)) return;
    if (acikModalVarMi()) return;

    durum.secilenSik = indeks;
    durum.asama = "onay";
    durum.sureDuraklatildi = true;

    el.sikButonlar.forEach((b, i) => {
      b.classList.toggle("sik-secili", i === indeks);
    });

    const secilenMetin = durum.aktifSoru.siklar[indeks];
    el.onayModalAciklama.textContent = `${SIK_HARFLERI[indeks]} şıkkını ("${secilenMetin}") seçtiniz. Son kararınız mı?`;
    el.onayModal.classList.remove("gizli");
    el.onayEvetButon.focus();
  }

  function onayIptalEt() {
    if (durum.asama !== "onay") return;
    el.onayModal.classList.add("gizli");
    el.sikButonlar.forEach((b) => b.classList.remove("sik-secili"));
    durum.secilenSik = null;
    durum.asama = "bekliyor";
    durum.sureDuraklatildi = false;
  }

  function onayKabulEt() {
    if (durum.asama !== "onay" || durum.secilenSik === null) return;

    el.onayModal.classList.add("gizli");
    durum.asama = "gerilim";
    if (durum.zamanlayiciId !== null) {
      clearInterval(durum.zamanlayiciId);
      durum.zamanlayiciId = null;
    }

    sikButonlariniKilitle();

    const secilenButon = el.sikButonlar[durum.secilenSik];
    secilenButon.classList.remove("sik-secili");
    secilenButon.classList.add("sik-bekleme");

    ses.onay();
    ses.gerilimNabziBaslat();
    durumMesajiniGuncelle("Cevabınız kilitlendi, sonuç bekleniyor...", "");

    // 2 saniyelik gerilim ardından sonucu aç
    durum.gerilimId = setTimeout(() => {
      cevabiDegerlendir();
    }, 2000);
  }

  function sikButonlariniKilitle() {
    el.sikButonlar.forEach((b) => {
      b.disabled = true;
    });
  }

  function dogruSikkiIsaretle() {
    const dogruIndeks = durum.aktifSoru.dogru;
    const dogruButon = el.sikButonlar[dogruIndeks];
    dogruButon.classList.remove("sik-bekleme", "sik-secili");
    dogruButon.classList.add("sik-dogru");
    document.getElementById(`sik-ikon-${dogruIndeks}`).textContent = "✓";
  }

  function cevabiDegerlendir() {
    durum.asama = "sonuc";
    const secilen = durum.secilenSik;
    const dogruIndeks = durum.aktifSoru.dogru;
    const secilenButon = el.sikButonlar[secilen];
    secilenButon.classList.remove("sik-bekleme");

    if (secilen === dogruIndeks) {
      dogruSikkiIsaretle();
      const kazanilan = ODUL_MERDIVENI[durum.basamak];

      // Baraj kontrolü
      if (BARAJ_INDEKSLERI.includes(durum.basamak)) {
        durum.garantiOdul = kazanilan;
      }

      if (durum.basamak === ODUL_MERDIVENI.length - 1) {
        // 15. Soru - BÜYÜK ÖDÜL (5.000.000 TL)
        ses.kazanmaFanfari();
        konfetiBaslat(180);
        durumMesajiniGuncelle(
          `Mükemmel! ${paraBicimle(kazanilan)} büyük ödülü kazandınız!`,
          "durum-dogru"
        );
        durum.sonrakiId = setTimeout(() => {
          oyunuBitir("zirve");
        }, 2400);
        return;
      }

      if (durum.basamak === 9) {
        ses.kazanmaFanfari();
        konfetiBaslat(100);
        durumMesajiniGuncelle(
          `Doğru cevap! 2. Baraj (${paraBicimle(kazanilan)}) geçildi!`,
          "durum-dogru"
        );
      } else if (durum.basamak === 4) {
        ses.kazanmaFanfari();
        durumMesajiniGuncelle(
          `Doğru cevap! 1. Baraj (${paraBicimle(kazanilan)}) güvence altında!`,
          "durum-dogru"
        );
      } else {
        ses.dogru();
        durumMesajiniGuncelle(
          `Doğru cevap! ${paraBicimle(kazanilan)} kazanıldı.`,
          "durum-dogru"
        );
      }

      durum.sonrakiId = setTimeout(() => {
        durum.basamak += 1;
        soruyuYukle(true);
      }, 1700);
    } else {
      // Yanlış cevap
      secilenButon.classList.add("sik-yanlis");
      document.getElementById(`sik-ikon-${secilen}`).textContent = "✕";
      dogruSikkiIsaretle();
      ses.yanlis();

      durumMesajiniGuncelle(
        `Yanlış cevap! Doğru şık: ${SIK_HARFLERI[dogruIndeks]}.`,
        "durum-yanlis"
      );

      durum.sonrakiId = setTimeout(() => {
        oyunuBitir("yanlis");
      }, 2200);
    }
  }

  // =========================================================================
  // JOKERLER
  // =========================================================================
  function jokerButonlariniGuncelle() {
    const eslesme = [
      [el.jokerYari, durum.jokerler.yariYariya],
      [el.jokerSeyirci, durum.jokerler.seyirci],
      [el.jokerTelefon, durum.jokerler.telefon],
      [el.jokerDegistir, durum.jokerler.degistir]
    ];

    eslesme.forEach(([buton, kullanildi]) => {
      buton.disabled = kullanildi;
      buton.classList.toggle("joker-kullanildi", kullanildi);
    });
  }

  function jokerKullanilabilirMi(jokerAnahtari) {
    if (durum.asama !== "bekliyor") return false;
    if (durum.jokerler[jokerAnahtari]) return false;
    if (acikModalVarMi()) return false;
    return true;
  }

  // 1. Yarı Yarıya Jokeri
  function yariYariyaKullan() {
    if (!jokerKullanilabilirMi("yariYariya")) return;

    durum.jokerler.yariYariya = true;
    jokerButonlariniGuncelle();
    ses.joker();

    const dogruIndeks = durum.aktifSoru.dogru;
    const yanlisIndeksler = [0, 1, 2, 3].filter((i) => i !== dogruIndeks);
    const elenecekler = diziKaristir(yanlisIndeksler).slice(0, 2);

    elenecekler.forEach((i) => {
      durum.elenmisSiklar.add(i);
      const buton = el.sikButonlar[i];
      buton.disabled = true;
      buton.classList.add("sik-elendi");
    });

    durumMesajiniGuncelle("Yarı Yarıya jokeri kullanıldı: İki yanlış şık elendi.", "");
  }

  // 2. Seyirciye Sor Jokeri
  function seyirciyeSorKullan() {
    if (!jokerKullanilabilirMi("seyirci")) return;

    durum.jokerler.seyirci = true;
    jokerButonlariniGuncelle();
    ses.joker();
    durum.sureDuraklatildi = true;

    const kalanIndeksler = [0, 1, 2, 3].filter((i) => !durum.elenmisSiklar.has(i));
    const dogruIndeks = durum.aktifSoru.dogru;
    const zorluk = durum.aktifSoru.zorluk;
    const yuzdeler = [0, 0, 0, 0];

    // Zorluğa göre doğru şıkkın oy oranı belirginlikten kararsızlığa iner
    let dogruTaban;
    if (kalanIndeksler.length === 2) {
      const tabanlar2 = { 1: 78, 2: 68, 3: 58, 4: 50, 5: 44 };
      dogruTaban = tabanlar2[zorluk] + Math.floor(Math.random() * 11) - 4;
    } else {
      const tabanlar4 = { 1: 66, 2: 55, 3: 43, 4: 33, 5: 27 };
      dogruTaban = tabanlar4[zorluk] + Math.floor(Math.random() * 11) - 4;
    }
    dogruTaban = Math.max(20, Math.min(84, dogruTaban));
    yuzdeler[dogruIndeks] = dogruTaban;

    const digerIndeksler = kalanIndeksler.filter((i) => i !== dogruIndeks);
    let kalanYuzde = 100 - dogruTaban;

    // Kalan yüzdeyi diğer şıklara dağıt
    const agirliklar = digerIndeksler.map(() => 0.4 + Math.random());
    const toplamAgirlik = agirliklar.reduce((t, d) => t + d, 0);

    digerIndeksler.forEach((sikIdx, sira) => {
      if (sira === digerIndeksler.length - 1) {
        yuzdeler[sikIdx] = kalanYuzde;
      } else {
        const pay = Math.round((agirliklar[sira] / toplamAgirlik) * (100 - dogruTaban));
        const guvenliPay = Math.min(kalanYuzde, Math.max(0, pay));
        yuzdeler[sikIdx] = guvenliPay;
        kalanYuzde -= guvenliPay;
      }
    });

    // Grafik HTML'ini oluştur
    el.seyirciGrafik.innerHTML = "";
    SIK_HARFLERI.forEach((harf, i) => {
      const sutun = document.createElement("div");
      sutun.className = "seyirci-sutun";

      const yuzdeSpan = document.createElement("span");
      yuzdeSpan.className = "seyirci-yuzde";
      yuzdeSpan.textContent = `%${yuzdeler[i]}`;

      const alan = document.createElement("div");
      alan.className = "seyirci-cubuk-alan";

      const cubuk = document.createElement("div");
      cubuk.className = "seyirci-cubuk";
      alan.appendChild(cubuk);

      const harfSpan = document.createElement("span");
      harfSpan.className = "seyirci-harf";
      harfSpan.textContent = harf;

      sutun.appendChild(yuzdeSpan);
      sutun.appendChild(alan);
      sutun.appendChild(harfSpan);
      el.seyirciGrafik.appendChild(sutun);

      // Animasyonlu çubuk yükselmesi
      requestAnimationFrame(() => {
        setTimeout(() => {
          cubuk.style.height = `${yuzdeler[i]}%`;
        }, 40);
      });
    });

    el.seyirciModal.classList.remove("gizli");
    el.seyirciKapatButon.focus();
  }

  function seyirciModalKapat() {
    el.seyirciModal.classList.add("gizli");
    if (durum.asama === "bekliyor") {
      durum.sureDuraklatildi = false;
    }
  }

  // 3. Telefon Jokeri
  function telefonJokeriKullan() {
    if (!jokerKullanilabilirMi("telefon")) return;

    durum.jokerler.telefon = true;
    jokerButonlariniGuncelle();
    ses.joker();
    durum.sureDuraklatildi = true;
    durum.telefonAramaDevam = true;

    const arkadas = ARKADAS_ISIMLERI[Math.floor(Math.random() * ARKADAS_ISIMLERI.length)];
    el.telefonAramaDurum.classList.remove("gizli");
    el.telefonMesajKutu.classList.add("gizli");
    el.telefonKapatButon.classList.add("gizli");
    el.telefonDurumMetin.textContent = `${arkadas} aranıyor, bağlantı kuruluyor...`;
    el.telefonModal.classList.remove("gizli");

    durum.telefonId = setTimeout(() => {
      durum.telefonAramaDevam = false;
      const zorluk = durum.aktifSoru.zorluk;
      const dogruIndeks = durum.aktifSoru.dogru;
      const kalanIndeksler = [0, 1, 2, 3].filter((i) => !durum.elenmisSiklar.has(i));
      const yanlisKalanlar = kalanIndeksler.filter((i) => i !== dogruIndeks);

      // Zorluk arttıkça arkadaşın doğruluk ve emin olma oranı azalır
      const dogrulukOlasiliklari = { 1: 0.96, 2: 0.88, 3: 0.75, 4: 0.6, 5: 0.48 };
      const dogruBilecekMi = Math.random() < dogrulukOlasiliklari[zorluk];

      const tahminIndeksi =
        dogruBilecekMi || yanlisKalanlar.length === 0
          ? dogruIndeks
          : yanlisKalanlar[Math.floor(Math.random() * yanlisKalanlar.length)];

      const tahminHarfi = SIK_HARFLERI[tahminIndeksi];
      const tahminMetni = durum.aktifSoru.siklar[tahminIndeksi];

      let mesaj = "";
      if (zorluk <= 2) {
        mesaj = `"Soruyu çok net hatırlıyorum. %95 eminim, cevap kesinlikle ${tahminHarfi} şıkkı (${tahminMetni})."`;
      } else if (zorluk === 3) {
        mesaj = `"Biraz düşündürdü ama büyük ihtimalle ${tahminHarfi} şıkkı (${tahminMetni}) doğru cevap."`;
      } else if (zorluk === 4) {
        mesaj = `"Zor bir soruymuş... İki şık arasında kaldım ama içimden geçen ${tahminHarfi} şıkkı (${tahminMetni}), yine de dikkatli ol."`;
      } else {
        mesaj = `"Gerçekten çok zor soru, kesin konuşmak güç. Tahminim ${tahminHarfi} şıkkı (${tahminMetni}) yönünde ama tamamen emin değilim."`;
      }

      el.telefonAramaDurum.classList.add("gizli");
      el.telefonKisiAd.textContent = `${arkadas} (Telefon Bağlantısı)`;
      el.telefonMesajMetin.textContent = mesaj;
      el.telefonMesajKutu.classList.remove("gizli");
      el.telefonKapatButon.classList.remove("gizli");
      el.telefonKapatButon.focus();
    }, 1800);
  }

  function telefonModalKapat() {
    if (durum.telefonAramaDevam) return;
    el.telefonModal.classList.add("gizli");
    if (durum.asama === "bekliyor") {
      durum.sureDuraklatildi = false;
    }
  }

  // 4. Soru Değiştir Jokeri
  function soruDegistirKullan() {
    if (!jokerKullanilabilirMi("degistir")) return;

    durum.jokerler.degistir = true;
    jokerButonlariniGuncelle();
    ses.joker();

    soruyuYukle(true);
    durumMesajiniGuncelle("Soru Değiştir kullanıldı: Aynı zorlukta yeni soru getirildi.", "");
  }

  // =========================================================================
  // ÇEKİLME VE BİTİŞ İŞLEMLERİ
  // =========================================================================
  function cekilModalAc() {
    if (durum.asama !== "bekliyor" || acikModalVarMi()) return;

    durum.sureDuraklatildi = true;
    const mevcutOdul = mevcutKazanilanOdulGetir();

    el.cekilModalAciklama.textContent =
      mevcutOdul > 0
        ? `Şu ana kadar kazandığınız ${paraBicimle(mevcutOdul)} ödülü alarak yarışmadan çekilmek istediğinize emin misiniz?`
        : "Henüz bir ödül kazanmadınız. Yarışmadan 0 TL ile çekilmek istediğinize emin misiniz?";

    el.cekilModal.classList.remove("gizli");
    el.cekilEvetButon.focus();
  }

  function cekilModalKapat() {
    el.cekilModal.classList.add("gizli");
    if (durum.asama === "bekliyor") {
      durum.sureDuraklatildi = false;
    }
  }

  function cekilmeyiOnayla() {
    el.cekilModal.classList.add("gizli");
    oyunuBitir("cekil");
  }

  function oyunuBitir(sebep) {
    tumZamanlayicilariTemizle();
    tumModallariKapat();
    durum.asama = "bitti";

    let kazanilan = 0;
    let durumEtiketi = "Yarışma Tamamlandı";
    let baslik = "Tebrikler!";
    let ozet = "";
    let dogruCevabiGoster = false;

    if (sebep === "zirve") {
      kazanilan = ODUL_MERDIVENI[ODUL_MERDIVENI.length - 1];
      durumEtiketi = "Büyük Zafer · 15 / 15 Soru";
      baslik = `Zirveye Ulaştınız, ${durum.oyuncuAdi}!`;
      ozet = "Tüm soruları doğru yanıtlayarak 5.000.000 TL büyük ödülün sahibi oldunuz.";
    } else if (sebep === "cekil") {
      kazanilan = mevcutKazanilanOdulGetir();
      durumEtiketi = `Yarışmadan Çekildi · ${durum.basamak + 1}. Soruda`;
      baslik = kazanilan > 0 ? `Tebrikler, ${durum.oyuncuAdi}!` : `Yarışma Sona Erdi`;
      ozet =
        kazanilan > 0
          ? `${durum.basamak}. soruyu başarıyla tamamladıktan sonra ${paraBicimle(kazanilan)} ödülle çekildiniz.`
          : "İlk soruda yarışmadan çekildiniz.";
      if (kazanilan >= 200000) {
        konfetiBaslat(90);
        ses.kazanmaFanfari();
      }
    } else if (sebep === "yanlis") {
      kazanilan = durum.garantiOdul;
      durumEtiketi = `Yanlış Cevap · ${durum.basamak + 1}. Soruda Elendi`;
      baslik = kazanilan > 0 ? `Baraj Ödülü Sizin, ${durum.oyuncuAdi}` : "Yarışma Sona Erdi";
      ozet =
        kazanilan > 0
          ? `${durum.basamak + 1}. soruda elendiniz ancak geçtiğiniz baraj sayesinde ${paraBicimle(kazanilan)} kazandınız.`
          : `${durum.basamak + 1}. soruda elendiniz. İlk barajı geçemediğiniz için ödül kazanamadınız.`;
      dogruCevabiGoster = true;
    } else if (sebep === "sure") {
      kazanilan = durum.garantiOdul;
      durumEtiketi = `Süre Doldu · ${durum.basamak + 1}. Soruda Elendi`;
      baslik = kazanilan > 0 ? `Baraj Ödülü Sizin, ${durum.oyuncuAdi}` : "Süre Doldu";
      ozet =
        kazanilan > 0
          ? `${durum.basamak + 1}. soruda süre doldu. Son geçtiğiniz barajdan ${paraBicimle(kazanilan)} kazandınız.`
          : `${durum.basamak + 1}. soruda süre doldu ve yarışma sona erdi.`;
      dogruCevabiGoster = true;
    }

    el.bitisDurumEtiket.textContent = durumEtiketi;
    el.bitisBaslik.textContent = baslik;
    el.bitisOdul.textContent = paraBicimle(kazanilan);
    el.bitisOzet.textContent = ozet;

    if (dogruCevabiGoster && durum.aktifSoru) {
      const dIdx = durum.aktifSoru.dogru;
      el.bitisDogruCevapMetin.textContent = `${SIK_HARFLERI[dIdx]}: ${durum.aktifSoru.siklar[dIdx]}`;
      el.bitisDogruCevapKutu.classList.remove("gizli");
    } else {
      el.bitisDogruCevapKutu.classList.add("gizli");
    }

    skoruKaydet(durum.oyuncuAdi, kazanilan, durum.basamak + 1);
    skorTablolariniCiz();
    ekranGoster("bitis");
  }

  // =========================================================================
  // SKOR TABLOSU (localStorage - En İyi 10)
  // =========================================================================
  function skorlariOku() {
    try {
      const ham = localStorage.getItem(SKOR_DEPOLAMA_ANAHTARI);
      if (!ham) return [];
      const liste = JSON.parse(ham);
      return Array.isArray(liste) ? liste : [];
    } catch (_hata) {
      return [];
    }
  }

  function skoruKaydet(isim, odul, soruNo) {
    const skorlar = skorlariOku();
    const bugun = new Date().toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });

    skorlar.push({
      isim,
      odul,
      soru: soruNo,
      tarih: bugun,
      zamanDamgasi: Date.now()
    });

    skorlar.sort((a, b) => {
      if (b.odul !== a.odul) return b.odul - a.odul;
      if (b.soru !== a.soru) return b.soru - a.soru;
      return b.zamanDamgasi - a.zamanDamgasi;
    });

    const enIyiOn = skorlar.slice(0, 10);
    try {
      localStorage.setItem(SKOR_DEPOLAMA_ANAHTARI, JSON.stringify(enIyiOn));
    } catch (_hata) {
      // Depolama erişilemiyorsa sessizce geç
    }
  }

  function skorTablosuOlustur(hedefKapsayici) {
    const skorlar = skorlariOku();
    hedefKapsayici.innerHTML = "";

    if (skorlar.length === 0) {
      const p = document.createElement("p");
      p.className = "skor-bos-mesaj";
      p.textContent = "Henüz kaydedilmiş bir skor bulunmuyor. İlk yarışmayı tamamlayın!";
      hedefKapsayici.appendChild(p);
      return;
    }

    const tablo = document.createElement("table");
    tablo.className = "skor-tablo";

    const thead = document.createElement("thead");
    thead.innerHTML = `
      <tr>
        <th>#</th>
        <th>Yarışmacı</th>
        <th>Ödül</th>
        <th>Tarih</th>
      </tr>
    `;

    const tbody = document.createElement("tbody");
    skorlar.forEach((kayit, i) => {
      const tr = document.createElement("tr");

      const tdSira = document.createElement("td");
      tdSira.className = "hucre-sira";
      tdSira.textContent = String(i + 1);

      const tdIsim = document.createElement("td");
      tdIsim.textContent = kayit.isim;

      const tdOdul = document.createElement("td");
      tdOdul.className = "hucre-odul";
      tdOdul.textContent = paraBicimle(kayit.odul);

      const tdTarih = document.createElement("td");
      tdTarih.className = "hucre-tarih";
      tdTarih.textContent = kayit.tarih;

      tr.appendChild(tdSira);
      tr.appendChild(tdIsim);
      tr.appendChild(tdOdul);
      tr.appendChild(tdTarih);
      tbody.appendChild(tr);
    });

    tablo.appendChild(thead);
    tablo.appendChild(tbody);
    hedefKapsayici.appendChild(tablo);
  }

  function skorTablolariniCiz() {
    skorTablosuOlustur(el.girisSkorTablosu);
    skorTablosuOlustur(el.bitisSkorTablosu);
  }

  function skorlariTemizle() {
    try {
      localStorage.removeItem(SKOR_DEPOLAMA_ANAHTARI);
    } catch (_hata) {
      // Depolama erişilemiyorsa sessizce geç
    }
    skorTablolariniCiz();
  }

  // =========================================================================
  // MODAL VE ÇEKMECE YÖNETİMİ
  // =========================================================================
  function acikModalVarMi() {
    return (
      !el.onayModal.classList.contains("gizli") ||
      !el.cekilModal.classList.contains("gizli") ||
      !el.seyirciModal.classList.contains("gizli") ||
      !el.telefonModal.classList.contains("gizli") ||
      !el.kurallarModal.classList.contains("gizli") ||
      !el.skorModal.classList.contains("gizli")
    );
  }

  function tumModallariKapat() {
    el.onayModal.classList.add("gizli");
    el.cekilModal.classList.add("gizli");
    el.seyirciModal.classList.add("gizli");
    el.telefonModal.classList.add("gizli");
    el.kurallarModal.classList.add("gizli");
    el.skorModal.classList.add("gizli");
    merdivenPaneliniKapat();
  }

  function merdivenPaneliniAc() {
    el.merdivenPanel.classList.add("merdiven-acik");
    el.merdivenAcButon.setAttribute("aria-expanded", "true");
  }

  function merdivenPaneliniKapat() {
    el.merdivenPanel.classList.remove("merdiven-acik");
    el.merdivenAcButon.setAttribute("aria-expanded", "false");
  }

  // =========================================================================
  // OLAY DİNLEYİCİLERİ VE KLAVYE KISAYOLLARI
  // =========================================================================
  function olaylariBagla() {
    // Giriş formu
    el.baslamaFormu.addEventListener("submit", (e) => {
      e.preventDefault();
      const ad = el.oyuncuAdiInput.value.trim();
      if (!ad) {
        el.isimHata.classList.remove("gizli");
        el.oyuncuAdiInput.focus();
        return;
      }
      el.isimHata.classList.add("gizli");
      durum.oyuncuAdi = ad;
      ses.baglamHazirla();
      oyunuBaslat();
    });

    el.oyuncuAdiInput.addEventListener("input", () => {
      if (el.oyuncuAdiInput.value.trim()) {
        el.isimHata.classList.add("gizli");
      }
    });

    el.nasilOynanirButon.addEventListener("click", () => {
      el.kurallarModal.classList.remove("gizli");
      el.kurallarKapatButon.focus();
    });

    el.kurallarKapatButon.addEventListener("click", () => {
      el.kurallarModal.classList.add("gizli");
    });

    el.girisSkorButon.addEventListener("click", () => {
      skorTablolariniCiz();
      el.skorModal.classList.remove("gizli");
      el.skorKapatButon.focus();
    });

    el.skorKapatButon.addEventListener("click", () => {
      el.skorModal.classList.add("gizli");
    });

    el.skorSifirlaButon.addEventListener("click", skorlariTemizle);

    // Ses ve yatay ekran kontrolleri
    el.sesButon.addEventListener("click", () => ses.durumDegistir());
    el.yatayZorlaButon.addEventListener("click", yatayModaGecmeyiDene);

    window.addEventListener("resize", yatayDurumuDenetle);
    window.addEventListener("orientationchange", () => {
      setTimeout(yatayDurumuDenetle, 120);
    });

    // Şık butonları
    el.sikButonlar.forEach((buton) => {
      buton.addEventListener("click", () => {
        const indeks = Number(buton.dataset.indeks);
        sikSec(indeks);
      });
    });

    // Onay modalı
    el.onayIptalButon.addEventListener("click", onayIptalEt);
    el.onayEvetButon.addEventListener("click", onayKabulEt);

    // Çekilme modalı
    el.cekilButon.addEventListener("click", cekilModalAc);
    el.cekilIptalButon.addEventListener("click", cekilModalKapat);
    el.cekilEvetButon.addEventListener("click", cekilmeyiOnayla);

    // Joker butonları
    el.jokerYari.addEventListener("click", yariYariyaKullan);
    el.jokerSeyirci.addEventListener("click", seyirciyeSorKullan);
    el.seyirciKapatButon.addEventListener("click", seyirciModalKapat);

    el.jokerTelefon.addEventListener("click", telefonJokeriKullan);
    el.telefonKapatButon.addEventListener("click", telefonModalKapat);

    el.jokerDegistir.addEventListener("click", soruDegistirKullan);

    // Mobil merdiven çekmecesi
    el.merdivenAcButon.addEventListener("click", () => {
      if (el.merdivenPanel.classList.contains("merdiven-acik")) {
        merdivenPaneliniKapat();
      } else {
        merdivenPaneliniAc();
      }
    });
    el.merdivenKapatButon.addEventListener("click", merdivenPaneliniKapat);

    // Bitiş ekranı butonları
    el.tekrarOynaButon.addEventListener("click", oyunuBaslat);
    el.anaSayfaButon.addEventListener("click", () => {
      tumZamanlayicilariTemizle();
      tumModallariKapat();
      ekranGoster("giris");
      el.oyuncuAdiInput.focus();
    });

    // Klavye desteği: A/B/C/D şık seçer, Enter onaylar, Esc iptal eder
    document.addEventListener("keydown", (e) => {
      const tus = e.key.toUpperCase();

      if (e.key === "Escape") {
        if (!el.onayModal.classList.contains("gizli")) {
          e.preventDefault();
          onayIptalEt();
          return;
        }
        if (!el.cekilModal.classList.contains("gizli")) {
          e.preventDefault();
          cekilModalKapat();
          return;
        }
        if (!el.seyirciModal.classList.contains("gizli")) {
          e.preventDefault();
          seyirciModalKapat();
          return;
        }
        if (!el.telefonModal.classList.contains("gizli") && !durum.telefonAramaDevam) {
          e.preventDefault();
          telefonModalKapat();
          return;
        }
        if (!el.kurallarModal.classList.contains("gizli")) {
          e.preventDefault();
          el.kurallarModal.classList.add("gizli");
          return;
        }
        if (!el.skorModal.classList.contains("gizli")) {
          e.preventDefault();
          el.skorModal.classList.add("gizli");
          return;
        }
        if (el.merdivenPanel.classList.contains("merdiven-acik")) {
          e.preventDefault();
          merdivenPaneliniKapat();
        }
        return;
      }

      if (e.key === "Enter" && durum.ekran === "oyun" && durum.asama === "onay") {
        e.preventDefault();
        onayKabulEt();
        return;
      }

      if (
        durum.ekran === "oyun" &&
        durum.asama === "bekliyor" &&
        !acikModalVarMi()
      ) {
        const indeks = SIK_HARFLERI.indexOf(tus);
        if (indeks !== -1) {
          e.preventDefault();
          sikSec(indeks);
        }
      }
    });
  }

  // =========================================================================
  // BAŞLANGIÇ KURULUMU
  // =========================================================================
  function baslat() {
    sesButonunuGuncelle();
    skorTablolariniCiz();
    odulMerdiveniCiz();
    yatayDurumuDenetle();
    olaylariBagla();
  }

  document.addEventListener("DOMContentLoaded", baslat);
})();
