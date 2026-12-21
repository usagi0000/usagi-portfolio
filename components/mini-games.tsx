"use client";

import { useLanguage } from "@/components/language-provider";

const COPY = {
  en: {
    nekoKicker: "A little secret adventure · ねこ旅",
    nekoTitle: "Neko Tabi",
    closeMini: "Close mini-game",
    gameProgress: "Game progress",
    koban: "Koban",
    lives: "Lives",
    heartsAria: "3 hearts left",
    nekoCanvas: "Neko Tabi: jump to collect coins and avoid yokai",
    canvasFallback: "Your browser needs canvas to play this mini-game.",
    nekoMessageTitle: "A tiny sakura quest",
    nekoIntro: "Collect 12 golden koban. Jump over the little yokai. Three hearts to make it home!",
    nekoStart: "Let's play ✿",
    controls: "Press Space, ↑, or W to jump. Tap the scene or Jump on touch.",
    jump: "Jump ↑",
    gardenKicker: "A sakura garden to protect · 花守り",
    gardenTitle: "Hanamori",
    closeGarden: "Close garden mini-game",
    gardenProgress: "Garden progress",
    petals: "Petals",
    gate: "Gate",
    wave: "Wave",
    cleared: "Yokai cleared",
    gardenCanvas: "Three-lane garden. Select Sakura or Bamboo, then choose an empty tile. Collect glowing petals and keep yokai from the gate.",
    gardenMessageTitle: "Guard the little torii",
    gardenIntro: "Plant sakura to shoot, bamboo to block. Collect glowing petals and protect the gate through three waves!",
    gardenStart: "Begin garden ✿",
    chooseGuardian: "Choose a guardian plant",
    sakura: "Sakura shooter",
    sakuraSub: "50 petals · fires seeds",
    bamboo: "Bamboo wall",
    bambooSub: "35 petals · blocks yokai",
    gardenHelp: "Tap a tile to plant. Tap glowing lights for petals. Keyboard: 1/2 choose, arrows move, Enter plant.",
  },
  fr: {
    nekoKicker: "Une petite aventure secrète · ねこ旅",
    nekoTitle: "Neko Tabi",
    closeMini: "Fermer le mini-jeu",
    gameProgress: "Progression du jeu",
    koban: "Koban",
    lives: "Vies",
    heartsAria: "3 cœurs restants",
    nekoCanvas: "Neko Tabi : sautez pour ramasser les pièces et éviter les yokai",
    canvasFallback: "Votre navigateur a besoin de canvas pour jouer à ce mini-jeu.",
    nekoMessageTitle: "Une minuscule quête de sakura",
    nekoIntro: "Ramassez 12 koban dorés. Sautez par-dessus les petits yokai. Trois cœurs pour rentrer à la maison !",
    nekoStart: "C’est parti ✿",
    controls: "Appuyez sur Espace, ↑ ou W pour sauter. Touchez la scène ou Sauter sur mobile.",
    jump: "Sauter ↑",
    gardenKicker: "Un jardin de sakura à protéger · 花守り",
    gardenTitle: "Hanamori",
    closeGarden: "Fermer le mini-jeu du jardin",
    gardenProgress: "Progression du jardin",
    petals: "Pétales",
    gate: "Portail",
    wave: "Vague",
    cleared: "Yokai vaincus",
    gardenCanvas: "Jardin à trois voies. Choisissez Sakura ou Bambou, puis une case vide. Ramassez les pétales lumineux et protégez le portail des yokai.",
    gardenMessageTitle: "Protégez le petit torii",
    gardenIntro: "Plantez des sakura pour tirer, du bambou pour bloquer. Ramassez les pétales lumineux et protégez le portail pendant trois vagues !",
    gardenStart: "Commencer le jardin ✿",
    chooseGuardian: "Choisir une plante gardienne",
    sakura: "Tireur sakura",
    sakuraSub: "50 pétales · tire des graines",
    bamboo: "Mur en bambou",
    bambooSub: "35 pétales · bloque les yokai",
    gardenHelp: "Touchez une case pour planter. Touchez les lumières pour des pétales. Clavier : 1/2 choisir, flèches déplacer, Entrée planter.",
  },
};

export function MiniGames() {
  const { lang } = useLanguage();
  const copy = COPY[lang];
  return (
    <>
<dialog aria-describedby="game-intro" aria-labelledby="game-title" className="game-dialog" id="game-dialog">
<div className="game-header">
<div><span className="game-kicker">{copy.nekoKicker}</span><h2 id="game-title">{copy.nekoTitle}</h2></div>
<button aria-label={copy.closeMini} className="game-close" id="game-close" type="button">×</button>
</div>
<div aria-label={copy.gameProgress} className="game-hud">
<span>🪙 {copy.koban} <strong id="game-coins">0 / 12</strong></span>
<span>{copy.lives} <strong aria-label={copy.heartsAria} className="game-hearts" id="game-hearts">♥ ♥ ♥</strong></span>
</div>
<div className="game-stage">
<canvas aria-label={copy.nekoCanvas} className="game-canvas" height={430} id="game-canvas" width={900}>{copy.canvasFallback}</canvas>
<div className="game-overlay" id="game-overlay">
<div className="game-message">
<h3 id="game-message-title">{copy.nekoMessageTitle}</h3>
<p id="game-intro">{copy.nekoIntro}</p>
<button className="game-start" id="game-start" type="button">{copy.nekoStart}</button>
</div>
</div>
</div>
<div className="game-controls">
<p>{copy.controls}</p>
<button className="game-jump" id="game-jump" type="button">{copy.jump}</button>
</div>
<p aria-live="polite" className="sr-only" id="game-announcement"></p>
</dialog>
<dialog aria-describedby="garden-intro" aria-labelledby="garden-title" className="game-dialog garden-dialog" id="garden-dialog">
<div className="game-header">
<div><span className="game-kicker">{copy.gardenKicker}</span><h2 id="garden-title">{copy.gardenTitle}</h2></div>
<button aria-label={copy.closeGarden} className="game-close" id="garden-close" type="button">×</button>
</div>
<div aria-label={copy.gardenProgress} className="game-hud">
<span>✦ {copy.petals} <strong id="garden-petals">120</strong></span>
<span>{copy.gate} <strong aria-label={copy.heartsAria} className="game-hearts" id="garden-hearts">♥ ♥ ♥</strong></span>
<span>{copy.wave} <strong id="garden-wave">1 / 3</strong></span>
<span>{copy.cleared} <strong id="garden-cleared">0 / 9</strong></span>
</div>
<div className="game-stage">
<canvas aria-label={copy.gardenCanvas} className="garden-canvas" height={460} id="garden-canvas" tabIndex={0} width={900}>{copy.canvasFallback}</canvas>
<div className="game-overlay" id="garden-overlay">
<div className="game-message">
<h3 id="garden-message-title">{copy.gardenMessageTitle}</h3>
<p id="garden-intro">{copy.gardenIntro}</p>
<button className="game-start" id="garden-start" type="button">{copy.gardenStart}</button>
</div>
</div>
</div>
<div aria-label={copy.chooseGuardian} className="garden-toolbar" role="group">
<button aria-pressed="true" className="garden-unit" data-unit="sakura" type="button"><span aria-hidden="true" className="garden-unit-icon">✿</span><span><strong>{copy.sakura}</strong><small>{copy.sakuraSub}</small></span></button>
<button aria-pressed="false" className="garden-unit" data-unit="bamboo" type="button"><span aria-hidden="true" className="garden-unit-icon">▥</span><span><strong>{copy.bamboo}</strong><small>{copy.bambooSub}</small></span></button>
</div>
<p className="garden-help">{copy.gardenHelp}</p>
<p aria-live="polite" className="sr-only" id="garden-announcement"></p>
</dialog>
    </>
  );
}
