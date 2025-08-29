// src/AdVideo.ts

import { Video } from "./Video";

export class AdVideo extends Video {
  private advertiser: string;
  private skippableAfterSeconds: number;

  constructor(id: number, title: string, duration: number, advertiser: string, skippableAfter: number) {
    // 'super' chama o construtor da classe pai (Video)
    super(id, title, "Anunciante", duration);
    this.advertiser = advertiser;
    this.skippableAfterSeconds = skippableAfter;
  }

  // Polimorfismo: o método play() se comporta de forma diferente 
  override play(): void {
    console.log(`[ANÚNCIO] ${this.title} de ${this.advertiser} ▶️ Reproduzindo...`);
    console.log(`(Pode ser pulado em ${this.skippableAfterSeconds} segundos)`);
    this.views++;
  }

  // Polimorfismo: o método info() também é diferente
  override info(): string {
    return `--- ANÚNCIO ---
Título: ${this.title}
Anunciante: ${this.advertiser}
Duração: ${this.duration}s`;
  }
}