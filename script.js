const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const ui = {
  level: document.getElementById("levelValue"),
  score: document.getElementById("scoreValue"),
  time: document.getElementById("timeValue"),
  health: document.getElementById("healthValue"),
  healthBar: document.getElementById("healthBar"),
  banner: document.getElementById("levelBanner"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayText: document.getElementById("overlayText"),
  overlayEyebrow: document.getElementById("overlayEyebrow"),
  start: document.getElementById("startButton"),
  attack: document.getElementById("attackButton"),
  restart: document.getElementById("restartButton"),
  toast: document.getElementById("toast")
};

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const ELEMENTS = ["fire", "water", "wind"];
const COLORS = { fire: "#ff784f", water: "#4bbcff", wind: "#b8ed78" };
const LEVEL_GOALS = [5, 8];
const keys = new Set();

const game = {
  running: false, finished: false, level: 1, score: 0, health: 100,
  time: 90, selected: "fire", defeated: 0, enemies: [], projectiles: [],
  particles: [], hazards: [], lastTime: 0, spawnClock: 0, attackCooldown: 0,
  hazardClock: 0, tutorialShown: false
};
