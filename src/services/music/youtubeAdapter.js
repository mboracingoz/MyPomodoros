export class YoutubeAdapter {
  constructor(containerId, onStateChange, onReady) {
    this.player = null;
    this.isReady = false;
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
      },
      events: {
        onReady: () => {
          this.isReady = true;
          if (onReady) onReady();
        },
        onStateChange: (e) => {
          // YT.PlayerState.PLAYING === 1, PAUSED === 2
          this.onStateChangeCallback(e.data);
        },
        onError: (e) => {
          console.error("Youtube API Oynatma Hatası:", e);
        }
      }
    });
  }

  loadPlaylist(playlistId) {
    if (this.isReady) {
      this.player.loadPlaylist({
        list: playlistId,
        listType: 'playlist',
        index: 0
      });
    }
  }

  play() { if (this.isReady) this.player.playVideo(); }
  pause() { if (this.isReady) this.player.pauseVideo(); }
  next() { if (this.isReady) this.player.nextVideo(); }
  
  getTrackData() {
    if (this.isReady && this.player.getVideoData) {
      return this.player.getVideoData(); // {title, video_id}
    }
    return null;
  }
}
