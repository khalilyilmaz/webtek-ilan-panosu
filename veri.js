// veri.js
// JSON dosyasından ilanları getiren modül.

export async function ilanlariGetir(adres) {

    const yanit = await fetch(adres);

    // HTTP yanıtının başarılı olup olmadığını kontrol eder.
    if (!yanit.ok) {

        throw new Error("HTTP " + yanit.status);

    }

    // JSON verisini okuyarak geri döndürür.
    return await yanit.json();

}