// src/Playlist.ts

import { Video } from "./Video";

export class Playlist {
  private videos: Video[] = []; 
  private currentIndex: number = 0; 

  add(video: Video): void { 
    this.videos.push(video);
    console.log(`[${video.title}] adicionado à playlist.`);
  }

  remove(id: number): void { 
    this.videos = this.videos.filter(video => video.id !== id);
  }

  getCurrent(): Video | undefined { 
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

  hasNext(): boolean { 
    return this.currentIndex < this.videos.length - 1;
  }

  hasPrevious(): boolean { 
    return this.currentIndex > 0;
  }
}