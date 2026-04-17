# Müzik Entegrasyonu — MUSIC_API.md

## Genel Strateji

İki katmanlı sistem:

1. **YouTube IFrame API** — birincil kaynak, geniş içerik, arama imkânı
2. **Free Music Archive (FMA)** — fallback, internet bağlantısı daha iyi çalışır, lisanslı Creative Commons içerik

Kullanıcı her zaman müziği kapatabilir veya paneli gizleyebilir.

---

## YouTube IFrame API

### Nasıl Çalışır

YouTube, `www.youtube.com/iframe_api` adresinden ücretsiz bir JavaScript API sunar.  
Bu API ile bir `<iframe>` gömülü player oluşturulur ve programatik olarak kontrol edilir.

**API key gerekmez.** Playlist ID yeterlidir.

### Gömme URL'i

```
https://www.youtube-nocookie.com/embed/videoid
  ?enablejsapi=1
  &origin=https://kullaniciadi.github.io
  &list=PLAYLIST_ID
  &listType=playlist
  &autoplay=0
  &controls=0
```

`youtube-nocookie.com` — Google'ın gizlilik odaklı embed domain'i.  
Çerez takibi yapmaz, CORS sorunlarını azaltır.

### Player Durumları

YouTube API şu event'leri tetikler:

```
YT.PlayerState.UNSTARTED   = -1
YT.PlayerState.ENDED       =  0
YT.PlayerState.PLAYING     =  1
YT.PlayerState.PAUSED      =  2
YT.PlayerState.BUFFERING   =  3
YT.PlayerState.CUED        =  5
```

`onStateChange` callback'i ile bu durumlar izlenir.  
`ENDED` geldiğinde `player.nextVideo()` çağrılır (otomatik devam).

### Kullanılacak Playlist ID'leri

Aşağıdakiler erişilebilir durumda olan, uzun süreli playlist'lerdir.  
(`data/playlists.json` dosyasına eklenecek)

| Kategori | Playlist Adı | ID |
|---|---|---|
| Lofi Hip-Hop | Lofi Girl — beats to relax/study to | PLQkQfzsIUwRYJLDSUMKqRMnhvdoiVY1JV |
| Ambient | Ambient Worlds | PLbpi6ZahtOH6Ar_3GPy3workid5TkrvZT |
| Jazz | Jazz Vibes | PLNrJ1pLNkGJzGpEKjxiLfJVHvTPq7a6MZ |
| Klasik | Classical Focus | PL4fGSI1pDJn5kI81J1fwiWT5826LhT2tA |
| Doğa | Nature Sounds | PL3JqL8nBFvT5Q9Mw8NKhqBBvMYIeD6G9c |

> **Not:** YouTube playlist'leri zaman zaman kaldırılabilir.  
> Canlıya alırken ID'leri test et. `playlists.json` dosyasını kolayca güncelleyebilirsin.

### Şarkı Adı Çekme

```
player.getVideoData()
  → { title: "Şarkı Adı - Sanatçı", video_id: "..." }
```

`onStateChange → PLAYING` event'inde çağrılır, UI'da gösterilir.

### Görsel Gizleme

Player iframe boyutu `1x1px` yapılır ve `visibility: hidden`.  
Ses çalar, video görünmez. Kullanıcıya sadece kontroller ve şarkı adı gösterilir.

---

## Free Music Archive (FMA) — Fallback

### API Hakkında

FMA, Creative Commons lisanslı müziklerin arşividir.  
JSON API ücretsizdir; bazı endpoint'ler API key gerektirmez.

### Endpoint

```
GET https://freemusicarchive.org/api/get/tracks.json
  ?genre_id=<ID>
  &limit=20
  &page=1
```

Önerilen genre ID'leri:

| Kategori | Genre ID |
|---|---|
| Ambient | 113 |
| Instrumental | 21 |
| Electronic | 7 |
| Jazz | 17 |
| Classical | 5 |

### Yanıt Yapısı (Özet)

```json
{
  "dataset": [
    {
      "track_id": "12345",
      "track_title": "Morning Mist",
      "artist_name": "Blue Dot Sessions",
      "track_url": "https://files.freemusicarchive.org/.../track.mp3",
      "track_duration": "3:24",
      "license_title": "Attribution-NonCommercial"
    }
  ]
}
```

`track_url` doğrudan oynatılabilir bir MP3 linki değildir.  
Oynatma için `<audio>` elementi ve ayrıca tespit edilen stream URL'i kullanılır.

### HTML Audio ile Oynatma

FMA fallback aktifken:

```html
<audio id="fma-player" crossorigin="anonymous"></audio>
```

JavaScript:

```
audioEl.src = track.track_url (ya da tespit edilen stream)
audioEl.play()
audioEl.addEventListener('ended', → nextTrack())
```

---

## Geçiş Mantığı (YouTube → FMA)

```
Sayfa yüklendiğinde:
  1. YouTube IFrame API script'i yüklemeyi dene (3 saniye timeout)
  2. Yüklendiyse → YouTubeAdapter kullan
  3. Yüklenmediyse veya player oluşturulamadıysa → FMAAdapter kullan

Oynatma sırasında:
  YouTube API hatası (5, 100, 101, 150) gelirse → FMAAdapter'a geç
```

---

## Ses Seviyesi Kontrolü

### YouTube

```
player.setVolume(0-100)
```

### FMA (HTML Audio)

```
audioEl.volume = 0-1
```

`music.js` ortak arayüzü `setVolume(0-1)` kabul eder,  
adaptöre göre dönüştürür (YouTube: `× 100`).

---

## Kullanıcı Akışı

```
Müzik Paneli Açık
  │
  ├── Playlist Seçici (dropdown)
  │     Lofi Hip-Hop / Ambient / Jazz / Doğa Sesleri / Klasik
  │
  ├── Kontroller
  │     [◀◀ Önceki]  [▶ Oynat / ⏸ Duraklat]  [▶▶ Sonraki]
  │
  ├── Ses Kaydırıcısı  ─────●────  🔊
  │
  └── Şarkı Adı
        "Morning Coffee · Blue Dot Sessions"
```

Müzik otomatik başlamaz.  
Kullanıcı Oynat butonuna bastığında başlar.  
Sayaç modları müziği etkilemez (kullanıcı kontrolündedir).

---

## Gizlilik Notu

YouTube embed'i kullanıldığında:
- `youtube-nocookie.com` kullanılır (takip çerezi azaltılmış)
- Kullanıcı bilgisi Google'a gönderilmez (henüz)
- Playlist/video izleme verisi YouTube sunucularına ulaşır

FMA kullanıldığında:
- Sadece FMA sunucusundan MP3 yüklenir
- Üçüncü taraf tracker yoktur

Gizlilik tercih edenlere FMA daha uygundur.
