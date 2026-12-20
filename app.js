// İlan verilerinin bulunduğu dosya
const ADRES = "ilanlar.json";

// Tarayıcıda kullanılacak depolama anahtarı
const LISTE_ANAHTARI = "basvuracaklarim";

// HTML öğelerini seçmek için yardımcı fonksiyon
const $ = (secici) => document.querySelector(secici);

// Çalışma alanlarının Türkçe karşılıkları
const ALAN_ADI = {
    "on-yuz": "Ön yüz",
    "arka-uc": "Arka uç",
    veri: "Veri",
    sistem: "Sistem"
};

// Bütün ilanların saklanacağı dizi
let ilanlar = [];

// Filtreleme ve arama elemanları
const alan = $("#alan");
const arama = $("#arama");
const temizle = $("#temizle");

// Kaydedilen ilanları tarayıcıdan okur
function listeOku() {

    try {

        const kayit = localStorage.getItem(LISTE_ANAHTARI);

        if (kayit === null) {
            return [];
        }

        const liste = JSON.parse(kayit);

        if (Array.isArray(liste)) {

            return liste.filter(function (id, index) {

                return Number.isInteger(id) &&
                    liste.indexOf(id) === index;

            });

        }

        return [];

    } catch (hata) {

        $("#liste-uyari").textContent =
            "Kaydedilen ilan listesi okunamadı.";

        return [];

    }

}

// Sayfa açıldığında kayıtlı ilanları yükler
let basvuracaklarim = listeOku();

// İlan listesini tarayıcıya kaydeder
function listeKaydet() {

    try {

        localStorage.setItem(
            LISTE_ANAHTARI,
            JSON.stringify(basvuracaklarim)
        );

        $("#liste-uyari").textContent = "";

    } catch (hata) {

        $("#liste-uyari").textContent =
            "Liste kaydedilemedi. Sayfa yenilendiğinde seçimler kaybolabilir.";

    }

}

// Başvuracaklarım sayacını günceller
function sayaciGuncelle() {

    $("#liste-sayisi").textContent =
        `Başvuracaklarım: ${basvuracaklarim.length}`;

}

// Durum mesajlarını yönetir
function durum(tur, mesaj) {

    $("#durum").dataset.durum = tur;
    $("#durum").textContent = mesaj;

}

// İlanın kayıt durumuna göre düğmeyi günceller
function dugmeyiGuncelle(dugme, id) {

    const secili = basvuracaklarim.includes(id);

    dugme.textContent = secili
        ? "Listemden çıkar"
        : "Listeme ekle";

    dugme.classList.toggle("secili", secili);

    dugme.setAttribute("aria-pressed", secili);

}

// İlan kartlarını oluşturur
function kart(ilan) {

    const li = document.createElement("li");

    li.className = "kart";
    li.dataset.id = ilan.id;

    const baslik = document.createElement("h3");

    baslik.textContent = ilan.pozisyon;

    const firma = document.createElement("p");

    firma.textContent =
        `${ilan.firma} · ${ilan.sehir}`;

    const bilgi = document.createElement("p");

    bilgi.textContent =
        `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
        `${ilan.tur === "staj" ? "Staj" : "İş"} · ` +
        `Son başvuru: ${ilan.sonBasvuru}`;

    const aciklama = document.createElement("p");

    aciklama.textContent = ilan.aciklama;

    // Listeye ekleme ve çıkarma düğmesi
    const dugme = document.createElement("button");

    dugme.type = "button";
    dugme.className = "basvur";

    dugmeyiGuncelle(dugme, ilan.id);

    // Kaydedilen ilan kartının görünümünü değiştirir
    if (basvuracaklarim.includes(ilan.id)) {

        li.classList.add("kaydedildi");

    }

    li.append(
        baslik,
        firma,
        bilgi,
        aciklama,
        dugme
    );

    return li;

}

// İlanları ekrana yerleştirir
function ciz(liste) {

    $("#ilanlar").replaceChildren(...liste.map(kart));

    if (liste.length === 0) {

        durum("bos", "Gösterilecek ilan yok.");

    } else {

        durum("veri", `${liste.length} ilan`);

    }

}

// İlanları çalışma alanına ve arama metnine göre filtreler
function suzVeCiz() {

    const secilenAlan = alan.value;

    const arananMetin = arama.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const filtrelenmisIlanlar = ilanlar.filter(function (ilan) {

        const alanUyuyor =
            secilenAlan === "" ||
            ilan.alan === secilenAlan;

        const pozisyon = ilan.pozisyon
            .toLocaleLowerCase("tr-TR");

        const firma = ilan.firma
            .toLocaleLowerCase("tr-TR");

        const aramaUyuyor =
            pozisyon.includes(arananMetin) ||
            firma.includes(arananMetin);

        return alanUyuyor && aramaUyuyor;

    });

    ciz(filtrelenmisIlanlar);

}

// Event Delegation ile listeye ekleme ve çıkarma işlemleri
$("#ilanlar").addEventListener("click", function (olay) {

    const dugme = olay.target.closest(".basvur");

    if (!dugme) {
        return;
    }

    const ilanKarti = dugme.closest(".kart");

    // dataset üzerinden alınan metni sayıya dönüştürür
    const id = Number(ilanKarti.dataset.id);

    if (basvuracaklarim.includes(id)) {

        // İlanı listeden çıkarır
        basvuracaklarim = basvuracaklarim.filter(
            function (ilanId) {

                return ilanId !== id;

            }
        );

    } else {

        // İlanı listeye ekler
        basvuracaklarim.push(id);

    }

    // Listeyi kaydeder ve ekranı günceller
    listeKaydet();

    sayaciGuncelle();

    dugmeyiGuncelle(dugme, id);

    ilanKarti.classList.toggle(
        "kaydedildi",
        basvuracaklarim.includes(id)
    );

});

// Çalışma alanı değiştiğinde filtreleme yapar
alan.addEventListener("change", suzVeCiz);

// Arama kutusuna yazıldığında sonuçları günceller
arama.addEventListener("input", suzVeCiz);

// Filtreleri temizler
temizle.addEventListener("click", function () {

    alan.value = "";
    arama.value = "";

    suzVeCiz();

});

// Veri yüklenirken filtrelerin kullanılmasını engeller
function filtreleriAyarla(kapali) {

    alan.disabled = kapali;
    arama.disabled = kapali;
    temizle.disabled = kapali;

}

// JSON dosyasından ilanları getirir
async function baslat() {

    durum("yukleniyor", "İlanlar yükleniyor…");

    filtreleriAyarla(true);

    sayaciGuncelle();

    try {

        const yanit = await fetch(ADRES);

        if (!yanit.ok) {

            throw new Error("HTTP " + yanit.status);

        }

        ilanlar = await yanit.json();

        suzVeCiz();

        filtreleriAyarla(false);

    } catch (hata) {

        durum("hata", "İlanlar yüklenemedi: " + hata.message);

    }

}

baslat();