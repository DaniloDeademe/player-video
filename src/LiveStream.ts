// src/LiveStream.ts

import { Video } from "./Video";

export class LiveStream extends Video {
  private concurrentViewers: number; [cite: 36]
  readonly isLive: boolean = true; [cite: 36]

  constructor(id: number, title: string, author: string) {
    // Lives não têm duração fixa, então podemos passar 0 ou Infinity 
    super(id, title, author, Infinity);
    this.concurrentViewers = Math.floor(Math.random() * 5000) + 100;
  }

  // Polimorfismo: comportamento único para play() 
  override play(): void {
    console.log(`[LIVE] ${this.title} ▶️ Entrando na transmissão...`);
    this.views++;
  }

  // Polimorfismo: informações específicas da live 
  override info(): string {
    return `--- LIVE AO VIVO ---
ID: ${this.id}
Título: ${this.title}
Apresentador: ${this.author}
Espectadores: ${this.concurrentViewers}`;
  }
}