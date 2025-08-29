// src/interfaces.ts

/**
 * Define o contrato para qualquer objeto que possa ser reproduzido[cite: 20].
 */
export interface Playable {
  play(): void;
  pause(): void;
  stop(): void;
}

/**
 * Define o contrato para qualquer objeto que possa fornecer informações sobre si mesmo[cite: 21].
 */
export interface Describable {
  info(): string;
}