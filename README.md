# Staj ve İş İlanı Panosu

**Ad Soyad:** Halil Yılmaz

**Üniversite:** Sakarya Üniversitesi

**Bölüm:** Bilişim Sistemleri Mühendisliği

**Ders:** ISE-201 Web Teknolojileri

**Dönem:** 2026-2027 Güz Dönemi

## Proje Bağlantısı

[Staj ve İş İlanı Panosunu Görüntüle](https://khalilyilmaz.github.io/webtek-ilan-panosu/)

## Proje Hakkında

Bu projede öğrencilerin staj ve iş ilanlarını tek bir sayfada
inceleyebilecekleri bir web uygulaması geliştirdim.

Kullanıcılar ilanları çalışma alanlarına göre filtreleyebilir,
pozisyon veya firma adına göre arama yapabilir ve ilgilendikleri
ilanları kendi listelerine ekleyebilirler.

Uygulamada ayrıca kullanıcı bilgilerinin doğruluğunu kontrol
eden bir başvuru formu bulunmaktadır. Form eğitim amaçlıdır
ve gerçek bir başvuru iletimi gerçekleştirmemektedir.

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- JSON
- Fetch API
- LocalStorage
- ES Modules
- Git ve GitHub
- GitHub Pages

## Proje Geliştirme Adımları

### Adım 0 - Depo ve Yayın

GitHub üzerinde herkese açık bir depo oluşturdum ve bu depoyu
bilgisayarıma klonladım. İlk HTML dosyamı oluşturarak GitHub
Pages üzerinden yayımladım.

### Adım 1 - Anlamsal HTML İskeleti

Sayfanın temel yapısını header, nav, main, section ve footer
etiketlerini kullanarak oluşturdum. İlanlar ve başvuru bölümleri
arasında geçiş sağlayan menü bağlantılarını ekledim.

### Adım 2 - Başvuru Formu

Kullanıcıların bilgilerini girebilecekleri bir başvuru formu
oluşturdum. HTML5 doğrulama özelliklerini ve JavaScript kullanarak
hatalı girişlerin kontrol edilmesini ve formun sayfa yenilenmeden
çalışmasını sağladım.

### Adım 3 - Renk Teması

Öğrenci numaramdan elde ettiğim renk tonunu CSS değişkenleriyle
tanımladım. Başlıklar, bağlantılar ve düğmelerde bu renk
değişkenlerini kullanarak sayfanın tasarımını oluşturdum.

### Adım 4 - Duyarlı İlan Izgarası

CSS Grid ve media query kullanarak ilan kartlarının farklı ekran
genişliklerine uyum sağlamasını sağladım. Telefon, tablet ve
bilgisayar ekranları için farklı sütun düzenleri oluşturdum.

### Adım 5 - İlanların Veriden Üretilmesi

Başlangıç dosyasında verilen JavaScript kodundaki eksik bölümleri
tamamladım. Fetch API ile JSON dosyasındaki ilanları okuyarak
sayfada görüntüledim ve iki yeni hayalî ilan ekledim.

### Adım 6 - Filtreleme ve Arama

Kullanıcıların çalışma alanına göre ilanları filtreleyebileceği
ve firma veya pozisyon adına göre arama yapabileceği bir yapı
oluşturdum. Arama ve filtreleme işlemlerinin birlikte çalışmasını
sağladım.

### Adım 7 - Başvuracaklarım Listesi

Kullanıcıların ilgilendikleri ilanları listeye ekleyip
çıkarabilmelerini sağladım. Seçilen ilanların kimlik numaralarını
localStorage içerisinde saklayarak sayfa yenilendiğinde listenin
korunmasını sağladım.

### Adım 8 - JavaScript Modülleri

İlan verilerini getiren fonksiyonu veri.js dosyasına taşıdım.
Import ve export ifadelerini kullanarak veri getirme işlemlerini
arayüz işlemlerinden ayırdım.

## Proje Dosyaları

| Dosya | Açıklama |
|---|---|
| index.html | Web sayfasının temel yapısı |
| stil.css | Görsel tasarım ve duyarlı yerleşim |
| form.js | Başvuru formu işlemleri |
| app.js | İlanların görüntülenmesi, aranması ve listelenmesi |
| veri.js | JSON verilerinin getirilmesi |
| ilanlar.json | İş ve staj ilanlarının verileri |
| README.md | Proje açıklamaları |

## Yapay Zekâ Kullanımı

Projenin geliştirilmesi sürecinde ChatGPT'den destek aldım.
Ödev yönergesinin anlaşılması, HTML ve CSS yapılarının
oluşturulması, JavaScript fonksiyonlarının yazılması ve
açıklanması, hata mesajlarının yorumlanması, yeni ilan
örneklerinin hazırlanması ve README dosyasının taslağının
oluşturulması aşamalarında yapay zekâdan yararlandım.

Proje dosyalarını Visual Studio Code ortamında düzenledim ve
her geliştirme aşamasında Git kullanarak GitHub deposuna aktardım.