export const GAME_WIDTH = 320;
export const GAME_HEIGHT = 192;
export const TILE_SIZE = 16;

export type GameMode = "TITLE" | "PLAYING" | "PAUSED" | "STAGE_CLEAR" | "VICTORY" | "GAME_OVER";

export interface InputState {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
}

export interface StageDefinition {
  id: number;
  code: string;
  name: string;
  skyTop: string;
  skyBottom: string;
  mountainColor: string;
  brickMain: string;
  brickDark: string;
  topAccent: string;
  slimeColor: string;
  grid: string[];
}

export interface PlayerState {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onGround: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  invulnTimer: number;
  animTimer: number;
  spawnX: number;
  spawnY: number;
}

export interface CoinEntity {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

export interface EnemyEntity {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  alive: boolean;
  animOffset: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

export interface GameSnapshot {
  mode: GameMode;
  stageIndex: number;
  stageCode: string;
  stageName: string;
  score: number;
  coins: number;
  totalCoins: number;
  hp: number;
  maxHp: number;
  elapsedSeconds: number;
}

export interface GameWorld {
  mode: GameMode;
  stageIndex: number;
  stage: StageDefinition;
  tiles: string[];
  widthPx: number;
  heightPx: number;
  player: PlayerState;
  coins: CoinEntity[];
  enemies: EnemyEntity[];
  goal: { x: number; y: number };
  particles: Particle[];
  texts: FloatingText[];
  cameraX: number;
  shakeTimer: number;
  time: number;
  elapsedSeconds: number;
  score: number;
  collectedCoins: number;
  hp: number;
  maxHp: number;
  stageClearTimer: number;
}

// 12 rows x 44 columns (each row exactly 44 chars)
export const STAGES: StageDefinition[] = [
  {
    id: 1,
    code: "1-1",
    name: "PIXEL PLAINS",
    skyTop: "#0B1024",
    skyBottom: "#1B2548",
    mountainColor: "#141C38",
    brickMain: "#2D3856",
    brickDark: "#1C2338",
    topAccent: "#2CE8A2",
    slimeColor: "#FF6B9D",
    grid: [
      "............................................",
      "............................................",
      "............................................",
      "...................................C.C......",
      "......................C.C.........=====.....",
      "...........C.C.......=====..................",
      "..........=====....................E........",
      ".....C..............E.......C...=======.....",
      "....===.....C....=======...===..............",
      "..P.......E...C..................S......G...",
      "########..#######..######..#################",
      "########..#######..######..#################",
    ],
  },
  {
    id: 2,
    code: "1-2",
    name: "NEON CAVERN",
    skyTop: "#140E24",
    skyBottom: "#25183D",
    mountainColor: "#1B1230",
    brickMain: "#3B2D58",
    brickDark: "#241B38",
    topAccent: "#FF6B9D",
    slimeColor: "#2CE8A2",
    grid: [
      "............................................",
      "............................................",
      ".............................C.C............",
      "............................=====...........",
      "................C.C..................C.C....",
      "...............=====.......C........=====...",
      ".......C.C................===...............",
      "......=====.......E.........................",
      ".............C..=====..S........E.......G...",
      "..P....E....===.......===....=======..######",
      "######...#####^^#####.....###^^^^^^^########",
      "######...############.....##################",
    ],
  },
  {
    id: 3,
    code: "1-3",
    name: "SKY CITADEL",
    skyTop: "#0E162B",
    skyBottom: "#223052",
    mountainColor: "#17223D",
    brickMain: "#3E4A6B",
    brickDark: "#262E45",
    topAccent: "#FFB800",
    slimeColor: "#FF6B9D",
    grid: [
      "............................................",
      "............................................",
      ".......................C.C..........C.C.....",
      "......................=====........=====....",
      ".............C.C........................G...",
      "............=====..........E........########",
      ".....C.C..............C..=====..S...........",
      "....=====......E.....===.......====.........",
      "..........S..=====.....................C....",
      "..P......===........E.......C.C.......===...",
      "#####..######..##..####..#######..##........",
      "#####..######..##..####..#######..##........",
    ],
  },
];

export type SfxKind =
  | "jump"
  | "coin"
  | "stomp"
  | "spring"
  | "hurt"
  | "clear"
  | "gameover";

export function playPlatformerSfx(ctx: AudioContext | null, kind: SfxKind) {
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  const now = ctx.currentTime;

  const tone = (
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    startOffset: number,
    duration: number,
    volume = 0.055
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now + startOffset);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      now + startOffset + duration
    );
    gain.gain.setValueAtTime(volume, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration);
  };

  switch (kind) {
    case "jump":
      tone("square", 240, 560, 0, 0.09, 0.045);
      break;
    case "coin":
      tone("square", 987, 987, 0, 0.05, 0.045);
      tone("square", 1318, 1318, 0.05, 0.11, 0.045);
      break;
    case "stomp":
      tone("triangle", 320, 120, 0, 0.08, 0.08);
      tone("square", 440, 660, 0.04, 0.06, 0.04);
      break;
    case "spring":
      tone("square", 200, 760, 0, 0.14, 0.05);
      break;
    case "hurt":
      tone("sawtooth", 220, 80, 0, 0.18, 0.06);
      break;
    case "clear":
      tone("square", 523, 523, 0, 0.08, 0.05);
      tone("square", 659, 659, 0.08, 0.08, 0.05);
      tone("square", 784, 784, 0.16, 0.08, 0.05);
      tone("square", 1046, 1046, 0.24, 0.2, 0.055);
      break;
    case "gameover":
      tone("sawtooth", 330, 260, 0, 0.12, 0.05);
      tone("sawtooth", 260, 180, 0.12, 0.14, 0.05);
      tone("sawtooth", 180, 110, 0.26, 0.24, 0.05);
      break;
  }
}

export function createWorld(
  stageIndex = 0,
  mode: GameMode = "TITLE",
  carryScore = 0,
  carryHp = 3,
  carryTime = 0
): GameWorld {
  const safeIndex = Math.max(0, Math.min(STAGES.length - 1, stageIndex));
  const stage = STAGES[safeIndex];
  const tiles = stage.grid.map((row) => row);
  const cols = tiles[0]?.length ?? 44;
  const rows = tiles.length;

  let spawnX = 32;
  let spawnY = 128;
  let goal = { x: (cols - 3) * TILE_SIZE, y: 8 * TILE_SIZE };
  const coins: CoinEntity[] = [];
  const enemies: EnemyEntity[] = [];
  let coinId = 1;
  let enemyId = 1;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = tiles[r][c];
      const wx = c * TILE_SIZE;
      const wy = r * TILE_SIZE;
      if (ch === "P") {
        spawnX = wx + 2;
        spawnY = wy + 2;
      } else if (ch === "G") {
        goal = { x: wx, y: wy };
      } else if (ch === "C") {
        coins.push({ id: coinId++, x: wx + 4, y: wy + 4, collected: false });
      } else if (ch === "E") {
        enemies.push({
          id: enemyId++,
          x: wx + 1,
          y: wy + 4,
          w: 14,
          h: 12,
          vx: enemyId % 2 === 0 ? 34 : -34,
          alive: true,
          animOffset: enemyId * 0.7,
        });
      }
    }
  }

  return {
    mode,
    stageIndex: safeIndex,
    stage,
    tiles,
    widthPx: cols * TILE_SIZE,
    heightPx: rows * TILE_SIZE,
    player: {
      x: spawnX,
      y: spawnY,
      w: 12,
      h: 14,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      invulnTimer: 0,
      animTimer: 0,
      spawnX,
      spawnY,
    },
    coins,
    enemies,
    goal,
    particles: [],
    texts: [],
    cameraX: 0,
    shakeTimer: 0,
    time: 0,
    elapsedSeconds: carryTime,
    score: carryScore,
    collectedCoins: 0,
    hp: carryHp,
    maxHp: 3,
    stageClearTimer: 0,
  };
}

export function getSnapshot(world: GameWorld): GameSnapshot {
  return {
    mode: world.mode,
    stageIndex: world.stageIndex,
    stageCode: world.stage.code,
    stageName: world.stage.name,
    score: world.score,
    coins: world.collectedCoins,
    totalCoins: world.coins.length,
    hp: world.hp,
    maxHp: world.maxHp,
    elapsedSeconds: Math.floor(world.elapsedSeconds),
  };
}

function getTileAt(world: GameWorld, col: number, row: number): string {
  if (row < 0 || row >= world.tiles.length) return ".";
  if (col < 0 || col >= world.tiles[0].length) return "#";
  return world.tiles[row][col];
}

function isSolidTile(ch: string): boolean {
  return ch === "#" || ch === "=";
}

function spawnBurst(
  world: GameWorld,
  x: number,
  y: number,
  color: string,
  count = 6,
  speed = 70
) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const spd = speed * (0.4 + Math.random() * 0.7);
    world.particles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 20,
      life: 0.25 + Math.random() * 0.2,
      maxLife: 0.45,
      color,
      size: Math.random() > 0.4 ? 2 : 3,
    });
  }
}

function addFloatingText(
  world: GameWorld,
  x: number,
  y: number,
  text: string,
  color: string
) {
  world.texts.push({ x, y, text, color, life: 0.7 });
}

function hurtPlayer(world: GameWorld, onSfx: (kind: SfxKind) => void) {
  const p = world.player;
  if (p.invulnTimer > 0) return;

  world.hp -= 1;
  world.shakeTimer = 0.2;
  spawnBurst(world, p.x + p.w / 2, p.y + p.h / 2, "#FF6B9D", 10, 95);

  if (world.hp <= 0) {
    world.mode = "GAME_OVER";
    onSfx("gameover");
    return;
  }

  onSfx("hurt");
  p.x = p.spawnX;
  p.y = p.spawnY;
  p.vx = 0;
  p.vy = -80;
  p.invulnTimer = 1.4;
}

export function stepWorld(
  world: GameWorld,
  input: InputState,
  dt: number,
  onSfx: (kind: SfxKind) => void
): GameWorld {
  const clampedDt = Math.min(dt, 0.05);
  world.time += clampedDt;

  // Update particles & floating texts even in non-playing states for smooth visuals
  for (let i = world.particles.length - 1; i >= 0; i--) {
    const pt = world.particles[i];
    pt.x += pt.vx * clampedDt;
    pt.y += pt.vy * clampedDt;
    pt.vy += 260 * clampedDt;
    pt.life -= clampedDt;
    if (pt.life <= 0) world.particles.splice(i, 1);
  }
  for (let i = world.texts.length - 1; i >= 0; i--) {
    const t = world.texts[i];
    t.y -= 24 * clampedDt;
    t.life -= clampedDt;
    if (t.life <= 0) world.texts.splice(i, 1);
  }

  if (world.shakeTimer > 0) {
    world.shakeTimer = Math.max(0, world.shakeTimer - clampedDt);
  }

  if (world.mode === "STAGE_CLEAR") {
    world.stageClearTimer -= clampedDt;
    if (world.stageClearTimer <= 0) {
      if (world.stageIndex + 1 < STAGES.length) {
        return createWorld(
          world.stageIndex + 1,
          "PLAYING",
          world.score,
          Math.min(world.maxHp, world.hp + 1),
          world.elapsedSeconds
        );
      }
      world.mode = "VICTORY";
    }
    return world;
  }

  if (world.mode !== "PLAYING") {
    return world;
  }

  world.elapsedSeconds += clampedDt;
  const p = world.player;

  if (p.invulnTimer > 0) {
    p.invulnTimer = Math.max(0, p.invulnTimer - clampedDt);
  }

  // Horizontal movement with snappy acceleration
  const MOVE_SPEED = 114;
  const ACCEL = p.onGround ? 1050 : 720;
  const FRICTION = p.onGround ? 980 : 280;

  let moveDir = 0;
  if (input.left) moveDir -= 1;
  if (input.right) moveDir += 1;

  if (moveDir !== 0) {
    p.facing = moveDir as 1 | -1;
    p.vx += moveDir * ACCEL * clampedDt;
    if (Math.abs(p.vx) > MOVE_SPEED) {
      p.vx = Math.sign(p.vx) * MOVE_SPEED;
    }
    p.animTimer += clampedDt * 9;
  } else {
    if (Math.abs(p.vx) <= FRICTION * clampedDt) {
      p.vx = 0;
    } else {
      p.vx -= Math.sign(p.vx) * FRICTION * clampedDt;
    }
    p.animTimer = 0;
  }

  // Coyote time & jump buffer
  if (p.onGround) {
    p.coyoteTimer = 0.11;
  } else {
    p.coyoteTimer = Math.max(0, p.coyoteTimer - clampedDt);
  }

  if (input.jumpPressed) {
    p.jumpBufferTimer = 0.12;
  } else {
    p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - clampedDt);
  }

  // Execute jump
  const JUMP_VEL = -290;
  if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
    p.vy = JUMP_VEL;
    p.onGround = false;
    p.coyoteTimer = 0;
    p.jumpBufferTimer = 0;
    onSfx("jump");
    spawnBurst(world, p.x + p.w / 2, p.y + p.h, "#D6DCE8", 4, 40);
  }

  // Variable jump height (short hop when button released early)
  if (!input.jumpHeld && p.vy < -115) {
    p.vy *= 0.6;
  }

  // Gravity
  const GRAVITY = 880;
  p.vy = Math.min(380, p.vy + GRAVITY * clampedDt);

  // Move X & resolve solid tiles
  p.x += p.vx * clampedDt;
  if (p.x < 0) {
    p.x = 0;
    p.vx = 0;
  }
  if (p.x + p.w > world.widthPx) {
    p.x = world.widthPx - p.w;
    p.vx = 0;
  }

  const leftCol = Math.floor(p.x / TILE_SIZE);
  const rightCol = Math.floor((p.x + p.w - 0.01) / TILE_SIZE);
  const topRowX = Math.floor((p.y + 1) / TILE_SIZE);
  const botRowX = Math.floor((p.y + p.h - 1) / TILE_SIZE);

  for (let r = topRowX; r <= botRowX; r++) {
    if (p.vx > 0 && isSolidTile(getTileAt(world, rightCol, r))) {
      p.x = rightCol * TILE_SIZE - p.w;
      p.vx = 0;
    } else if (p.vx < 0 && isSolidTile(getTileAt(world, leftCol, r))) {
      p.x = (leftCol + 1) * TILE_SIZE;
      p.vx = 0;
    }
  }

  // Move Y & resolve solid tiles
  const wasOnGround = p.onGround;
  p.onGround = false;
  p.y += p.vy * clampedDt;

  const leftColY = Math.floor((p.x + 1) / TILE_SIZE);
  const rightColY = Math.floor((p.x + p.w - 1) / TILE_SIZE);
  const topRow = Math.floor(p.y / TILE_SIZE);
  const botRow = Math.floor((p.y + p.h - 0.01) / TILE_SIZE);

  for (let c = leftColY; c <= rightColY; c++) {
    if (p.vy > 0 && isSolidTile(getTileAt(world, c, botRow))) {
      p.y = botRow * TILE_SIZE - p.h;
      if (!wasOnGround && p.vy > 180) {
        spawnBurst(world, p.x + p.w / 2, p.y + p.h, "#98A2BD", 3, 35);
      }
      p.vy = 0;
      p.onGround = true;
    } else if (p.vy < 0 && isSolidTile(getTileAt(world, c, topRow))) {
      p.y = (topRow + 1) * TILE_SIZE;
      p.vy = 0;
    }
  }

  // Fell into pit
  if (p.y > world.heightPx + 24) {
    hurtPlayer(world, onSfx);
    return world;
  }

  // Check special tiles: spikes (^) and springs (S)
  const centerCol = Math.floor((p.x + p.w / 2) / TILE_SIZE);
  const footRow = Math.floor((p.y + p.h - 2) / TILE_SIZE);
  const footTile = getTileAt(world, centerCol, footRow);

  if (footTile === "^") {
    const spikeTop = footRow * TILE_SIZE + 8;
    if (p.y + p.h > spikeTop) {
      hurtPlayer(world, onSfx);
      return world;
    }
  }

  if (footTile === "S" && p.vy >= 0) {
    p.vy = -415;
    p.onGround = false;
    onSfx("spring");
    spawnBurst(world, centerCol * TILE_SIZE + 8, footRow * TILE_SIZE + 8, "#2CE8A2", 6, 75);
    addFloatingText(world, p.x, p.y - 6, "BOING!", "#2CE8A2");
  }

  // Coins pickup
  for (const coin of world.coins) {
    if (coin.collected) continue;
    if (
      p.x < coin.x + 8 &&
      p.x + p.w > coin.x &&
      p.y < coin.y + 8 &&
      p.y + p.h > coin.y
    ) {
      coin.collected = true;
      world.collectedCoins += 1;
      world.score += 100;
      onSfx("coin");
      spawnBurst(world, coin.x + 4, coin.y + 4, "#FFB800", 6, 65);
      addFloatingText(world, coin.x - 4, coin.y - 4, "+100", "#FFB800");
    }
  }

  // Enemies update & collision
  for (const e of world.enemies) {
    if (!e.alive) continue;

    e.x += e.vx * clampedDt;
    const aheadX = e.vx > 0 ? e.x + e.w + 1 : e.x - 1;
    const aheadCol = Math.floor(aheadX / TILE_SIZE);
    const bodyRow = Math.floor((e.y + e.h / 2) / TILE_SIZE);
    const groundRow = Math.floor((e.y + e.h + 2) / TILE_SIZE);

    const hitWall = isSolidTile(getTileAt(world, aheadCol, bodyRow));
    const hasFloorAhead = isSolidTile(getTileAt(world, aheadCol, groundRow));
    if (hitWall || !hasFloorAhead || e.x <= 2 || e.x + e.w >= world.widthPx - 2) {
      e.vx = -e.vx;
    }

    // Player-enemy AABB check
    if (
      p.x < e.x + e.w - 1 &&
      p.x + p.w > e.x + 1 &&
      p.y < e.y + e.h &&
      p.y + p.h > e.y + 1
    ) {
      const stomping = p.vy > 0 && p.y + p.h - p.vy * clampedDt <= e.y + 7;
      if (stomping) {
        e.alive = false;
        p.vy = -225;
        world.score += 200;
        world.shakeTimer = 0.1;
        onSfx("stomp");
        spawnBurst(world, e.x + e.w / 2, e.y + e.h / 2, world.stage.slimeColor, 9, 85);
        addFloatingText(world, e.x, e.y - 6, "+200", "#2CE8A2");
      } else {
        hurtPlayer(world, onSfx);
        return world;
      }
    }
  }

  // Goal flag check
  if (
    p.x < world.goal.x + 14 &&
    p.x + p.w > world.goal.x + 2 &&
    p.y < world.goal.y + 16 &&
    p.y + p.h > world.goal.y - 10
  ) {
    world.score += 500;
    world.mode = "STAGE_CLEAR";
    world.stageClearTimer = 1.6;
    onSfx("clear");
    spawnBurst(world, world.goal.x + 8, world.goal.y, "#FFB800", 14, 110);
    spawnBurst(world, world.goal.x + 8, world.goal.y, "#2CE8A2", 12, 90);
    addFloatingText(world, world.goal.x - 10, world.goal.y - 12, "STAGE CLEAR!", "#FFB800");
  }

  // Smooth camera follow
  const targetCamX = Math.max(
    0,
    Math.min(world.widthPx - GAME_WIDTH, p.x - GAME_WIDTH * 0.4)
  );
  world.cameraX += (targetCamX - world.cameraX) * Math.min(1, clampedDt * 8);

  return world;
}

export function renderWorld(ctx: CanvasRenderingContext2D, world: GameWorld) {
  ctx.imageSmoothingEnabled = false;

  const shakeX =
    world.shakeTimer > 0 ? Math.round((Math.random() - 0.5) * 4) : 0;
  const shakeY =
    world.shakeTimer > 0 ? Math.round((Math.random() - 0.5) * 4) : 0;
  const camX = Math.round(world.cameraX);

  // 1. Sky gradient (stepped bands for 16-bit feel)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  skyGrad.addColorStop(0, world.stage.skyTop);
  skyGrad.addColorStop(1, world.stage.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  // 2. Parallax twinkling stars
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 53 - Math.floor(camX * 0.15)) % GAME_WIDTH + GAME_WIDTH) % GAME_WIDTH;
    const sy = (i * 29) % 92 + 8;
    const twinkle = Math.sin(world.time * 2.5 + i * 1.7) > 0.3;
    ctx.fillStyle = i % 5 === 0 ? "#FFB800" : i % 3 === 0 ? "#2CE8A2" : "#F4F4F6";
    ctx.globalAlpha = twinkle ? 0.85 : 0.3;
    ctx.fillRect(sx, sy, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
  }
  ctx.globalAlpha = 1;

  // 3. Parallax distant pixel hills / citadel silhouettes
  ctx.fillStyle = world.stage.mountainColor;
  const parallaxX = Math.floor(camX * 0.3);
  for (let i = -1; i < 12; i++) {
    const mx = i * 48 - (parallaxX % 48);
    const mh = 28 + ((i * 19) % 24);
    ctx.fillRect(mx, GAME_HEIGHT - mh - 24, 40, mh + 24);
    ctx.fillRect(mx + 8, GAME_HEIGHT - mh - 32, 24, 8);
  }

  ctx.save();
  ctx.translate(-camX + shakeX, shakeY);

  // 4. Tiles
  const startCol = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
  const endCol = Math.min(
    world.tiles[0].length - 1,
    Math.ceil((camX + GAME_WIDTH) / TILE_SIZE) + 1
  );

  for (let r = 0; r < world.tiles.length; r++) {
    for (let c = startCol; c <= endCol; c++) {
      const ch = world.tiles[r][c];
      const x = c * TILE_SIZE;
      const y = r * TILE_SIZE;

      if (ch === "#") {
        // Stone block
        ctx.fillStyle = world.stage.brickMain;
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.fillStyle = world.stage.brickDark;
        ctx.fillRect(x, y + 14, TILE_SIZE, 2);
        ctx.fillRect(x + 7, y + 4, 2, 10);
        ctx.fillRect(x, y + 8, TILE_SIZE, 1);

        // Grass / biome cap if tile above is open
        const above = getTileAt(world, c, r - 1);
        if (!isSolidTile(above)) {
          ctx.fillStyle = world.stage.topAccent;
          ctx.fillRect(x, y, TILE_SIZE, 3);
          ctx.fillRect(x + 2, y + 3, 4, 2);
          ctx.fillRect(x + 10, y + 3, 4, 1);
        }
      } else if (ch === "=") {
        // Floating platform
        ctx.fillStyle = world.stage.brickDark;
        ctx.fillRect(x, y + 2, TILE_SIZE, 10);
        ctx.fillStyle = world.stage.brickMain;
        ctx.fillRect(x + 1, y + 3, TILE_SIZE - 2, 6);
        ctx.fillStyle = world.stage.topAccent;
        ctx.fillRect(x, y, TILE_SIZE, 3);
      } else if (ch === "^") {
        // Pixel spikes
        ctx.fillStyle = "#FF6B9D";
        for (let s = 0; s < 2; s++) {
          const sx = x + s * 8;
          ctx.fillRect(sx + 3, y + 8, 2, 2);
          ctx.fillRect(sx + 2, y + 10, 4, 2);
          ctx.fillRect(sx + 1, y + 12, 6, 4);
        }
        ctx.fillStyle = "#FFF0F5";
        ctx.fillRect(x + 3, y + 9, 1, 2);
        ctx.fillRect(x + 11, y + 9, 1, 2);
      } else if (ch === "S") {
        // Spring pad
        ctx.fillStyle = "#526288";
        ctx.fillRect(x + 3, y + 12, 10, 4);
        ctx.fillStyle = "#FFB800";
        ctx.fillRect(x + 4, y + 9, 8, 3);
        ctx.fillStyle = "#2CE8A2";
        ctx.fillRect(x + 2, y + 6, 12, 3);
      }
    }
  }

  // 5. Goal Flag / Portal
  {
    const gx = world.goal.x;
    const gy = world.goal.y;
    // Pole
    ctx.fillStyle = "#D6DCE8";
    ctx.fillRect(gx + 7, gy - 14, 2, 30);
    // Base
    ctx.fillStyle = "#526288";
    ctx.fillRect(gx + 4, gy + 13, 8, 3);
    // Waving pixel pennant
    const wave = Math.sin(world.time * 6) > 0 ? 0 : 1;
    ctx.fillStyle = "#FFB800";
    ctx.fillRect(gx + 9, gy - 13 + wave, 8, 6);
    ctx.fillStyle = "#2CE8A2";
    ctx.fillRect(gx + 11, gy - 11 + wave, 3, 2);
    // Top orb
    ctx.fillStyle = "#FFE066";
    ctx.fillRect(gx + 6, gy - 17, 4, 4);
  }

  // 6. Coins (spinning animation)
  const coinPhase = Math.floor(world.time * 7) % 4;
  const coinW = coinPhase === 0 ? 8 : coinPhase === 1 || coinPhase === 3 ? 6 : 2;
  const coinBob = Math.round(Math.sin(world.time * 5) * 1.5);
  for (const coin of world.coins) {
    if (coin.collected) continue;
    const cx = Math.round(coin.x + (8 - coinW) / 2);
    const cy = Math.round(coin.y + coinBob);
    ctx.fillStyle = "#FFB800";
    ctx.fillRect(cx, cy, coinW, 8);
    if (coinW >= 6) {
      ctx.fillStyle = "#FFF0A6";
      ctx.fillRect(cx + 1, cy + 1, 2, 5);
    }
  }

  // 7. Slime Enemies
  for (const e of world.enemies) {
    if (!e.alive) continue;
    const squish = Math.sin(world.time * 6 + e.animOffset) > 0 ? 1 : 0;
    const ex = Math.round(e.x);
    const ey = Math.round(e.y + squish);
    const eh = e.h - squish;

    ctx.fillStyle = world.stage.slimeColor;
    ctx.fillRect(ex + 2, ey, e.w - 4, 2);
    ctx.fillRect(ex + 1, ey + 2, e.w - 2, eh - 2);
    ctx.fillRect(ex, ey + 4, e.w, eh - 4);
    // Highlight
    ctx.fillStyle = "#FFFFFF";
    ctx.globalAlpha = 0.45;
    ctx.fillRect(ex + 3, ey + 2, 3, 2);
    ctx.globalAlpha = 1;
    // Eyes
    const eyeShift = e.vx > 0 ? 1 : -1;
    ctx.fillStyle = "#121520";
    ctx.fillRect(ex + 4 + eyeShift, ey + 5, 2, 3);
    ctx.fillRect(ex + 9 + eyeShift, ey + 5, 2, 3);
  }

  // 8. Hero Sprite (12x14 pixel adventurer)
  const p = world.player;
  const blinkSkip = p.invulnTimer > 0 && Math.floor(p.invulnTimer * 18) % 2 === 0;
  if (!blinkSkip) {
    const px = Math.round(p.x);
    const py = Math.round(p.y);
    const runFrame = p.onGround && Math.abs(p.vx) > 10 ? Math.floor(p.animTimer) % 2 : 0;

    // Trailing amber scarf
    ctx.fillStyle = "#FFB800";
    const scarfX = p.facing === 1 ? px - 3 : px + p.w;
    ctx.fillRect(scarfX, py + 6 + (runFrame ? 1 : 0), 3, 2);

    // Helmet / Head
    ctx.fillStyle = "#2CE8A2";
    ctx.fillRect(px + 2, py, 8, 3);
    ctx.fillStyle = "#F4F4F6";
    ctx.fillRect(px + 1, py + 3, 10, 4);
    // Visor
    ctx.fillStyle = "#121520";
    const visorX = p.facing === 1 ? px + 5 : px + 2;
    ctx.fillRect(visorX, py + 4, 5, 2);
    ctx.fillStyle = "#60A5FA";
    ctx.fillRect(visorX + (p.facing === 1 ? 2 : 1), py + 4, 2, 2);

    // Scarf collar + Body
    ctx.fillStyle = "#FFB800";
    ctx.fillRect(px + 1, py + 7, 10, 2);
    ctx.fillStyle = "#36415E";
    ctx.fillRect(px + 2, py + 9, 8, 3);

    // Legs (animated)
    ctx.fillStyle = "#F4F4F6";
    if (!p.onGround) {
      ctx.fillRect(px + 2, py + 11, 3, 3);
      ctx.fillRect(px + 7, py + 10, 3, 3);
    } else if (runFrame === 1) {
      ctx.fillRect(px + 1, py + 12, 3, 2);
      ctx.fillRect(px + 8, py + 12, 3, 2);
    } else {
      ctx.fillRect(px + 3, py + 12, 2, 2);
      ctx.fillRect(px + 7, py + 12, 2, 2);
    }
  }

  // 9. Particles
  for (const pt of world.particles) {
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
  }
  ctx.globalAlpha = 1;

  // 10. Floating Score Popups
  ctx.font = "bold 7px monospace";
  for (const t of world.texts) {
    ctx.globalAlpha = Math.min(1, t.life * 2);
    ctx.fillStyle = "#090B12";
    ctx.fillText(t.text, Math.round(t.x) + 1, Math.round(t.y) + 1);
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}
