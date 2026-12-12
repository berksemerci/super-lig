# Süper Lig 2026/27 Simülasyon Oyunu

[![GitHub commit etkinliği](https://img.shields.io/github/last-commit/berksemerci/super-lig?label=Son%20commit)](https://github.com/berksemerci/super-lig/commits/main/)
[![GitHub yıldızları](https://img.shields.io/github/stars/berksemerci/super-lig?style=flat&label=Y%C4%B1ld%C4%B1z)](https://github.com/berksemerci/super-lig/stargazers)
![Node.js 22.13+](https://img.shields.io/badge/Node.js-22.13%2B-339933?logo=nodedotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

Bir Süper Lig takımı seç, 34 haftalık fikstür için tahminlerini yap ve 2026/27 sezonunun sonunda takımının nerede bitireceğini gör. Seçtiğin takımın galibiyet, beraberlik ve mağlubiyetleri tahminlerine göre belirlenir. Maç skorları ve diğer karşılaşmalar simüle edilir.

## Ekran görüntüleri

### Takım seçimi

![Takım renklerini, kulüp tarihçesini, piyasa değerini ve kadro genişliğini gösteren takım seçim ekranı](docs/screenshots/takim-secimi.png)

### Fikstür tahmini

![İlk ve ikinci yarıya ayrılmış fikstürde renkli galibiyet, beraberlik ve mağlubiyet seçimleri](docs/screenshots/fikstur-tahmini.png)

### Lig tablosu

![Simülasyon sonunda puan durumu, Avrupa kupası sıraları ve küme düşme alanları](docs/screenshots/lig-tablosu.png)

## Nasıl oynanır?

1. 18 takım arasından bir kulüp seç.
2. Her maç için galibiyet (3 puan), beraberlik (1 puan) veya mağlubiyet (0 puan) seç. **Rastgele Tahmin** ile 34 haftayı otomatik doldurabilirsin.
3. Tüm tahminler tamamlanınca simülasyonu başlat. Yaklaşık 10 saniye süren animasyonda haftanın skorları görünür. Mor skorlar sürpriz sonuçları işaretler.
4. Final puan durumunu veya kendi tahmin fikstürünü incele. Açık olan görünümü PNG olarak indirebilir ya da WhatsApp paylaşımı için kullanabilirsin. Görseli doğrudan paylaşma desteği tarayıcıya ve cihaza bağlıdır.

## Teknolojiler

- **React ve TypeScript** ile oyun arayüzü ve simülasyon mantığı
- **Next.js ve Vinext** ile uygulama yapısı ve geliştirme ortamı
- **Vite** ile bağımsız statik üretim çıktısı
- **Tailwind CSS ve CSS** ile duyarlı düzen, aydınlık ve karanlık temalar
- **Lucide React** ile ikonlar, **Canvas API** ile PNG üretimi

## Yerel kurulum

Node.js 22.13 veya daha yeni bir sürüm ve npm gerekir.

```bash
git clone https://github.com/berksemerci/super-lig.git
cd super-lig
npm ci
npm run dev
```

Uygulamayı [localhost:3000](http://localhost:3000/) adresinde aç.

## Statik yayın

```bash
npm run build:static
```

Oluşan `dist-static/` klasörünün içeriğini hosting dizinine yükle. `index.html`, `assets/` ve `favicon.svg` aynı dizin düzeyinde olmalı. Çıktı göreli dosya yolları kullandığı için `/Project/super-lig/` gibi alt dizinlerde de çalışır. Alt dizini açarken URL’nin sonundaki `/` işaretini koru.

Vinext üretim çıktısını almak için `npm run build`, bu çıktıyı yerelde çalıştırmak için `npm start` kullanılır.

## Veri ve amaç

Oyun, TFF 2026/27 fikstürü ve kamuya açık kulüp bilgileri temel alınarak hazırlanmış kişisel bir tahmin simülasyonudur. Eğlence amaçlıdır ve simülasyon sonuçları resmî puan durumu olarak kullanılmaz.
