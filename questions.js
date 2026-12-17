/**
 * Zirveye Doğru - Soru Bankası
 * ---------------------------------------------------------------------------
 * Toplam 75 soru içerir: 5 zorluk seviyesinin her birinde 15 soru bulunur.
 * Format: { soru, siklar: [4 adet], dogru: indeks (0-3), zorluk: 1-5, kategori }
 * Kategoriler: Genel Kültür, Tarih, Coğrafya, Bilim, Edebiyat, Spor, Sanat, Türkiye
 */

const SORU_BANKASI = [
  // =========================================================================
  // ZORLUK 1 (Çok Kolay / Başlangıç - 15 Soru)
  // =========================================================================
  {
    soru: "Türkiye Cumhuriyeti'nin başkenti hangi şehrimizdir?",
    siklar: ["İstanbul", "Ankara", "İzmir", "Bursa"],
    dogru: 1,
    zorluk: 1,
    kategori: "Türkiye"
  },
  {
    soru: "Suyun kimyasal formülü aşağıdakilerden hangisidir?",
    siklar: ["CO2", "H2O", "O2", "NaCl"],
    dogru: 1,
    zorluk: 1,
    kategori: "Bilim"
  },
  {
    soru: "Bir yılda toplam kaç mevsim yaşanır?",
    siklar: ["2", "3", "4", "6"],
    dogru: 2,
    zorluk: 1,
    kategori: "Genel Kültür"
  },
  {
    soru: "Dünya'ya en yakın yıldız aşağıdakilerden hangisidir?",
    siklar: ["Sirius", "Kutup Yıldızı", "Güneş", "Betelgeuse"],
    dogru: 2,
    zorluk: 1,
    kategori: "Bilim"
  },
  {
    soru: "İstiklal Marşı'mızın şairi kimdir?",
    siklar: ["Namık Kemal", "Mehmet Akif Ersoy", "Yahya Kemal Beyatlı", "Tevfik Fikret"],
    dogru: 1,
    zorluk: 1,
    kategori: "Edebiyat"
  },
  {
    soru: "Standart bir futbol maçında her takım sahaya kaçar oyuncuyla çıkar?",
    siklar: ["9", "10", "11", "12"],
    dogru: 2,
    zorluk: 1,
    kategori: "Spor"
  },
  {
    soru: "Türkiye'nin nüfus bakımından en kalabalık şehri hangisidir?",
    siklar: ["Ankara", "İzmir", "Antalya", "İstanbul"],
    dogru: 3,
    zorluk: 1,
    kategori: "Coğrafya"
  },
  {
    soru: "Türkiye Cumhuriyeti hangi yılda ilan edilmiştir?",
    siklar: ["1919", "1920", "1922", "1923"],
    dogru: 3,
    zorluk: 1,
    kategori: "Tarih"
  },
  {
    soru: "Dünyaca ünlü 'Mona Lisa' tablosu hangi ressama aittir?",
    siklar: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Rembrandt"],
    dogru: 1,
    zorluk: 1,
    kategori: "Sanat"
  },
  {
    soru: "Dünya'nın tek doğal uydusunun adı nedir?",
    siklar: ["Mars", "Venüs", "Ay", "Titan"],
    dogru: 2,
    zorluk: 1,
    kategori: "Bilim"
  },
  {
    soru: "Günümüz Türk alfabesinde toplam kaç harf bulunmaktadır?",
    siklar: ["26", "28", "29", "32"],
    dogru: 2,
    zorluk: 1,
    kategori: "Genel Kültür"
  },
  {
    soru: "Yüzölçümü bakımından dünyanın en büyük okyanusu hangisidir?",
    siklar: ["Atlas Okyanusu", "Hint Okyanusu", "Büyük Okyanus (Pasifik)", "Arktik Okyanusu"],
    dogru: 2,
    zorluk: 1,
    kategori: "Coğrafya"
  },
  {
    soru: "Basketbolda üç sayı çizgisinin içinden yapılan normal bir saha içi isabet kaç sayı değerindedir?",
    siklar: ["1", "2", "3", "4"],
    dogru: 1,
    zorluk: 1,
    kategori: "Spor"
  },
  {
    soru: "Fıkralarıyla dünyaca tanınan Nasreddin Hoca'nın türbesi Konya'nın hangi ilçesindedir?",
    siklar: ["Ereğli", "Beyşehir", "Akşehir", "Seydişehir"],
    dogru: 2,
    zorluk: 1,
    kategori: "Türkiye"
  },
  {
    soru: "Aşağıdaki müzik aletlerinden hangisi yaylı bir çalgıdır?",
    siklar: ["Flüt", "Keman", "Trompet", "Bateri"],
    dogru: 1,
    zorluk: 1,
    kategori: "Sanat"
  },

  // =========================================================================
  // ZORLUK 2 (Kolay - 15 Soru)
  // =========================================================================
  {
    soru: "Mısır topraklarından geçerek Akdeniz'e dökülen dünyaca ünlü nehir hangisidir?",
    siklar: ["Fırat Nehri", "Nil Nehri", "Tuna Nehri", "Ganj Nehri"],
    dogru: 1,
    zorluk: 2,
    kategori: "Coğrafya"
  },
  {
    soru: "'Suç ve Ceza' romanının yazarı olan Rus edebiyatçı kimdir?",
    siklar: ["Lev Tolstoy", "Anton Çehov", "Fyodor Dostoyevski", "Maksim Gorki"],
    dogru: 2,
    zorluk: 2,
    kategori: "Edebiyat"
  },
  {
    soru: "Türkiye Büyük Millet Meclisi (TBMM) hangi tarihte açılmıştır?",
    siklar: ["19 Mayıs 1919", "23 Nisan 1920", "30 Ağustos 1922", "29 Ekim 1923"],
    dogru: 1,
    zorluk: 2,
    kategori: "Tarih"
  },
  {
    soru: "Deniz seviyesinde normal atmosfer basıncında saf su kaç santigrat derecede kaynar?",
    siklar: ["80 °C", "90 °C", "100 °C", "120 °C"],
    dogru: 2,
    zorluk: 2,
    kategori: "Bilim"
  },
  {
    soru: "Olimpiyat Oyunları'nı simgeleyen bayrakta iç içe geçmiş kaç halka vardır?",
    siklar: ["4", "5", "6", "7"],
    dogru: 1,
    zorluk: 2,
    kategori: "Spor"
  },
  {
    soru: "Peribacaları ile ünlü Kapadokya bölgesi ağırlıklı olarak hangi ilimizin sınırları içindedir?",
    siklar: ["Kayseri", "Nevşehir", "Sivas", "Aksaray"],
    dogru: 1,
    zorluk: 2,
    kategori: "Türkiye"
  },
  {
    soru: "'Yıldızlı Gece' (The Starry Night) tablosunu hangi ünlü ressam yapmıştır?",
    siklar: ["Claude Monet", "Vincent van Gogh", "Salvador Dalí", "Edvard Munch"],
    dogru: 1,
    zorluk: 2,
    kategori: "Sanat"
  },
  {
    soru: "Yetişkin bir insanın iskelet sisteminde normal şartlarda kaç adet kemik bulunur?",
    siklar: ["186", "206", "226", "256"],
    dogru: 1,
    zorluk: 2,
    kategori: "Bilim"
  },
  {
    soru: "Türkiye'nin en yüksek dağı aşağıdakilerden hangisidir?",
    siklar: ["Erciyes Dağı", "Kaçkar Dağı", "Süphan Dağı", "Ağrı Dağı"],
    dogru: 3,
    zorluk: 2,
    kategori: "Coğrafya"
  },
  {
    soru: "Türk edebiyatının sevilen eserlerinden 'Kürk Mantolu Madonna'nın yazarı kimdir?",
    siklar: ["Reşat Nuri Güntekin", "Sabahattin Ali", "Yakup Kadri Karaosmanoğlu", "Peyami Safa"],
    dogru: 1,
    zorluk: 2,
    kategori: "Edebiyat"
  },
  {
    soru: "Satrançta oyun başlangıcında her iki oyuncunun tahtada kaç piyonu bulunur?",
    siklar: ["6", "8", "10", "16"],
    dogru: 1,
    zorluk: 2,
    kategori: "Genel Kültür"
  },
  {
    soru: "İstanbul'un Fatih Sultan Mehmet tarafından fethi hangi yılda gerçekleşmiştir?",
    siklar: ["1071", "1299", "1453", "1517"],
    dogru: 2,
    zorluk: 2,
    kategori: "Tarih"
  },
  {
    soru: "Aşağıdaki illerimizden hangisi Ege Bölgesi'nde yer alır?",
    siklar: ["Mersin", "Aydın", "Bolu", "Sinop"],
    dogru: 1,
    zorluk: 2,
    kategori: "Türkiye"
  },
  {
    soru: "Mimaride yapının üstünü örten yarım küre biçimindeki mimari öğeye ne ad verilir?",
    siklar: ["Sütun", "Kemer", "Kubbe", "Friz"],
    dogru: 2,
    zorluk: 2,
    kategori: "Sanat"
  },
  {
    soru: "Klasik bir manyetik pusulanın renkli ibresi her zaman hangi ana yönü gösterir?",
    siklar: ["Güney", "Doğu", "Batı", "Kuzey"],
    dogru: 3,
    zorluk: 2,
    kategori: "Genel Kültür"
  },

  // =========================================================================
  // ZORLUK 3 (Orta - 15 Soru)
  // =========================================================================
  {
    soru: "Periyodik tabloda 'Au' simgesi hangi kimyasal elementi temsil eder?",
    siklar: ["Gümüş", "Alüminyum", "Altın", "Bakır"],
    dogru: 2,
    zorluk: 3,
    kategori: "Bilim"
  },
  {
    soru: "Reşat Nuri Güntekin'in ünlü 'Çalıkuşu' romanının başkahramanı olan öğretmenin adı nedir?",
    siklar: ["Bihter", "Feride", "Nermin", "Müjgan"],
    dogru: 1,
    zorluk: 3,
    kategori: "Edebiyat"
  },
  {
    soru: "Osmanlı Devleti'nde Lale Devri hangi antlaşmanın imzalanmasıyla başlamıştır?",
    siklar: ["Karlofça Antlaşması", "Pasarofça Antlaşması", "Belgrad Antlaşması", "Küçük Kaynarca Antlaşması"],
    dogru: 1,
    zorluk: 3,
    kategori: "Tarih"
  },
  {
    soru: "Yüzölçümü bakımından Türkiye'nin en büyük gölü hangisidir?",
    siklar: ["Tuz Gölü", "Beyşehir Gölü", "Eğirdir Gölü", "Van Gölü"],
    dogru: 3,
    zorluk: 3,
    kategori: "Coğrafya"
  },
  {
    soru: "1998 yılında Fransa'da düzenlenen FIFA Dünya Kupası'nı finalde Brezilya'yı yenerek hangi ülke kazanmıştır?",
    siklar: ["Almanya", "İtalya", "Fransa", "Arjantin"],
    dogru: 2,
    zorluk: 3,
    kategori: "Spor"
  },
  {
    soru: "Türk resim sanatının başyapıtlarından 'Kaplumbağa Terbiyecisi' tablosunun ressamı kimdir?",
    siklar: ["Şeker Ahmet Paşa", "Osman Hamdi Bey", "İbrahim Çallı", "Hoca Ali Rıza"],
    dogru: 1,
    zorluk: 3,
    kategori: "Sanat"
  },
  {
    soru: "Mustafa Kemal Atatürk'ün 'Ey Türk Gençliği!' diye başlayan Gençliğe Hitabesi hangi büyük eserinin sonunda yer alır?",
    siklar: ["Medeni Bilgiler", "Nutuk", "Geometri", "Cumalı Ordugahı"],
    dogru: 1,
    zorluk: 3,
    kategori: "Türkiye"
  },
  {
    soru: "Sağlıklı bir insan kulağının duyabildiği yaklaşık ses frekans aralığı nedir?",
    siklar: ["1 Hz - 1.000 Hz", "20 Hz - 20.000 Hz", "100 Hz - 50.000 Hz", "500 Hz - 100.000 Hz"],
    dogru: 1,
    zorluk: 3,
    kategori: "Bilim"
  },
  {
    soru: "Dünya edebiyatının ilk modern romanlarından sayılan 'Don Kişot' kimin eseridir?",
    siklar: ["William Shakespeare", "Dante Alighieri", "Miguel de Cervantes", "Victor Hugo"],
    dogru: 2,
    zorluk: 3,
    kategori: "Edebiyat"
  },
  {
    soru: "Cebelitarık Boğazı hangi iki su kütlesini birbirine bağlar?",
    siklar: ["Karadeniz ve Marmara", "Kızıldeniz ve Hint Okyanusu", "Akdeniz ve Atlas Okyanusu", "Kuzey Denizi ve Baltık Denizi"],
    dogru: 2,
    zorluk: 3,
    kategori: "Coğrafya"
  },
  {
    soru: "Türkiye'nin ilk kadın pilotu ve dünyanın ilk kadın savaş pilotu olarak tarihe geçen isim kimdir?",
    siklar: ["Halide Edib Adıvar", "Sabiha Gökçen", "Afet İnan", "Vecihi Hürkuş"],
    dogru: 1,
    zorluk: 3,
    kategori: "Tarih"
  },
  {
    soru: "Atletizmde resmi bir maraton koşusunun standart mesafesi kaç kilometredir?",
    siklar: ["21,097 km", "35,500 km", "42,195 km", "50,000 km"],
    dogru: 2,
    zorluk: 3,
    kategori: "Spor"
  },
  {
    soru: "Mimar Sinan'ın 'ustalık eserim' olarak nitelendirdiği Edirne'deki cami hangisidir?",
    siklar: ["Süleymaniye Camii", "Şehzade Camii", "Selimiye Camii", "Rüstem Paşa Camii"],
    dogru: 2,
    zorluk: 3,
    kategori: "Sanat"
  },
  {
    soru: "Bilgisayar biliminde 1 bayt (byte) veri kaç bitten (bit) oluşur?",
    siklar: ["4", "8", "16", "32"],
    dogru: 1,
    zorluk: 3,
    kategori: "Genel Kültür"
  },
  {
    soru: "Çorum'un Boğazkale ilçesinde yer alan Hattuşa antik kenti hangi Anadolu uygarlığının başkentiydi?",
    siklar: ["Frigler", "Lidyalılar", "Urartular", "Hititler"],
    dogru: 3,
    zorluk: 3,
    kategori: "Türkiye"
  },

  // =========================================================================
  // ZORLUK 4 (Zor - 15 Soru)
  // =========================================================================
  {
    soru: "1928 yılında küf mantarından penisilini keşfederek tıp tarihinde çığır açan bilim insanı kimdir?",
    siklar: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Edward Jenner"],
    dogru: 1,
    zorluk: 4,
    kategori: "Bilim"
  },
  {
    soru: "Türk edebiyatında ilk yerli roman olarak kabul edilen 'Taaşşuk-ı Talat ve Fitnat'ı kim yazmıştır?",
    siklar: ["Namık Kemal", "Ahmet Mithat Efendi", "Şemsettin Sami", "Recaizade Mahmut Ekrem"],
    dogru: 2,
    zorluk: 4,
    kategori: "Edebiyat"
  },
  {
    soru: "Büyük Selçuklu Sultanı Alparslan ile Bizans İmparatoru Romen Diyojen arasındaki Malazgirt Savaşı hangi yılda yapıldı?",
    siklar: ["1040", "1071", "1176", "1243"],
    dogru: 1,
    zorluk: 4,
    kategori: "Tarih"
  },
  {
    soru: "Güney Amerika kıtasında yer alıp okyanusa veya denize hiç kıyısı bulunmayan iki ülkeden biri hangisidir?",
    siklar: ["Peru", "Şili", "Bolivya", "Ekvador"],
    dogru: 2,
    zorluk: 4,
    kategori: "Coğrafya"
  },
  {
    soru: "Teniste aynı takvim yılı içinde Avustralya Açık, Fransa Açık, Wimbledon ve ABD Açık'ı kazanmaya ne ad verilir?",
    siklar: ["Golden Match", "Grand Slam", "Davis Cup", "Tie-Break"],
    dogru: 1,
    zorluk: 4,
    kategori: "Spor"
  },
  {
    soru: "İspanya İç Savaşı'nın yıkımını anlatan 'Guernica' adlı dev boyutlu tablo hangi sanatçıya aittir?",
    siklar: ["Joan Miró", "Pablo Picasso", "Francisco Goya", "Diego Velázquez"],
    dogru: 1,
    zorluk: 4,
    kategori: "Sanat"
  },
  {
    soru: "Yüzölçümü bakımından Türkiye'nin en küçük ili aşağıdakilerden hangisidir?",
    siklar: ["Bartın", "Kilis", "Yalova", "Düzce"],
    dogru: 2,
    zorluk: 4,
    kategori: "Türkiye"
  },
  {
    soru: "1953 yılında DNA'nın çift sarmal yapısını açıklayan ünlü bilimsel makaleyi kimler yayımlamıştır?",
    siklar: ["Albert Einstein ve Niels Bohr", "James Watson ve Francis Crick", "Gregor Mendel ve Charles Darwin", "Max Planck ve Werner Heisenberg"],
    dogru: 1,
    zorluk: 4,
    kategori: "Bilim"
  },
  {
    soru: "15. yüzyıl Divan edebiyatında bir eşeğin başından geçenleri anlatan ünlü hiciv eseri 'Harnâme'nin şairi kimdir?",
    siklar: ["Fuzûlî", "Bâkî", "Şeyhî", "Nef'î"],
    dogru: 2,
    zorluk: 4,
    kategori: "Edebiyat"
  },
  {
    soru: "Osmanlı Devleti'nin Merzifonlu Kara Mustafa Paşa komutasında gerçekleştirdiği II. Viyana Kuşatması hangi yılda olmuştur?",
    siklar: ["1529", "1571", "1683", "1718"],
    dogru: 2,
    zorluk: 4,
    kategori: "Tarih"
  },
  {
    soru: "Bilinen en derin okyanus çukuru olan Mariana Çukuru hangi okyanusta yer almaktadır?",
    siklar: ["Hint Okyanusu", "Atlas Okyanusu", "Büyük Okyanus (Pasifik)", "Güney Okyanusu"],
    dogru: 2,
    zorluk: 4,
    kategori: "Coğrafya"
  },
  {
    soru: "Ünlü 'Düşünen Adam' (Le Penseur) heykelinin yaratıcısı olan Fransız heykeltıraş kimdir?",
    siklar: ["Edgar Degas", "Auguste Rodin", "Constantin Brâncuși", "Alberto Giacometti"],
    dogru: 1,
    zorluk: 4,
    kategori: "Sanat"
  },
  {
    soru: "Türkiye Cumhuriyeti tarihindeki ilk genel nüfus sayımı hangi yılda gerçekleştirilmiştir?",
    siklar: ["1924", "1927", "1930", "1935"],
    dogru: 1,
    zorluk: 4,
    kategori: "Türkiye"
  },
  {
    soru: "Alfred Nobel'in vasiyeti doğrultusunda Nobel Ödülleri ilk kez hangi yılda verilmeye başlanmıştır?",
    siklar: ["1895", "1901", "1909", "1914"],
    dogru: 1,
    zorluk: 4,
    kategori: "Genel Kültür"
  },
  {
    soru: "1896 yılında düzenlenen ilk modern Olimpiyat Oyunları'na hangi şehir ev sahipliği yapmıştır?",
    siklar: ["Paris", "Londra", "Atina", "Roma"],
    dogru: 2,
    zorluk: 4,
    kategori: "Spor"
  },

  // =========================================================================
  // ZORLUK 5 (Çok Zor / Zirve - 15 Soru)
  // =========================================================================
  {
    soru: "Fizikte termodinamik açıdan ulaşılabilen en düşük kuramsal sıcaklık olan mutlak sıfır yaklaşık kaç santigrat derecedir?",
    siklar: ["-173,15 °C", "-273,15 °C", "-315,00 °C", "-459,67 °C"],
    dogru: 1,
    zorluk: 5,
    kategori: "Bilim"
  },
  {
    soru: "1982 yılında Nobel Edebiyat Ödülü'ne layık görülen 'Yüzyıllık Yalnızlık' romanının yazarı kimdir?",
    siklar: ["Jorge Luis Borges", "Mario Vargas Llosa", "Gabriel García Márquez", "Julio Cortázar"],
    dogru: 2,
    zorluk: 5,
    kategori: "Edebiyat"
  },
  {
    soru: "Büyük İskender'in MÖ 331 yılında Pers Kralı III. Darius'u kesin olarak mağlup ettiği savaş hangisidir?",
    siklar: ["Maraton Savaşı", "Termopilai Savaşı", "Gaugamela Savaşı", "Kadeş Savaşı"],
    dogru: 2,
    zorluk: 5,
    kategori: "Tarih"
  },
  {
    soru: "Afrika kıtasında yer alan ve topraklarının tamamı Güney Afrika Cumhuriyeti ile çevrili olan ülke hangisidir?",
    siklar: ["Esvatini", "Lesotho", "Botsvana", "Malavi"],
    dogru: 1,
    zorluk: 5,
    kategori: "Coğrafya"
  },
  {
    soru: "1886 yılında Johannes Zukertort'u yenerek tarihin ilk resmi Dünya Satranç Şampiyonu unvanını alan oyuncu kimdir?",
    siklar: ["Emanuel Lasker", "José Raúl Capablanca", "Wilhelm Steinitz", "Aleksandr Alehin"],
    dogru: 2,
    zorluk: 5,
    kategori: "Spor"
  },
  {
    soru: "'İnci Küpeli Kız' adlı başyapıtı yapan 17. yüzyıl Hollandalı Barok dönem ressamı kimdir?",
    siklar: ["Rembrandt van Rijn", "Johannes Vermeer", "Frans Hals", "Jan Steen"],
    dogru: 1,
    zorluk: 5,
    kategori: "Sanat"
  },
  {
    soru: "Türkiye'nin UNESCO Dünya Mirası Listesi'ne 1985 yılında giren ilk üç varlığından biri olan Divriği Ulu Camii ve Darüşşifası hangi ilimizdedir?",
    siklar: ["Erzurum", "Sivas", "Kayseri", "Konya"],
    dogru: 1,
    zorluk: 5,
    kategori: "Türkiye"
  },
  {
    soru: "1831 yılında elektromanyetik indüksiyon yasasını keşfederek elektrik motoru ve dinamonun temelini atan bilim insanı kimdir?",
    siklar: ["James Clerk Maxwell", "Michael Faraday", "André-Marie Ampère", "Alessandro Volta"],
    dogru: 1,
    zorluk: 5,
    kategori: "Bilim"
  },
  {
    soru: "Türk edebiyatının dönüm noktalarından 'Tutunamayanlar' romanının yazarı Oğuz Atay'ın asıl mesleği neydi?",
    siklar: ["Mimar", "İnşaat Mühendisi", "Hukukçu", "Tıp Doktoru"],
    dogru: 1,
    zorluk: 5,
    kategori: "Edebiyat"
  },
  {
    soru: "İngiltere Kralı John tarafından baronların baskısıyla imzalanan 'Magna Carta' hangi yılda kabul edilmiştir?",
    siklar: ["1066", "1215", "1348", "1492"],
    dogru: 1,
    zorluk: 5,
    kategori: "Tarih"
  },
  {
    soru: "Bering Boğazı coğrafi olarak hangi iki kıtayı birbirinden ayırır?",
    siklar: ["Avrupa ve Afrika", "Asya ve Avustralya", "Asya ve Kuzey Amerika", "Kuzey Amerika ve Güney Amerika"],
    dogru: 2,
    zorluk: 5,
    kategori: "Coğrafya"
  },
  {
    soru: "'Türk Beşleri' arasında yer alan ve ünlü 'Yunus Emre Oratoryosu'nu besteleyen bestecimiz kimdir?",
    siklar: ["Ulvi Cemal Erkin", "Cemal Reşit Rey", "Ahmed Adnan Saygun", "Hasan Ferit Alnar"],
    dogru: 2,
    zorluk: 5,
    kategori: "Sanat"
  },
  {
    soru: "Tarihin bilinen en eski anıtsal tapınak kompleksi Göbeklitepe hangi ilimizdedir ve hangi yıl UNESCO Dünya Mirası Listesi'ne girmiştir?",
    siklar: ["Gaziantep - 2015", "Şanlıurfa - 2018", "Mardin - 2016", "Adıyaman - 2019"],
    dogru: 1,
    zorluk: 5,
    kategori: "Türkiye"
  },
  {
    soru: "İki farklı bilim dalında (Fizik ve Kimya) Nobel Ödülü kazanmayı başarmış tek bilim insanı kimdir?",
    siklar: ["Linus Pauling", "John Bardeen", "Marie Curie", "Frederick Sanger"],
    dogru: 2,
    zorluk: 5,
    kategori: "Genel Kültür"
  },
  {
    soru: "Modern Olimpiyat Oyunları tarihinde kadın sporcular ilk kez hangi yıl ve şehirde yarışmıştır?",
    siklar: ["1896 - Atina", "1900 - Paris", "1908 - Londra", "1912 - Stockholm"],
    dogru: 1,
    zorluk: 5,
    kategori: "Spor"
  }
];
