export class FmaAdapter {
  constructor(onStateChange) {
    this.audio = new Audio();
    this.onStateChangeCallback = onStateChange;
  }
  loadPlaylist(id) {
      console.warn("FMA Fallback devrede, şarkı yükleniyor mock...");
  }
  play() { this.audio.play(); }
  pause() { this.audio.pause(); }
  next() { }
  getTrackData() { return { title: 'FMA Radyo (B Planı)' }; }
}
