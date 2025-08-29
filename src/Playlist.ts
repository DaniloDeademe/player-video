// src/Playlist.ts

import { Video } from "./Video";

export class Playlist {
  private videos: Video[] = []; [cite: 25]
  private currentIndex: number = 0; [cite: 25]

  add(video: Video): void { [cite: 26]
    this.videos.push(video);
    console.log(`[${video.title}] adicionado à playlist.`);
  }

  remove(id: number): void { [cite: 26]
    this.videos = this.videos.filter(video => video.id !== id);
  }

  getCurrent(): Video | undefined { [cite: 26]
    return this.videos[this.currentIndex];
  }

  setCurrentIndex(index: number): void {
      if (index >= 0 && index < this.videos.length) {
          this.currentIndex = index;
      }
  }

  next(): void {
      this.currentIndex++;
  }

  previous(): void {
      this.currentIndex--;
  }

  getCurrentIndex(): number {
      return this.currentIndex;
  }

  getPlaylistLength(): number {
      return this.videos.length;
  }

  getVideoByIndex(index: number): Video | undefined {
    return this.videos[index];
  }

  hasNext(): boolean { [cite: 26]
    return this.currentIndex < this.videos.length - 1;
  }

  hasPrevious(): boolean { [cite: 26]
    return this.currentIndex > 0;
  }
}