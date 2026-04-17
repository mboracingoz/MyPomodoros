# 🍅 Pomodoro & Odaklanma Sayacı

> Sıfır domain ücreti ile çalışan, tam istemci taraflı (client-side) odaklanma uygulaması.  
> Lofi müzik entegrasyonu, özelleştirilebilir sayaç ve yumuşak renk paleti.

---

## Proje Özeti

Bu uygulama tamamen tarayıcıda çalışır. Sunucu yoktur, veritabanı yoktur, ücretli API yoktur.  
Hosting için GitHub Pages veya Netlify drop (her ikisi de ücretsizdir) yeterlidir.

---

## Kullanılan Teknolojiler

| Katman | Teknoloji | Ücret |
|---|---|---|
| Frontend | Vanilla HTML + CSS + JS | Ücretsiz |
| Müzik | YouTube IFrame API | Ücretsiz |
| Fallback Müzik | Free Music Archive (FMA) JSON feed | Ücretsiz |
| Depolama | localStorage (tarayıcı) | Ücretsiz |
| Hosting | GitHub Pages / Netlify Drop | Ücretsiz |
| Domain | github.io alt domain | Ücretsiz |

---

## Renk Paleti

Tüm renkler CSS custom property olarak tanımlanmıştır.  
Ana tema: **Warm Sage & Cream** — göz yormayan, odaklanmayı destekleyen tonlar.

```css
/* Ana Renkler */
--color-bg:           #F5F2EC   /* Krem arka plan         */
--color-surface:      #EDE9E0   /* Kart / panel yüzeyi    */
--color-surface-2:    #E4DFD4   /* İç içe yüzeyler        */
--color-border:       #D4CEC3   /* Kenarlıklar             */

/* Timerlar için Durum Renkleri */
--color-focus:        #B5876A   /* Çalışma modu - toprak   */
--color-short-break:  #7A9E8E   /* Kısa mola - sage yeşil  */
--color-long-break:   #8B9EC5   /* Uzun mola - sis mavisi  */

/* Metin */
--color-text-primary:   #3D3830  /* Ana metin               */
--color-text-secondary: #7A7269  /* İkincil / yardımcı      */
--color-text-muted:     #ADA69C  /* Placeholder, etiket     */

/* Aksanlar */
--color-accent:       #C4956A   /* Buton, seçili öğe        */
--color-accent-hover: #B5845A   /* Hover durumu             */
--color-success:      #7A9E8E   /* Tamamlanan oturum        */
--color-ring-track:   #DDD8CF   /* Sayaç halkası zemin      */
```

---

## Klasör Yapısı

```
pomodoro-focus-timer/
│
├── index.html                  # Uygulama giriş noktası
├── manifest.json               # PWA manifest (ikon, isim, renk)
├── sw.js                       # Service Worker (offline destek)
│
├── assets/
│   ├── icons/
│   │   ├── icon-192.png        # PWA ikonu (küçük)
│   │   ├── icon-512.png        # PWA ikonu (büyük)
│   │   └── favicon.ico         # Sekme ikonu
│   │
│   └── sounds/
│       ├── bell-start.mp3      # Oturum başladı sesi
│       ├── bell-end.mp3        # Oturum bitti sesi
│       └── tick.mp3            # Opsiyonel tik sesi (1 sn)
│
├── css/
│   ├── variables.css           # Tüm CSS custom property'leri
│   ├── reset.css               # Normalize / reset
│   ├── layout.css              # Sayfa düzeni, grid, flex
│   ├── timer.css               # SVG halka animasyonu, sayaç stili
│   ├── controls.css            # Butonlar, modlar
│   ├── music.css               # Müzik paneli stilleri
│   ├── stats.css               # İstatistik kartları
│   ├── settings.css            # Ayar modal stilleri
│   └── animations.css          # Geçişler, mikro etkileşimler
│
├── js/
│   ├── app.js                  # Uygulama bootstrap, init
│   ├── timer.js                # Sayaç mantığı (start, pause, reset)
│   ├── modes.js                # Çalışma / kısa mola / uzun mola geçişleri
│   ├── sessions.js             # Oturum sayacı, döngü mantığı
│   ├── storage.js              # localStorage okuma / yazma
│   ├── settings.js             # Ayar modal kontrolü
│   ├── notifications.js        # Tarayıcı bildirimleri
│   ├── sound.js                # Web Audio API, ses kontrolü
│   └── music/
│       ├── music.js            # Müzik modülü ana dosyası
│       ├── youtube.js          # YouTube IFrame API entegrasyonu
│       ├── fma.js              # Free Music Archive fallback
│       └── playlists.js        # Hazır playlist ID listesi
│
├── data/
│   └── playlists.json          # YouTube playlist ID'leri ve metadata
│
└── docs/
    ├── README.md               # Bu dosya
    ├── ARCHITECTURE.md         # Teknik mimari notları
    ├── MUSIC_API.md            # Müzik entegrasyonu detayları
    └── DEPLOYMENT.md           # GitHub Pages deploy adımları
```

---

## Özellik Listesi

### Sayaç

- Çalışma süresi: varsayılan 25 dk (1–90 dk arası ayarlanabilir)
- Kısa mola: varsayılan 5 dk
- Uzun mola: varsayılan 15 dk
- Kaç oturumdan sonra uzun mola: varsayılan 4
- SVG dairesel halka animasyonu — CSS `stroke-dashoffset` ile
- Büyük dijital rakam gösterimi
- Sayfa başlığında geri sayım (`document.title`)
- Otomatik geçiş (ayardan açılıp kapanabilir)

### Oturum Yönetimi

- Tamamlanan Pomodoro sayısı ekranda gösterilir
- Günlük ve haftalık toplam odaklanma süresi (localStorage)
- Oturum tamamlandığında basit başarı animasyonu

### Bildirimler ve Sesler

- Tarayıcı Notification API — izin istenir, reddedilirse sessizce devam eder
- Oturum başı ve sonu için kısa ses (`AudioContext` ile, ses dosyası yok — osilatör ile üretilir)
- Tık sesi opsiyonel, ayardan kapatılabilir
- Tüm sesler ayardan tamamen kapatılabilir

### Lofi Müzik Paneli

- YouTube IFrame API ile playlist oynatma (internet gerekir)
- Playlist seçimi: Lofi Hip-Hop, Ambient, Jazz, Nature Sounds
- Ses seviyesi kaydırıcısı
- Şarkı adı gösterimi (YouTube API'den çekilir)
- YouTube engelliyse FMA (Free Music Archive) JSON stream fallback
- Panel gizlenebilir / açılabilir (ayar panelinden)

### Ayarlar

- Tüm süre değerleri özelleştirilebilir
- Otomatik başlatma açık/kapalı
- Ses açık/kapalı
- Bildirim açık/kapalı
- Tik sesi açık/kapalı
- Müzik paneli göster/gizle
- Tüm veriler sıfırlama butonu
- Ayarlar localStorage'a kaydedilir

### Responsive & PWA

- Mobil öncelikli tasarım
- `manifest.json` ile "Ana ekrana ekle" desteği
- Service Worker ile temel offline çalışma (müzik hariç)

---

## Sayfalar / Görünümler

Uygulama tek sayfadır (`index.html`). JavaScript ile görünümler CSS class toggle ile değiştirilir.

```
Ana Ekran
├── Mod Seçici (Çalışma | Kısa Mola | Uzun Mola)
├── SVG Halka Sayacı
│   └── Merkez: MM:SS gösterimi
├── Kontrol Butonları (Başlat / Duraklat / Sıfırla)
├── Oturum Göstergesi (● ● ● ○)
├── Müzik Paneli (gizlenebilir)
│   ├── Playlist Seçici
│   ├── Oynat / Duraklat / Sonraki
│   ├── Ses kaydırıcısı
│   └── Şarkı adı
└── Altbilgi (İstatistikler | Ayarlar bağlantısı)

Ayarlar Modal
├── Süre ayarları
├── Davranış ayarları
├── Ses ayarları
└── Veri sıfırlama
```

---

## Müzik Entegrasyonu Detayı

### YouTube IFrame API (Birincil)

YouTube, domain kısıtlaması olmayan `youtube-nocookie.com` embed'i destekler.  
API key gerekmez; sadece playlist ID yeterlidir.

Kullanılacak playlist ID örnekleri (`data/playlists.json` içinde):

```json
[
  {
    "id": "lofi-hiphop",
    "label": "Lofi Hip-Hop",
    "playlist_id": "PLQkQfzsIUwRYJLDSUMKqRMnhvdoiVY1JV",
    "source": "youtube"
  },
  {
    "id": "ambient",
    "label": "Ambient Focus",
    "playlist_id": "PLbpi6ZahtOH6Ar_3GPy3workid5TkrvZT",
    "source": "youtube"
  },
  {
    "id": "nature",
    "label": "Doğa Sesleri",
    "playlist_id": "PLNrJ1pLNkGJzGpEKjxiLfJVHvTPq7a6MZ",
    "source": "youtube"
  }
]
```

### FMA Fallback (İkincil)

Free Music Archive, CORS destekli JSON endpoint sunar.  
YouTube yüklenemezse otomatik devreye girer.

```
https://freemusicarchive.org/api/get/tracks.json
  ?genre_id=113        (ambient genre)
  &limit=20
  &api_key=           (ücretsiz, signup gerekli değil bazı endpoint'lerde)
```

---

## Hosting (Sıfır Ücret)

### GitHub Pages

1. Repo oluştur (public)
2. `Settings → Pages → Branch: main / root`
3. URL: `https://kullaniciadi.github.io/repo-adi`

### Netlify Drop

1. `netlify.com/drop` adresine git
2. Proje klasörünü sürükle-bırak
3. URL: `https://rastgele-isim.netlify.app`

Her iki seçenek de HTTPS sertifikasını otomatik sağlar.

---

## Tarayıcı Desteği

Hedef: Son 2 major versiyon

- Chrome / Edge — tam destek
- Firefox — tam destek
- Safari — tam destek (iOS dahil)
- IE — desteklenmez

---

## Lisans

MIT — Özgürce kullanın, değiştirin, dağıtın.
