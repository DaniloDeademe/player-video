// src/Video.ts

import { Playable, Describable } from "./interfaces";

export class Video implements Playable, Describable {
  // Atributos públicos (acessíveis de fora)
  readonly id: number;
  readonly title: string;
  readonly author: string;
  readonly duration: number; // em segundos

  // Atributos protegidos e privados (encapsulamento)
  protected views: number;
  private currentTime: number; // Posição atual da reprodução [cite: 19]

  constructor(id: number, title: string, author: string, duration: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.duration = duration;
    this.views = 0;
    this.currentTime = 0; // Começa no segundo 0
  }

  // Métodos da interface Playable [cite: 18]
  play(): void {
    console.log(`[${this.title}] ▶️ Reproduzindo...`);
    this.views++; // Incrementa as visualizações ao tocar
  }

  pause(): void {
    console.log(`[${this.title}] ⏸️ Pausado.`);
  }

  stop(): void {
    console.log(`[${this.title}] ⏹️ Parado.`);
    this.currentTime = 0; // Reseta a reprodução
  }

  // Método da interface Describable [cite: 18]
  info(): string {
    return `--- VÍDEO ---
ID: ${this.id}
Título: ${this.title}
Autor: ${this.author}
Duração: ${this.duration}s
Views: ${this.getViews()}`;
  }

  // Getter para um atributo protegido (encapsulamento) 
  public getViews(): number {
    return this.views;
  }
}