export class YoutubeAdapter {
  constructor(containerId, onStateChange, onReady) {
    this.player = null;
    this.isReady = false;
    this.videoIds = [];
    this.currentIndex = 0;
    this.onStateChangeCallback = onStateChange;
    this.init(containerId, onReady);
  }

  init(containerId, onReady) {
    if (!window.YT) return;

    this.player = new window.YT.Player(containerId, {
      height: '1',
      width: '1',
      playerVars: {
        autoplay: 0,
        controls: 0,
        origin: window.location.origin,
        enablejsapi: 1,
      },
      events: {
        onReady: () => {
          this.isReady = true;
          if (onReady) onReady();
        },
        onStateChange: (e) => {
          this.onStateChangeCallback(e.data);
          // Şarkı bitince sıradakine geç
          if (e.data === window.YT.PlayerState.ENDED) {
            this.next();
          }
        },
        onError: (e) => {
          console.warn('YouTube oynatma hatası, sonraki şarkıya geçiliyor:', e.data);
          // Hatalı videoda sıradakine geç
          this.next();
        }
      }
    });
  }

  loadVideos(videoIds) {
    this.videoIds = videoIds || [];
    this.currentIndex = 0;
  }

  _playCurrentVideo() {
    if (!this.isReady || this.videoIds.length === 0) return;
    const videoId = this.videoIds[this.currentIndex];
    this.player.loadVideoById(videoId);
  }

  play() {
    if (!this.isReady) return;
    // Eğer henüz video yüklenmemişse ilk videoyu başlat
    const state = this.player.getPlayerState();
    if (state === -1 || state === undefined) {
      this._playCurrentVideo();
    } else {
      this.player.playVideo();
    }
  }

  pause() {
    if (this.isReady) this.player.pauseVideo();
  }

  next() {
    if (!this.isReady || this.videoIds.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.videoIds.length;
    this._playCurrentVideo();
  }

  setVolume(value) {
    // value: 0-100
    if (this.isReady) this.player.setVolume(value);
  }

  getTrackData() {
    if (this.isReady && this.player.getVideoData) {
      return this.player.getVideoData();
    }
    return null;
  }
}
