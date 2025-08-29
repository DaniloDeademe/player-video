// src/main.ts

import { Video } from "./Video";
import { AdVideo } from "./AdVideo";
import { LiveStream } from "./LiveStream";
import { Playlist } from "./Playlist";
import { Player } from "./Player";

// 1. Criar vídeos de diferentes tipos [cite: 31]
console.log("--- Criando Mídia ---");
const video1 = new Video(1, "TypeScript Básico", "DevFlix", 300);
const video2 = new Video(2, "POO em TypeScript", "DevFlix", 450);
const anuncio1 = new AdVideo(3, "Compre o Super-Curso", 15, "CursoVenda", 5); [cite: 49]
const live1 = new LiveStream(4, "Live de Programação", "CoderLive"); [cite: 50]
const video3 = new Video(5, "Design Patterns", "DevFlix", 600);

// 2. Criar playlist e adicionar vídeos
console.log("\n--- Montando a Playlist ---");
const playlist = new Playlist();
playlist.add(anuncio1);    // Polimorfismo: adicionando AdVideo
playlist.add(video1);      // Polimorfismo: adicionando Video
playlist.add(video2);      // Polimorfismo: adicionando Video
playlist.add(live1);       // Polimorfismo: adicionando LiveStream [cite: 37]
playlist.add(video3);

// 3. Criar o player com a playlist
const player = new Player(playlist);

// 4. Simulação de uso
console.log("\n--- Iniciando Simulação do Player ---");
player.play(0); // Toca o primeiro item (anúncio)
console.log(playlist.getCurrent()?.info());

console.log("\n--- Navegação ---");
player.next(); // Vai para o vídeo normal [cite: 50]
console.log(playlist.getCurrent()?.info());
player.next(); // Vai para o próximo vídeo
player.previous(); // Volta para o vídeo anterior [cite: 50]

console.log("\n--- Modo Shuffle ---");
player.setShuffle(true); [cite: 51]
player.play(0); // Toca o primeiro da nova ordem aleatória

player.next();
player.next();

console.log("\n--- Modo Shuffle + Loop ---");
player.setLoop(true); [cite: 51]
player.next();
player.next();
player.next(); // Deve recomeçar a ordem aleatória

// 5. Histórico
console.log("\n--- Histórico de Reprodução ---");
console.log(player.getHistory());