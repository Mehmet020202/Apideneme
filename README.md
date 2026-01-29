# Harem Altın API (Node.js)

Bu proje, [haremaltin.com](https://www.haremaltin.com) sitesinden canlı altın ve döviz fiyatlarını çeken bir Node.js API servisidir. Render.com üzerinde kolayca yayınlanabilir.

## Özellikler
- Canlı altın fiyatları (Gram, Çeyrek, Has vb.)
- Canlı döviz kurları (USD, EUR vb.)
- JSON formatında çıktı
- Render.com uyumlu yapılandırma

## Kurulum ve Yerel Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Uygulamayı başlatın:
   ```bash
   npm start
   ```

3. Tarayıcıdan erişin: `http://localhost:3000/api/prices`

## Render.com'a Yükleme

1. Bu dosyaları GitHub deponuza yükleyin.
2. Render.com'a giriş yapın ve **New > Web Service** seçeneğini seçin.
3. GitHub deponuzu bağlayın.
4. Ayarları şu şekilde yapın:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`

## Endpointler
- `GET /`: Servis bilgisi
- `GET /api/prices`: Tüm canlı fiyat verileri

## Not
Bu proje eğitim amaçlıdır. Verilerin doğruluğu ve kullanım hakları için Harem Altın'ın resmi politikalarını inceleyiniz.
