// src/Player.ts (versão final)
import { Playlist } from "./Playlist";
import { Video } from "./Video";

type PlayerState = 'stopped' | 'playing' | 'paused';

export class Player {
  private playlist: Playlist;
  private state: PlayerState = 'stopped';
  private history: string[] = []; [cite: 44]
  private loop: boolean = false; [cite: 12]
  private shuffle: boolean = false; [cite: 12]
  private shuffleOrder: number[] = []; [cite: 29]

  constructor(playlist: Playlist) {
    this.playlist = playlist;
  }

  play(index?: number): void {
    if (index !== undefined) {
      if (this.shuffle) {
         const shuffleIndex = this.shuffleOrder.indexOf(index);
         this.playlist.setCurrentIndex(shuffleIndex);
      } else {
        this.playlist.setCurrentIndex(index);
      }
    }

    const currentVideo = this.getCurrentVideo();
    if (currentVideo) {
      this.state = 'playing';
      currentVideo.play();
      this.history.push(currentVideo.title); // Adiciona ao histórico [cite: 48]
    } else {
      console.log("Playlist vazia ou finalizada.");
      this.state = 'stopped';
    }
  }

  pause() { /* ... (sem alterações) ... */ }
  stop() { /* ... (sem alterações) ... */ }

  next(): void {
    const playlistLength = this.playlist.getPlaylistLength();
    if (playlistLength === 0) return;

    let currentIndex = this.playlist.getCurrentIndex();
    let nextIndex = currentIndex + 1;

    if (this.shuffle) {
       if (nextIndex < playlistLength) {
         this.play(this.shuffleOrder[nextIndex]);
       } else {
         if (this.loop) { // Shuffle + Loop [cite: 41]
           console.log("Fim da ordem aleatória. Recomeçando...");
           this.generateShuffleOrder();
           this.play(this.shuffleOrder[0]);
         } else {
            console.log("Fim da playlist (shuffle).");
            this.state = 'stopped';
         }
       }
       return;
    }

    if (this.playlist.hasNext()) {
      this.playlist.next();
      console.log("Avançando para o próximo vídeo...");
      this.play();
    } else if (this.loop) { [cite: 39]
      console.log("Fim da playlist. Reiniciando em modo loop...");
      this.playlist.setCurrentIndex(0);
      this.play();
    } else {
      console.log("Fim da playlist.");
      this.state = 'stopped';
    }
  }

  previous(): void {
     // A implementação do previous em modo shuffle pode variar.
     // Para simplificar, vamos fazer o previous seguir a ordem normal.
     if (this.playlist.hasPrevious()) {
       this.playlist.previous();
       console.log("Voltando para o vídeo anterior...");
       this.play();
     } else {
       console.log("Início da playlist.");
     }
  }

  setLoop(on: boolean): void { [cite: 12]
    this.loop = on;
    console.log(`Modo Loop ${on ? 'ativado' : 'desativado'}.`);
  }

  setShuffle(on: boolean): void { [cite: 12]
    this.shuffle = on;
    if (on) {
      this.generateShuffleOrder();
      console.log(`Modo Aleatório ativado. Nova ordem: ${this.shuffleOrder.map(i => this.playlist.getVideoByIndex(i)?.title)}`);
    } else {
      console.log("Modo Aleatório desativado.");
    }
  }

  getHistory(): string[] {
    return [...this.history]; // Retorna uma cópia para proteger o original [cite: 45]
  }

  private getCurrentVideo(): Video | undefined {
    if (this.shuffle) {
        const shuffleIndex = this.shuffleOrder[this.playlist.getCurrentIndex()];
        return this.playlist.getVideoByIndex(shuffleIndex);
    }
    return this.playlist.getCurrent();
  }

  private generateShuffleOrder(): void { [cite: 40]
    const len = this.playlist.getPlaylistLength();
    this.shuffleOrder = Array.from(Array(len).keys());
    // Algoritmo Fisher-Yates para embaralhar
    for (let i = this.shuffleOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.shuffleOrder[i], this.shuffleOrder[j]] = [this.shuffleOrder[j], this.shuffleOrder[i]];
    }
  }
}