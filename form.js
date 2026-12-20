// Başvuru formunu seçiyoruz.
const form = document.querySelector("#basvuru");

// Başvuru sonucunun gösterileceği alanı seçiyoruz.
const ileti = document.querySelector("#basvuru-ileti");

// Telefon alanını seçiyoruz.
const telefon = document.querySelector("#telefon");

// Telefon numarası formata uygun değilse uyarı gösteriyoruz.
telefon.addEventListener("invalid", function () {

    if (telefon.validity.patternMismatch) {
        telefon.setCustomValidity(
            "Telefon numaranız 05 ile başlamalı ve 11 rakamdan oluşmalıdır."
        );
    }

});

// Kullanıcı telefon numarasını değiştirdiğinde eski uyarıyı temizliyoruz.
telefon.addEventListener("input", function () {

    telefon.setCustomValidity("");

});

// Kullanıcı yeni bilgi girince önceki başarı mesajını temizliyoruz.
form.addEventListener("input", function () {

    ileti.textContent = "";

});

// Form gönderildiğinde çalışacak işlemler.
form.addEventListener("submit", function (olay) {

    // Sayfanın yenilenmesini engelliyoruz.
    olay.preventDefault();

    // Başarılı başvuru mesajını gösteriyoruz.
    ileti.textContent = "Başvurunuz alındı.";

    // Form alanlarını temizliyoruz.
    form.reset();

});