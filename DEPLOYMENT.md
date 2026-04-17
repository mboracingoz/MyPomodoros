# Deploy Rehberi — DEPLOYMENT.md

## Seçenek 1: GitHub Pages (Önerilen)

### Adımlar

1. GitHub'da ücretsiz hesap aç → `github.com`

2. Yeni bir repo oluştur:
   - Repo adı: `pomodoro-timer` (ya da istediğin isim)
   - Görünürlük: **Public** (Pages için public olmalı)
   - README oluşturma: opsiyonel

3. Proje dosyalarını repo'ya yükle:
   ```
   git init
   git add .
   git commit -m "ilk yükleme"
   git remote add origin https://github.com/KULLANICIADI/pomodoro-timer.git
   git push -u origin main
   ```

4. GitHub Pages'i etkinleştir:
   - Repo → `Settings` → `Pages` (sol menü)
   - Source: `Deploy from a branch`
   - Branch: `main`, Klasör: `/ (root)`
   - `Save` butonuna bas

5. Birkaç dakika bekle, URL hazır:
   ```
   https://KULLANICIADI.github.io/pomodoro-timer
   ```

### YouTube API için Origin Ayarı

`js/music/youtube.js` içindeki `origin` parametresini güncelle:

```javascript
// Bunu GitHub Pages URL'in ile değiştir
const ORIGIN = 'https://KULLANICIADI.github.io';
```

---

## Seçenek 2: Netlify Drop (En Hızlı)

Hiç hesap açmadan 30 saniyede yayına al:

1. `app.netlify.com/drop` adresine git
2. Proje klasörünü sayfaya **sürükle-bırak**
3. Otomatik URL alırsın:
   ```
   https://rastgele-isim.netlify.app
   ```

Kalıcı URL için Netlify hesabı açıp projeyi bağlaman gerekir.  
Hesaplı versiyon da tamamen ücretsizdir (Starter plan).

### Netlify ile Custom Subdomain

Hesap açtıktan sonra:
- `Site settings → Domain management → Custom domains`
- `netlify.app` alt domain'i dilediğin gibi değiştir:
  ```
  benim-pomodoro.netlify.app
  ```

---

## Seçenek 3: Vercel

1. `vercel.com` → ücretsiz hesap
2. `vercel.com/new` → "Deploy without Git" → klasörü yükle
3. URL:
   ```
   https://pomodoro-timer-kullaniciadi.vercel.app
   ```

---

## HTTPS Notu

GitHub Pages, Netlify ve Vercel otomatik HTTPS sertifikası sağlar.  
Bu önemlidir çünkü:
- Web Audio API yalnızca HTTPS'te çalışır
- Service Worker yalnızca HTTPS'te kaydedilir
- Tarayıcı Notification API HTTPS gerektirir

---

## YouTube Embed İzinleri

`manifest.json` ve `youtube.js` içindeki `origin` değerini  
deploy edilen URL ile eşleştir.

Yanlış `origin` değeri → YouTube player yüklenmez → FMA fallback devreye girer.

---

## Güncelleme Nasıl Yapılır

### GitHub Pages
```
git add .
git commit -m "güncelleme açıklaması"
git push
```
GitHub otomatik olarak yeniden deploy eder (1-2 dakika).

### Netlify Drop
Güncellenmiş klasörü tekrar sürükle-bırak.

---

## Service Worker ve Cache

İlk deploy'dan sonra Service Worker devreye girer.  
Sonraki güncellemelerin kullanıcılara ulaşması için `sw.js` içindeki  
cache versiyonunu güncelle:

```javascript
// sw.js
const CACHE_NAME = 'pomodoro-v2'; // v1'den v2'ye çek
```

Bu sayede kullanıcılar bir sonraki ziyarette güncel versiyonu alır.

---

## Maliyet Özeti

| Servis | Plan | Aylık Ücret |
|---|---|---|
| GitHub Pages | Free | $0 |
| Netlify | Starter | $0 |
| Vercel | Hobby | $0 |
| YouTube IFrame API | Ücretsiz | $0 |
| Free Music Archive | Ücretsiz | $0 |
| Domain (.io, .com vb.) | Gerekmiyor | $0 |
| **Toplam** | | **$0** |
