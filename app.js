// İlan verilerinin bulunduğu dosya
const ADRES = "ilanlar.json";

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

// Durum mesajlarını yönetir
function durum(tur, mesaj) {

    $("#durum").dataset.durum = tur;
    $("#durum").textContent = mesaj;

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

    li.append(baslik, firma, bilgi, aciklama);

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