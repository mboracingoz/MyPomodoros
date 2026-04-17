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
      // Eğer Youtube kütüphanesi saniyeler içinde önceden yüklendiyse
      if (window.YT && window.YT.Player) {
        this._setupYTAdapter(containerId, resolve);
        return;
      }
      
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        this._setupYTAdapter(containerId, resolve);
      };

      // Ağ veya Güvenlik bloklaması ihtimaline karşın 4 saniyelik zaman aşımı (Fallback)
      setTimeout(() => {
        if (!this.adapter) {
          console.warn("YouTube API bağlanamadı, FMA fallback'a geçiyoruz.");
          this.adapter = new FmaAdapter(this.onStateChange);
          resolve(); 
        }
      }, 4000);
    });
  }

  _setupYTAdapter(containerId, resolve) {
    this.adapter = new YoutubeAdapter(containerId, this.onStateChange, () => {
      resolve();
    });
  }

  loadPlaylistData(playlistObj) {
    if (this.adapter && typeof this.adapter.loadPlaylist === 'function') {
        this.adapter.loadPlaylist(playlistObj.playlist_id);
    }
  }

  play() { if (this.adapter) this.adapter.play(); }
  pause() { if (this.adapter) this.adapter.pause(); }
  next() { if (this.adapter) this.adapter.next(); }

  getTrackName() {
    if (this.adapter && typeof this.adapter.getTrackData === 'function') {
      const data = this.adapter.getTrackData();
      return data?.title || 'Bilinmeyen Şarkı';
    }
    return 'Müzik çalar...';
  }
  
  getPlaylists() {
      return playlists;
  }
}

export const musicPlayer = new MusicPlayerService();
