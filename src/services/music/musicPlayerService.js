import { YoutubeAdapter } from './youtubeAdapter';
import { FmaAdapter } from './fmaAdapter';
import playlists from '../../assets/playlists.json';

class MusicPlayerService {
  constructor() {
    this.adapter = null;
    this.onStateChange = null;
  }

  async init(containerId, onStateChange) {
    this.onStateChange = onStateChange;

    return new Promise((resolve) => {
      if (window.YT && window.YT.Player) {
        this._setupYTAdapter(containerId, resolve);
        return;
      }

      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        this._setupYTAdapter(containerId, resolve);
      };

      // 5 saniyelik fallback
      setTimeout(() => {
        if (!this.adapter) {
          console.warn("YouTube API bağlanamadı, FMA fallback devreye giriyor.");
          this.adapter = new FmaAdapter(this.onStateChange);
          resolve();
        }
      }, 5000);
    });
  }

  _setupYTAdapter(containerId, resolve) {
    this.adapter = new YoutubeAdapter(containerId, this.onStateChange, () => {
      resolve();
    });
  }

  loadPlaylistData(playlistObj) {
    if (this.adapter && typeof this.adapter.loadVideos === 'function') {
      this.adapter.loadVideos(playlistObj.videoIds);
    }
  }

  play() { if (this.adapter) this.adapter.play(); }
  pause() { if (this.adapter) this.adapter.pause(); }
  next() { if (this.adapter) this.adapter.next(); }
  setVolume(v) { if (this.adapter && this.adapter.setVolume) this.adapter.setVolume(v); }

  getTrackName() {
    if (this.adapter && typeof this.adapter.getTrackData === 'function') {
      const data = this.adapter.getTrackData();
      return data?.title || '';
    }
    return '';
  }

  getPlaylists() {
    return playlists;
  }
}

export const musicPlayer = new MusicPlayerService();
