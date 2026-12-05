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
const player = { x: WIDTH / 2, y: HEIGHT / 2, radius: 17, speed: 245, facing: 0, invulnerable: 0 };
const random = (min, max) => Math.random() * (max - min) + min;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function resizeCanvas() {
  const ratio = WIDTH / HEIGHT;
  const bounds = canvas.getBoundingClientRect();
  canvas.style.height = Math.round(bounds.width / ratio) + "px";
}

function resetPlayer() {
  player.x = WIDTH / 2;
  player.y = HEIGHT / 2;
  player.facing = 0;
  player.invulnerable = 1;
}
function makeEnemy() {
  const side = Math.floor(random(0, 4));
  const position = side === 0 ? { x: random(30, WIDTH - 30), y: -25 }
    : side === 1 ? { x: WIDTH + 25, y: random(30, HEIGHT - 30) }
    : side === 2 ? { x: random(30, WIDTH - 30), y: HEIGHT + 25 }
    : { x: -25, y: random(30, HEIGHT - 30) };
  const element = ELEMENTS[Math.floor(random(0, ELEMENTS.length))];
  return { ...position, radius: random(13, 18), speed: random(52, 82) + game.level * 8, element, phase: random(0, 6.28) };
}
function spawnEnemy() {
  if (game.enemies.length < (game.level === 1 ? 4 : 6)) game.enemies.push(makeEnemy());
}
function burst(x, y, color, amount = 12) {
  for (let i = 0; i < amount; i++) {
    const angle = random(0, Math.PI * 2);
    const speed = random(35, 170);
    game.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: random(.25, .65), maxLife: .65, color, size: random(2, 5) });
  }
}
function drawBackground() {
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, "#14253a");
  gradient.addColorStop(1, "#0b1727");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = "rgba(129,166,204,.09)";
  ctx.lineWidth = 1;
  for (let x = 0; x < WIDTH; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); ctx.stroke(); }
  for (let y = 0; y < HEIGHT; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke(); }
}
function drawPlayer() {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.facing);
  ctx.shadowBlur = 22;
  ctx.shadowColor = COLORS[game.selected];
  ctx.fillStyle = COLORS[game.selected];
  ctx.beginPath(); ctx.arc(0, 0, player.radius, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#102033";
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f5f8ff";
  ctx.fillRect(7, -3, 10, 6);
  ctx.restore();
}
function drawEnemies() {
  for (const enemy of game.enemies) {
    ctx.save();
    ctx.shadowBlur = 16;
    ctx.shadowColor = COLORS[enemy.element];
    ctx.fillStyle = COLORS[enemy.element];
    ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#071321";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius * .48, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}
function drawProjectiles() {
  for (const shot of game.projectiles) {
    ctx.save(); ctx.shadowBlur = 18; ctx.shadowColor = COLORS[shot.element]; ctx.fillStyle = COLORS[shot.element];
    ctx.beginPath(); ctx.arc(shot.x, shot.y, shot.radius, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}

function drawBackground() {
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, "#14253a"); gradient.addColorStop(1, "#0b1727");
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.strokeStyle = "rgba(129,166,204,.09)";
  for (let x = 0; x < WIDTH; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); ctx.stroke(); }
  for (let y = 0; y < HEIGHT; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke(); }
}
function drawPlayer() {
  ctx.save(); ctx.translate(player.x, player.y); ctx.rotate(player.facing);
  ctx.shadowBlur = 22; ctx.shadowColor = COLORS[game.selected]; ctx.fillStyle = COLORS[game.selected];
  ctx.beginPath(); ctx.arc(0, 0, player.radius, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.fillStyle = "#102033";
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f5f8ff"; ctx.fillRect(7, -3, 10, 6); ctx.restore();
}
function drawEnemies() {
  for (const enemy of game.enemies) {
    ctx.save(); ctx.shadowBlur = 16; ctx.shadowColor = COLORS[enemy.element]; ctx.fillStyle = COLORS[enemy.element];
    ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = "#071321"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(enemy.x, enemy.y, enemy.radius * .48, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
}
function drawProjectiles() {
  for (const shot of game.projectiles) {
    ctx.save(); ctx.shadowBlur = 18; ctx.shadowColor = COLORS[shot.element]; ctx.fillStyle = COLORS[shot.element];
    ctx.beginPath(); ctx.arc(shot.x, shot.y, shot.radius, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}
function drawParticles() {
  for (const particle of game.particles) {
    ctx.globalAlpha = clamp(particle.life / particle.maxLife, 0, 1);
    ctx.fillStyle = particle.color; ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
  }
  ctx.globalAlpha = 1;
}
function updateProjectiles(delta) {
  for (const shot of game.projectiles) { shot.x += shot.vx * delta; shot.y += shot.vy * delta; shot.life -= delta; }
  game.projectiles = game.projectiles.filter(shot => shot.life > 0 && shot.x > -20 && shot.x < WIDTH + 20 && shot.y > -20 && shot.y < HEIGHT + 20);
}
function updateEnemies(delta) {
  for (const enemy of game.enemies) {
    const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
    enemy.x += Math.cos(angle) * enemy.speed * delta;
    enemy.y += Math.sin(angle) * enemy.speed * delta;
    enemy.phase += delta * 3;
  }
}
function resolveCombat() {
  for (const shot of game.projectiles) for (const enemy of game.enemies) {
    if (enemy.removed || distance(shot, enemy) > shot.radius + enemy.radius) continue;
    enemy.removed = true; shot.life = 0;
    const bonus = shot.element === enemy.element;
    game.score += bonus ? 150 : 100; game.defeated++;
    burst(enemy.x, enemy.y, COLORS[enemy.element], bonus ? 20 : 13);
    if (bonus) showToast("ELEMENT MATCH! BONUS POINTS");
    break;
  }
  game.enemies = game.enemies.filter(enemy => !enemy.removed);
}
function checkPlayerHits() {
  if (player.invulnerable > 0) return;
  for (const enemy of game.enemies) if (distance(player, enemy) < player.radius + enemy.radius) {
    game.health = Math.max(0, game.health - 12); player.invulnerable = 1;
    burst(player.x, player.y, "#ff6b62", 10); break;
  }
  if (game.level === 2) for (const hazard of game.hazards) if (distance(player, hazard) < player.radius + hazard.radius * .65) {
    game.health = Math.max(0, game.health - 18); player.invulnerable = 1.2;
    burst(player.x, player.y, "#ffb84d", 14); break;
  }
}
function updateHazards(delta) {
  if (game.level !== 2) return;
  game.hazardClock += delta;
  if (game.hazards.length < 3 && game.hazardClock > 2.5) {
    game.hazards.push({ x: random(100, WIDTH - 100), y: random(100, HEIGHT - 100), radius: random(35, 58), pulse: 0 });
    game.hazardClock = 0;
  }
  for (const hazard of game.hazards) hazard.pulse += delta * 3;
}
function updateProjectiles(delta) {
  for (const shot of game.projectiles) { shot.x += shot.vx * delta; shot.y += shot.vy * delta; shot.life -= delta; }
  game.projectiles = game.projectiles.filter(shot => shot.life > 0 && shot.x > -20 && shot.x < WIDTH + 20 && shot.y > -20 && shot.y < HEIGHT + 20);
}
function updateEnemies(delta) {
  for (const enemy of game.enemies) {
    const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
    enemy.x += Math.cos(angle) * enemy.speed * delta;
    enemy.y += Math.sin(angle) * enemy.speed * delta;
    enemy.phase += delta * 3;
  }
}
function resolveCombat() {
  for (const shot of game.projectiles) for (const enemy of game.enemies) {
    if (enemy.removed || distance(shot, enemy) > shot.radius + enemy.radius) continue;
    enemy.removed = true; shot.life = 0;
    const bonus = shot.element === enemy.element;
    game.score += bonus ? 150 : 100; game.defeated++;
    burst(enemy.x, enemy.y, COLORS[enemy.element], bonus ? 20 : 13);
    if (bonus) showToast("ELEMENT MATCH! BONUS POINTS");
    break;
  }
  game.enemies = game.enemies.filter(enemy => !enemy.removed);
}
function checkPlayerHits() {
  if (player.invulnerable > 0) return;
  for (const enemy of game.enemies) if (distance(player, enemy) < player.radius + enemy.radius) {
    game.health = Math.max(0, game.health - 12); player.invulnerable = 1;
    burst(player.x, player.y, "#ff6b62", 10); break;
  }
  if (game.level === 2) for (const hazard of game.hazards) if (distance(player, hazard) < player.radius + hazard.radius * .65) {
    game.health = Math.max(0, game.health - 18); player.invulnerable = 1.2;
    burst(player.x, player.y, "#ffb84d", 14); break;
  }
}
function updateHazards(delta) {
  if (game.level !== 2) return;
  game.hazardClock += delta;
  if (game.hazards.length < 3 && game.hazardClock > 2.5) {
    game.hazards.push({ x: random(100, WIDTH - 100), y: random(100, HEIGHT - 100), radius: random(35, 58), pulse: 0 });
    game.hazardClock = 0;
  }
  for (const hazard of game.hazards) hazard.pulse += delta * 3;
}
function updateHUD() {
  ui.level.textContent = String(game.level).padStart(2, "0");
  ui.score.textContent = String(game.score).padStart(4, "0");
  ui.time.textContent = String(Math.ceil(game.time)).padStart(2, "0");
  ui.health.textContent = game.health + "%"; ui.healthBar.style.width = game.health + "%";
  ui.healthBar.style.background = game.health < 35 ? "linear-gradient(90deg,#ff625b,#ff9a65)" : "linear-gradient(90deg,#71d99a,#b7ed7a)";
  ui.banner.textContent = game.level === 1 ? "LEVEL 1 · ELEMENT TRAINING" : "LEVEL 2 · HAZARD SURVIVAL";
}
function showToast(message) {
  ui.toast.textContent = message; ui.toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => ui.toast.classList.remove("show"), 1100);
}
function showOverlay(title, text, eyebrow, buttonText) {
  ui.overlayTitle.textContent = title; ui.overlayText.textContent = text;
  ui.overlayEyebrow.textContent = eyebrow; ui.start.textContent = buttonText;
  ui.overlay.classList.remove("hidden");
}
function startLevel(level) {
  game.level = level; game.defeated = 0; game.enemies = []; game.projectiles = [];
  game.hazards = []; game.spawnClock = 0; game.time = level === 1 ? 90 : 100;
  resetPlayer();
  showToast(level === 1 ? "Move, switch elements and attack!" : "Watch the glowing hazard zones!");
  updateHUD();
}
function finishGame(won) {
  game.running = false; game.finished = true;
  if (won) showOverlay("Arena conquered!", "You mastered all three elements and cleared both levels. Final score: " + game.score, "VICTORY", "PLAY AGAIN");
  else showOverlay("The arena got you", "Your energy ran out or time expired. Score: " + game.score + ". Try a different element strategy.", "TRY AGAIN", "RESTART");
}
function update(delta) {
  if (!game.running) return;
  game.time -= delta; game.attackCooldown = Math.max(0, game.attackCooldown - delta); game.spawnClock += delta;
  if (game.spawnClock > (game.level === 1 ? 1.5 : 1.05)) { spawnEnemy(); game.spawnClock = 0; }
  updatePlayer(delta); updateProjectiles(delta); updateEnemies(delta); updateHazards(delta);
  resolveCombat(); checkPlayerHits();
  for (const particle of game.particles) {
    particle.x += particle.vx * delta; particle.y += particle.vy * delta;
    particle.life -= delta; particle.vx *= .97; particle.vy *= .97;
  }
  game.particles = game.particles.filter(particle => particle.life > 0);
  if (game.defeated >= LEVEL_GOALS[game.level - 1]) {
    if (game.level === 1) {
      game.running = false;
      showOverlay("Level 1 complete!", "Great work. Level 2 adds pulsing hazard zones. Keep moving and adapt your element.", "NEXT CHALLENGE", "ENTER LEVEL 2");
    } else finishGame(true);
  }
  if (game.health <= 0 || game.time <= 0) finishGame(false);
  updateHUD();
}
function gameLoop(timestamp) {
  const delta = Math.min((timestamp - game.lastTime) / 1000 || 0, .04);
  game.lastTime = timestamp; update(delta); render(); requestAnimationFrame(gameLoop);
}
function beginGame() {
  game.score = 0; game.health = 100; game.finished = false;
  startLevel(1); game.running = true; ui.overlay.classList.add("hidden");
}
function handleStart() {
  if (game.level === 1 && game.defeated >= LEVEL_GOALS[0] && !game.running && !game.finished) {
    startLevel(2); game.running = true; ui.overlay.classList.add("hidden"); return;
  }
  if (!game.running) beginGame();
}
function bindControls() {
  window.addEventListener("keydown", event => {
    const key = event.key.toLowerCase();
    if (["arrowup","arrowdown","arrowleft","arrowright"," "].includes(key)) event.preventDefault();
    keys.add(key);
    if (key === "1") chooseElement("fire");
    if (key === "2") chooseElement("water");
    if (key === "3") chooseElement("wind");
    if (key === " ") attack();
  });
  window.addEventListener("keyup", event => keys.delete(event.key.toLowerCase()));
  document.querySelectorAll(".element-button").forEach(button => button.addEventListener("click", () => chooseElement(button.dataset.element)));
  ui.attack.addEventListener("click", attack); ui.start.addEventListener("click", handleStart);
  ui.restart.addEventListener("click", () => { game.running = false; game.finished = false; beginGame(); });
}
function addTouchControls() {
  let pointer = null;
  canvas.addEventListener("pointerdown", event => {
    if (!game.running) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    if (Math.hypot(dx, dy) > 12) {
      ["w","a","s","d"].forEach(key => keys.delete(key));
      if (Math.abs(dx) > Math.abs(dy)) keys.add(dx > 0 ? "d" : "a");
      else keys.add(dy > 0 ? "s" : "w");
      pointer.x = event.clientX; pointer.y = event.clientY;
    }
  });
  const release = () => { pointer = null; ["w","a","s","d"].forEach(key => keys.delete(key)); };
  canvas.addEventListener("pointerup", release); canvas.addEventListener("pointercancel", release);
}
function initGame() {
  resizeCanvas(); window.addEventListener("resize", resizeCanvas);
  bindControls(); addTouchControls(); updateHUD(); render(); requestAnimationFrame(gameLoop);
}
initGame();