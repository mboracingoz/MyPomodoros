class SoundService {
  constructor() {
    this.audioCtx = null;
    this.unlocked = false;
    this.enabled = true; // Ayarlar üzerinden global kapatma bayrağı
  }

  init() {
    if (this.audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return; // Desteklemeyen eski tarayıcı toleransı
    this.audioCtx = new AudioContext();
  }

  // Tarayıcı güvenlik mekanizmasını (Suspend modunu) ilk kullanıcı adımında kırmak için:
  unlock() {
    if (this.unlocked) return;
    this.init();
    
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().then(() => {
        this.unlocked = true;
      });
    } else {
      this.unlocked = true;
    }
  }

  #playTone(frequency, type, duration, volumeDecay) {
    if (!this.enabled || !this.audioCtx || !this.unlocked) return;
    
    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, this.audioCtx.currentTime);

    gainNode.gain.setValueAtTime(volumeDecay.start, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  // Pomodoro ve molalardaki Bitiş (Ding) zili 
  playDing() {
    // 800hz ince sine dalgası, 2 saniyelik sönümleme
    this.#playTone(800, 'sine', 2.0, { start: 0.8 });
  }

  // Opsiyonel zamanlayıcı tıklama sesi (Tiktak)
  playTick() {
    // 400hz kısa, derinden gelen üçgen dalgası
    this.#playTone(400, 'triangle', 0.1, { start: 0.15 });
  }
}

// Singleton model. Tüm proje ayni instance'ı kullanır
export const soundService = new SoundService();
