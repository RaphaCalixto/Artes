'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Gamepad2, Heart, RotateCcw, RotateCw } from 'lucide-react';

type ClassicGameId = 'pong' | 'tetris' | 'pacman';

const TETRIS_SHAPES = [
  [[1, 1, 1, 1]],
  [[1, 1], [1, 1]],
  [[0, 1, 0], [1, 1, 1]],
  [[1, 0, 0], [1, 1, 1]],
  [[0, 0, 1], [1, 1, 1]],
  [[1, 1, 0], [0, 1, 1]],
  [[0, 1, 1], [1, 1, 0]],
];
const TETRIS_COLORS = ['#D94E28', '#B58428', '#1E5A7A', '#2F6B55', '#B8426B', '#34597A', '#8F3D3D'];

const PACMAN_MAZE = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,0,0,0,0,0,1,1,0,1],
  [1,0,0,0,0,1,1,1,0,0,0,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,0,0,0,1,0,1,0,1,0,0,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
];

function drawClassicGhost(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  dx: number,
  dy: number
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  // Top dome
  ctx.arc(cx, cy - r * 0.12, r * 0.88, Math.PI, 0, false);
  // Right edge down
  ctx.lineTo(cx + r * 0.88, cy + r * 0.82);
  // Scalloped 3-wave bottom skirt
  const waveY = cy + r * 0.82;
  const wavePeak = cy + r * 0.56;
  ctx.lineTo(cx + r * 0.58, wavePeak);
  ctx.lineTo(cx + r * 0.28, waveY);
  ctx.lineTo(cx, wavePeak);
  ctx.lineTo(cx - r * 0.28, waveY);
  ctx.lineTo(cx - r * 0.58, wavePeak);
  ctx.lineTo(cx - r * 0.88, waveY);
  ctx.closePath();
  ctx.fill();

  // White sclera eyes
  const eyeOffsetX = r * 0.34;
  const eyeY = cy - r * 0.14;
  const eyeR = r * 0.25;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx - eyeOffsetX, eyeY, eyeR, 0, Math.PI * 2);
  ctx.arc(cx + eyeOffsetX, eyeY, eyeR, 0, Math.PI * 2);
  ctx.fill();

  // Directional pupils
  const px = dx * r * 0.1;
  const py = dy * r * 0.1;
  ctx.fillStyle = '#14388C';
  ctx.beginPath();
  ctx.arc(cx - eyeOffsetX + px, eyeY + py, eyeR * 0.52, 0, Math.PI * 2);
  ctx.arc(cx + eyeOffsetX + px, eyeY + py, eyeR * 0.52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function RetroArcadeGames() {
  const [game, setGame] = useState<ClassicGameId>('pong');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const [statusText, setStatusText] = useState('Mova o mouse ou use ↑ / ↓ para rebater');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeGameRef = useRef<ClassicGameId>('pong');
  const actionQueueRef = useRef<string[]>([]);

  const pushAction = useCallback((act: string) => {
    actionQueueRef.current.push(act);
  }, []);

  const handleRestart = () => {
    setScore(0);
    setLives(3);
    setGameOver(false);
    setResetTick((t) => t + 1);
  };

  useEffect(() => {
    activeGameRef.current = game;
    actionQueueRef.current = [];
  }, [game]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    let raf = 0;
    let ended = false;

    // --- PONG STATE (snappy arcade speed) ---
    let pY = H / 2 - 34;
    let aiY = H / 2 - 34;
    let bx = W / 2;
    let by = H / 2;
    let vx = 3.9;
    let vy = 2.75;
    let pongScore = 0;
    let pongLives = 3;
    let pongPauseMs = 380;

    // --- TETRIS STATE ---
    const COLS = 10;
    const ROWS = 14;
    const CELL = 20;
    const OFFSET_X = (W - COLS * CELL) / 2;
    const OFFSET_Y = (H - ROWS * CELL) / 2;
    const board: number[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    let curIdx = 2;
    let curShape = TETRIS_SHAPES[curIdx].map((r) => [...r]);
    let curX = 3;
    let curY = 0;
    let tetrisScore = 0;
    let tetrisLives = 3;
    let dropTimer = 0;

    const collides = (shape: number[][], nx: number, ny: number) =>
      shape.some((row, ry) =>
        row.some((v, rx) => {
          if (!v) return false;
          const x = nx + rx;
          const y = ny + ry;
          return x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x] !== 0);
        })
      );

    const mergePiece = () => {
      curShape.forEach((row, ry) =>
        row.forEach((v, rx) => {
          if (v && curY + ry >= 0 && curY + ry < ROWS) {
            board[curY + ry][curX + rx] = curIdx + 1;
          }
        })
      );
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((c) => c !== 0)) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(0));
          tetrisScore += 100;
          setScore(tetrisScore);
          r++;
        }
      }
      curIdx = Math.floor(Math.random() * TETRIS_SHAPES.length);
      curShape = TETRIS_SHAPES[curIdx].map((r) => [...r]);
      curX = 3;
      curY = 0;
      if (collides(curShape, curX, curY)) {
        tetrisLives -= 1;
        setLives(tetrisLives);
        for (let r = 0; r < ROWS; r++) board[r].fill(0);
        if (tetrisLives <= 0) {
          ended = true;
          setGameOver(true);
        }
      }
    };

    // --- PACMAN STATE ---
    const PCELL = 28;
    const POX = (W - PACMAN_MAZE[0].length * PCELL) / 2;
    const POY = (H - PACMAN_MAZE.length * PCELL) / 2;
    let pacX = 1;
    let pacY = 1;
    let pacDir: [number, number] = [1, 0];
    let wantedDir: [number, number] = [1, 0];
    let pacScore = 0;
    let pacLives = 3;
    let pacTick = 0;
    let mouthClock = 0;
    const pellets = new Set<string>();
    PACMAN_MAZE.forEach((row, y) =>
      row.forEach((cell, x) => {
        if (cell === 0 && !(x === 1 && y === 1)) pellets.add(`${x},${y}`);
      })
    );
    const ghosts = [
      { x: 11, y: 1, dx: -1, dy: 0, color: '#EF4444' }, // Blinky red
      { x: 11, y: 7, dx: 0, dy: -1, color: '#F472B6' }, // Pinky pink
      { x: 6, y: 5, dx: 1, dy: 0, color: '#22D3EE' },   // Inky cyan
    ];

    const resetInit = () => {
      setScore(0);
      setLives(3);
      setGameOver(false);
      setStatusText(
        game === 'pong'
          ? 'Mova o mouse na área preta ou use ↑ / ↓ para rebater'
          : game === 'tetris'
            ? 'Use ← → ↓ e ↑ para girar as peças'
            : 'Use ↑ ↓ ← → para virar o Pac-Man e fugir dos fantasmas'
      );
    };
    const initTimer = window.setTimeout(resetInit, 0);

    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(40, now - lastTime);
      lastTime = now;
      mouthClock += dt * 0.012;

      ctx.fillStyle = '#12151A';
      ctx.fillRect(0, 0, W, H);

      if (ended) {
        ctx.fillStyle = 'rgba(18, 21, 26, 0.85)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#FAF6EE';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', W / 2, H / 2 - 8);
        ctx.font = '13px monospace';
        ctx.fillStyle = '#F5D08A';
        ctx.fillText('Clique em Reiniciar ao lado', W / 2, H / 2 + 20);
        return;
      }

      if (game === 'pong') {
        while (actionQueueRef.current.length) {
          const act = actionQueueRef.current.shift();
          if (act === 'up') pY = Math.max(10, pY - 24);
          if (act === 'down') pY = Math.min(H - 78, pY + 24);
        }

        if (pongPauseMs > 0) {
          pongPauseMs -= dt;
        } else {
          bx += vx * (dt / 16.6);
          by += vy * (dt / 16.6);
        }

        if (by <= 9) {
          by = 9;
          vy = Math.abs(vy);
        } else if (by >= H - 9) {
          by = H - 9;
          vy = -Math.abs(vy);
        }

        // Player paddle collision
        if (bx <= 26 && bx >= 12 && by >= pY - 4 && by <= pY + 72 && vx < 0) {
          const relHit = (by - (pY + 34)) / 34;
          vx = Math.min(6.4, Math.abs(vx) * 1.07);
          vy = relHit * 4.4;
          pongScore += 10;
          setScore(pongScore);
        }

        // AI paddle (responsive yet beatable!)
        aiY += (by - (aiY + 34)) * 0.082;
        aiY = Math.max(10, Math.min(H - 78, aiY));

        if (bx >= W - 26 && bx <= W - 12 && by >= aiY - 4 && by <= aiY + 72 && vx > 0) {
          const relHit = (by - (aiY + 34)) / 34;
          vx = -Math.min(6.4, Math.abs(vx) * 1.05);
          vy = relHit * 4.1;
        }

        // Miss left -> lose 1 heart; miss right -> bonus points
        if (bx < -8) {
          pongLives -= 1;
          setLives(pongLives);
          bx = W / 2;
          by = H / 2;
          vx = 3.9;
          vy = (Math.random() > 0.5 ? 1 : -1) * 2.75;
          pongPauseMs = 400;
          if (pongLives <= 0) {
            ended = true;
            setGameOver(true);
          }
        } else if (bx > W + 8) {
          pongScore += 50;
          setScore(pongScore);
          bx = W / 2;
          by = H / 2;
          vx = -3.9;
          vy = (Math.random() > 0.5 ? 1 : -1) * 2.75;
          pongPauseMs = 400;
        }

        ctx.strokeStyle = 'rgba(250,246,238,0.16)';
        ctx.setLineDash([6, 8]);
        ctx.beginPath();
        ctx.moveTo(W / 2, 0);
        ctx.lineTo(W / 2, H);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#4ADE80';
        ctx.fillRect(14, pY, 10, 68);
        ctx.fillStyle = '#F5D08A';
        ctx.fillRect(W - 24, aiY, 10, 68);
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FAF6EE';
        ctx.fill();
      } else if (game === 'tetris') {
        while (actionQueueRef.current.length) {
          const act = actionQueueRef.current.shift();
          if (act === 'left' && !collides(curShape, curX - 1, curY)) curX--;
          if (act === 'right' && !collides(curShape, curX + 1, curY)) curX++;
          if (act === 'down' && !collides(curShape, curX, curY + 1)) curY++;
          if (act === 'up') {
            const rot = curShape[0].map((_, idx) => curShape.map((r) => r[idx]).reverse());
            if (!collides(rot, curX, curY)) curShape = rot;
          }
        }
        dropTimer += dt;
        if (dropTimer > 450) {
          dropTimer = 0;
          if (!collides(curShape, curX, curY + 1)) curY++;
          else mergePiece();
        }

        ctx.strokeStyle = 'rgba(250,246,238,0.12)';
        ctx.strokeRect(OFFSET_X, OFFSET_Y, COLS * CELL, ROWS * CELL);

        board.forEach((row, ry) =>
          row.forEach((val, rx) => {
            if (val) {
              ctx.fillStyle = TETRIS_COLORS[(val - 1) % TETRIS_COLORS.length];
              ctx.fillRect(OFFSET_X + rx * CELL + 1, OFFSET_Y + ry * CELL + 1, CELL - 2, CELL - 2);
            }
          })
        );

        curShape.forEach((row, ry) =>
          row.forEach((val, rx) => {
            if (val) {
              ctx.fillStyle = TETRIS_COLORS[curIdx % TETRIS_COLORS.length];
              ctx.fillRect(
                OFFSET_X + (curX + rx) * CELL + 1,
                OFFSET_Y + (curY + ry) * CELL + 1,
                CELL - 2,
                CELL - 2
              );
            }
          })
        );
      } else if (game === 'pacman') {
        while (actionQueueRef.current.length) {
          const act = actionQueueRef.current.shift();
          if (act === 'up') wantedDir = [0, -1];
          if (act === 'down') wantedDir = [0, 1];
          if (act === 'left') wantedDir = [-1, 0];
          if (act === 'right') wantedDir = [1, 0];
        }
        pacTick += dt;
        if (pacTick > 185) {
          pacTick = 0;
          // Turn into wanted direction as soon as corridor is clear
          if (PACMAN_MAZE[pacY + wantedDir[1]]?.[pacX + wantedDir[0]] === 0) {
            pacDir = wantedDir;
          } else {
            // Even if blocked by wall, visually face the direction the player pressed!
            pacDir = wantedDir;
          }

          const nx = pacX + pacDir[0];
          const ny = pacY + pacDir[1];
          if (PACMAN_MAZE[ny]?.[nx] === 0) {
            pacX = nx;
            pacY = ny;
            const key = `${pacX},${pacY}`;
            if (pellets.has(key)) {
              pellets.delete(key);
              pacScore += 10;
              setScore(pacScore);
            }
          }

          ghosts.forEach((g) => {
            const dirs: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            const valid = dirs.filter(([dx, dy]) => PACMAN_MAZE[g.y + dy]?.[g.x + dx] === 0);
            const keepGoing = PACMAN_MAZE[g.y + g.dy]?.[g.x + g.dx] === 0 && Math.random() > 0.22;
            if (keepGoing) {
              g.x += g.dx;
              g.y += g.dy;
            } else if (valid.length) {
              const pick = valid[Math.floor(Math.random() * valid.length)];
              g.dx = pick[0];
              g.dy = pick[1];
              g.x += g.dx;
              g.y += g.dy;
            }

            if (g.x === pacX && g.y === pacY) {
              pacLives -= 1;
              setLives(pacLives);
              pacX = 1;
              pacY = 1;
              pacDir = [1, 0];
              wantedDir = [1, 0];
              if (pacLives <= 0) {
                ended = true;
                setGameOver(true);
              }
            }
          });

          if (pellets.size === 0) {
            pacScore += 150;
            setScore(pacScore);
            PACMAN_MAZE.forEach((row, y) =>
              row.forEach((cell, x) => {
                if (cell === 0 && !(x === 1 && y === 1)) pellets.add(`${x},${y}`);
              })
            );
          }
        }

        // Draw maze & pellets
        PACMAN_MAZE.forEach((row, y) =>
          row.forEach((cell, x) => {
            if (cell === 1) {
              ctx.fillStyle = '#1E5A7A';
              ctx.fillRect(POX + x * PCELL + 2, POY + y * PCELL + 2, PCELL - 4, PCELL - 4);
            } else if (pellets.has(`${x},${y}`)) {
              ctx.fillStyle = '#FAF6EE';
              ctx.beginPath();
              ctx.arc(POX + x * PCELL + PCELL / 2, POY + y * PCELL + PCELL / 2, 3, 0, Math.PI * 2);
              ctx.fill();
            }
          })
        );

        // Draw Pac-Man rotated in exact movement direction!
        const angle = Math.atan2(pacDir[1], pacDir[0]);
        const mouthOpen = 0.14 + Math.abs(Math.sin(mouthClock)) * 0.28;
        const pcx = POX + pacX * PCELL + PCELL / 2;
        const pcy = POY + pacY * PCELL + PCELL / 2;
        ctx.save();
        ctx.translate(pcx, pcy);
        ctx.rotate(angle);
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(0, 0, 10.5, mouthOpen, Math.PI * 2 - mouthOpen);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Draw authentic Ghosts with scalloped skirt & directional eyes!
        ghosts.forEach((g) => {
          const gcx = POX + g.x * PCELL + PCELL / 2;
          const gcy = POY + g.y * PCELL + PCELL / 2;
          drawClassicGhost(ctx, gcx, gcy, 10.5, g.color, g.dx, g.dy);
        });
      }

      raf = window.requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (activeGameRef.current !== 'pong') return;
      const rect = canvas.getBoundingClientRect();
      const relY = ((e.clientY - rect.top) / rect.height) * H;
      pY = Math.max(10, Math.min(H - 78, relY - 34));
    };

    canvas.addEventListener('mousemove', onMouseMove);
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(initTimer);
      window.cancelAnimationFrame(raf);
      canvas.removeEventListener('mousemove', onMouseMove);
    };
  }, [game, resetTick]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, string> = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
      w: 'up',
      s: 'down',
      a: 'left',
      d: 'right',
    };
    const act = map[e.key];
    if (act) {
      e.preventDefault();
      pushAction(act);
    }
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="ars-paper-card rounded-3xl p-4 md:p-6 space-y-4 focus:outline-none focus:ring-2 focus:ring-[#2F6B55]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-[#2F6B55] text-[#FAF6EE] flex items-center justify-center">
            <Gamepad2 className="w-4 h-4" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2F6B55]">
              Arcade Clássico Jogável // HTML5 Canvas
            </p>
            <h3 className="font-display font-bold text-lg md:text-xl text-[#1A1715]">
              Jogue os Clássicos Direto na Página
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'pong', label: 'Pong (1972)' },
              { id: 'tetris', label: 'Tetris (1984)' },
              { id: 'pacman', label: 'Pac-Man (1980)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setGame(item.id);
                setResetTick((t) => t + 1);
              }}
              className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                game === item.id
                  ? 'bg-[#2F6B55] text-[#FAF6EE]'
                  : 'bg-white/85 border border-[#1A1715]/12 text-[#5A524B] hover:text-[#1A1715]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* True 420x300 aspect ratio prevents oval/stretched sprites */}
        <div className="lg:col-span-8 flex justify-center">
          <div className="w-full max-w-[520px] aspect-[420/300] rounded-2xl overflow-hidden border-2 border-[#1A1715] bg-[#12151A] shadow-xl">
            <canvas
              ref={canvasRef}
              width={420}
              height={300}
              className="w-full h-full block cursor-crosshair"
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          {/* Score & Hearts Lives HUD */}
          <div className="rounded-2xl bg-white/85 border border-[#1A1715]/12 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
                Pontuação
              </span>
              <span className="font-display font-extrabold text-3xl text-[#2F6B55] tabular-nums">
                {String(score).padStart(4, '0')}
              </span>
            </div>

            <div className="pt-2 border-t border-[#1A1715]/10 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A524B]">
                Vidas
              </span>
              <div className="flex items-center gap-1.5" aria-label={`${lives} vidas restantes`}>
                {[0, 1, 2].map((idx) => (
                  <Heart
                    key={idx}
                    className={`w-5 h-5 transition-all ${
                      idx < lives
                        ? 'fill-[#D94E28] text-[#D94E28] scale-100'
                        : 'text-[#1A1715]/20 scale-90'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-[#5A524B] leading-relaxed">{statusText}</p>
            <button
              type="button"
              onClick={handleRestart}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                gameOver
                  ? 'bg-[#D94E28] text-[#FAF6EE]'
                  : 'bg-white/85 border border-[#1A1715]/15 text-[#1A1715] hover:bg-[#1A1715] hover:text-[#FAF6EE]'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reiniciar</span>
            </button>
          </div>

          {/* Touch & Mouse Arcade D-Pad */}
          <div className="grid grid-cols-3 gap-2 max-w-[180px] mx-auto pt-1">
            <div />
            <button
              type="button"
              onClick={() => pushAction('up')}
              aria-label={game === 'tetris' ? 'Girar peça' : 'Mover para cima'}
              className="h-11 rounded-xl bg-[#1A1715] text-[#FAF6EE] hover:bg-[#2F6B55] flex items-center justify-center cursor-pointer"
            >
              {game === 'tetris' ? <RotateCw className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
            </button>
            <div />
            <button
              type="button"
              onClick={() => pushAction('left')}
              aria-label="Mover para esquerda"
              className="h-11 rounded-xl bg-[#1A1715] text-[#FAF6EE] hover:bg-[#2F6B55] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => pushAction('down')}
              aria-label="Mover para baixo"
              className="h-11 rounded-xl bg-[#1A1715] text-[#FAF6EE] hover:bg-[#2F6B55] flex items-center justify-center cursor-pointer"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => pushAction('right')}
              aria-label="Mover para direita"
              className="h-11 rounded-xl bg-[#1A1715] text-[#FAF6EE] hover:bg-[#2F6B55] flex items-center justify-center cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
