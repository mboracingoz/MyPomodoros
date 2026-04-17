# 🍅 Pomodoro & Odaklanma Sayacı - Geliştirme Yol Haritası (React & Responsive Odaklı)

Bu yol haritası, uygulamanın **React** mimarisiyle, **SOLID** prensiplerine ve **sürekli performansa (optimizasyon)** odaklanarak adım adım nasıl inşa edileceğini detaylandırır. Proje; modüler, test edilebilir, PWA destekli ve **mobil/tablet öncelikli (Mobile-First Responsive)** olarak planlanmıştır.

---

## Faz 1: Vite + React Kurulumu ve Klasör Mimarisi
**Odak:** Modern, hızlı bir geliştirme ortamı kurmak ve proje temellerini atmak.
1. `Vite` ile React projesinin başlatılması (Hızlı HMR ve optimize edilmiş build süreci).
2. Gerekli klasör hiyerarşisinin ( `src/components`, `src/hooks`, `src/services`, `src/context`, `src/assets`, `src/styles` ) oluşturulması.
3. `manifest.json`, ikon dosyaları ve Service Worker (PWA) altyapısının `public` dizinine temellendirilmesi.
4. *Optimizasyon:* Vite'ın gereksiz bundle şişmesini önleyen yapısıyla, bağımlılıkları minimumda tutarak saf React yeteneklerine odaklanılması.

## Faz 2: Mobile-First Responsive Tasarım ve Arayüz
**Odak:** Uygulamanın tüm ekran boyutlarında (Mobil cihazlar, Tabletler ve Masaüstü) mükemmel görünmesini sağlamak.
1. `styles/variables.css` ile "Warm Sage & Cream" tema renklerini projeye entegre etmek. 
2. Arayüzün önce en küçük ekranlar (Mobile-First) düşünülerek tasarlanması.
3. `@media` sorguları ile yatay/dikey Tablet görünümlerine (ör. `>= 768px`) ve Masaüstü görünümlerine (ör. `>= 1024px`) uydurulması.
4. Çekirdek Component Layoutlarının (örneğin `<Header />`, `<TimerDisplay />`, `<Controls />`, `<MusicPanel />`) sadece UI/CSS olarak hazırlanması.
5. *Optimizasyon:* Mobil sürümden tablete geçerken reflow işlemlerini minimize etmek adına CSS Grid/Flex esnek kullanımları.

## Faz 3: SOLID Odaklı Custom Hook'lar ve Servisler (SRP)
**Odak:** Yalnızca UI çizmeyle yükümlü modüllerle (Component), iş mantığını barındıran modülleri birbirinden keskin şekilde koparmak (Kapsülleme ve Yalnızca Bir Sorumluluk).
1. `src/services/storageService.js`: Sadece veri kalıcılığı (localStorage) sorumluluğunu taşıyan ve hata yönetimlerini barındıran salt class/fonksiyonlar.
2. `src/hooks/useStorage.js`: Ekrandaki State güncellenirken aynı zamanda senkron olarak storage servisini de çağıran izole React Custom Hook'u.
3. `src/services/notificationService.js`: Tarayıcıya native bildirim gönderme izole servisi.
4. `src/services/soundService.js`: Sesi (Web Audio API - Osilatör tabanlı sinüs dalgaları yaratarak) üreten servis.

## Faz 4: Domain Mantığı ve State Yönetimi (Pomodoro)
**Odak:** Props-drilling engellemesi ve zamanlayıcının tam doğrulukla çalışması.
1. Uygulama durumlarını, seansları (Çalışma -> Kısa Mola -> Uzun Mola) ve tetikleyicileri kontrol edecek merkezi state sistematiği kuruluşu (İhtiyaca göre `React Context API` ya da çok hafif olan `Zustand` kullanımı).
2. `src/hooks/useTimer.js`: Sayaç mantığının (*setInterval zorlukları yerine Timestamp Date.now() farkları kullanılarak*) oluşturulması. Böylece tarayıcı arkada uykuya geçse bile, dönüldüğünde sayaç hatasız süreden devam edecektir.
3. Ayar güncellemelerinin sayaca eşzamanlı aktarımı.

## Faz 5: Görsel Component Entegrasyonları ve Performans Optimizasyonları
**Odak:** Re-render işlemlerini en alt seviyede tutarak donanım yormayan arayüz çalıştırmak.
1. Sayaç ekranındaki SVG dairesel animasyonun state'e bağlanması.
2. *Optimizasyon:* Timer geriye doğru akarken saniye başına tüm uygulamanın değil, **sadece** `<TimerDisplay />` gibi ilgili bileşenlerin güncellenmesi.
3. Gerekli görülen statik ve yoğun UI geçişlerinde `React.memo`, `useMemo` ve `useCallback` ile render önlemlerinin gerçekleştirilmesi.
4. CSS tarafındaki SVG animasyonlarının GPU hızlandırması alabilmesi için `transform`, `stroke-dashoffset` kullanım pratikleri.

## Faz 6: Müzik Modülü - Liskov & DIP Prensibi Uygulaması
**Odak:** Müzik kaynaklarının sıkıntısız entegrasyonu ve kolay değiştirilebilirlik.
1. **Soyutlama (Abstraction):** Component'ler arka planda YouTube mu yoksa FMA mı çaldığını bilmez. Sadece aracı bir Müzik Servisi'ndeki `play()`, `setVolume()` yönergelerini tetikler.
2. `YoutubeAdapter.js`: YouTube IFrame API desteklendiğinde devreye giren entegratör birim.
3. `FmaAdapter.js`: Network/Youtube erişimi engeline takılındığında devreye otomatik girecek Fallback müzik yapısı. Bu yapı kendi `<audio>` elementini kontrol eder.

## Faz 7: Verifikasyon, Responsive Check ve Deployment
**Odak:** Teminat ve kullanıma sunum (CI/CD temelli).
1. Telefondan (iPhone 12/14/15, Samsung Galaxy) Tablet (iPad Pro, Surface) genişliklerine geçiş testleri. Esnek alan kırılmalarının son rötuşları.
2. PWA skorlarının Lighthouse aracı kullanılarak üst düzeye getirilmesi ve offline kapasite testleri.
3. React Production build alınarak (Javascript / CSS minification), projenin ücretsiz Github Pages üzerine PWA olarak canlıya (deploy) alınması.
