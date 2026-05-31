import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Trophy, RefreshCw, Zap } from 'lucide-react';

interface SlangeMockProps {
  theme: 'cover' | 'klassisk' | 'bold' | 'premium';
}

const GRID_SIZE = 12;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Position = { x: number; y: number };

export default function SlangeMock({ theme }: SlangeMockProps) {
  // Game states
  const [snake, setSnake] = useState<Position[]>([
    { x: 3, y: 5 },
    { x: 2, y: 5 },
    { x: 1, y: 5 }
  ]);
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [apple, setApple] = useState<Position>({ x: 8, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(24);
  const [isGameOver, setIsGameOver] = useState(false);
  const [autopilot, setAutopilot] = useState(true); // Default autopilot screensaver mode
  const [isPlaying, setIsPlaying] = useState(true);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  // Generate random apple pos not on snake
  const generateNewApple = (currentSnake: Position[]) => {
    let newApple: Position;
    do {
      newApple = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (currentSnake.some((seg) => seg.x === newApple.x && seg.y === newApple.y));
    setApple(newApple);
  };

  // Keyboard handler for manual play
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameOver) return;
      
      let nextDir: Direction | null = null;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction !== 'DOWN') nextDir = 'UP';
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction !== 'UP') nextDir = 'DOWN';
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction !== 'RIGHT') nextDir = 'LEFT';
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction !== 'LEFT') nextDir = 'RIGHT';
          break;
      }

      if (nextDir) {
        e.preventDefault();
        setDirection(nextDir);
        setAutopilot(false); // Disable autopilot once player interacts
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  // Main Loop
  useEffect(() => {
    if (!isPlaying || isGameOver) {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      return;
    }

    const intervalSpeed = autopilot ? 180 : 130; // Slightly slower in screen-saver mode

    gameLoopRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        let currentDir = direction;

        // Auto path solver for Autopilot Screensaver
        if (autopilot) {
          // Greedy path toward apple, avoiding immediate self-collisions
          const neighbors: { dir: Direction; pos: Position }[] = [
            { dir: 'UP', pos: { x: head.x, y: (head.y - 1 + GRID_SIZE) % GRID_SIZE } },
            { dir: 'DOWN', pos: { x: head.x, y: (head.y + 1) % GRID_SIZE } },
            { dir: 'LEFT', pos: { x: (head.x - 1 + GRID_SIZE) % GRID_SIZE, y: head.y } },
            { dir: 'RIGHT', pos: { x: (head.x + 1) % GRID_SIZE, y: head.y } }
          ];

          // Filter out moves that crash into our own body (excluding tail which moves)
          const validNeighbors = neighbors.filter((n) => {
            return !prevSnake.slice(0, -1).some((seg) => seg.x === n.pos.x && seg.y === n.pos.y);
          });

          if (validNeighbors.length > 0) {
            // Sort by Manhattan distance to the apple
            validNeighbors.sort((a, b) => {
              const distA = Math.abs(a.pos.x - apple.x) + Math.abs(a.pos.y - apple.y);
              const distB = Math.abs(b.pos.x - apple.x) + Math.abs(b.pos.y - apple.y);
              return distA - distB;
            });

            // If the best move is not opposite of direction, we take it
            const chosen = validNeighbors[0];
            // Prevent 180 flips instantly
            const is180 = (chosen.dir === 'UP' && direction === 'DOWN') ||
                          (chosen.dir === 'DOWN' && direction === 'UP') ||
                          (chosen.dir === 'LEFT' && direction === 'RIGHT') ||
                          (chosen.dir === 'RIGHT' && direction === 'LEFT');

            if (!is180) {
              currentDir = chosen.dir;
              setDirection(chosen.dir);
            } else if (validNeighbors.length > 1) {
              currentDir = validNeighbors[1].dir;
              setDirection(validNeighbors[1].dir);
            }
          }
        }

        // Apply movement vector
        let nextHead = { ...head };
        switch (currentDir) {
          case 'UP': nextHead.y -= 1; break;
          case 'DOWN': nextHead.y += 1; break;
          case 'LEFT': nextHead.x -= 1; break;
          case 'RIGHT': nextHead.x += 1; break;
        }

        // Wrap around walls or crash? Let's use wrap-around borderless mode for smooth experience!
        nextHead.x = (nextHead.x + GRID_SIZE) % GRID_SIZE;
        nextHead.y = (nextHead.y + GRID_SIZE) % GRID_SIZE;

        // Check self crash
        if (prevSnake.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Check eating apple
        const nextSnake = [nextHead, ...prevSnake];
        if (nextHead.x === apple.x && nextHead.y === apple.y) {
          setScore((s) => {
            const nextS = s + 1;
            if (nextS > highScore) setHighScore(nextS);
            return nextS;
          });
          generateNewApple(nextSnake);
        } else {
          nextSnake.pop(); // Remove tail
        }

        return nextSnake;
      });
    }, intervalSpeed);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [direction, apple, isPlaying, isGameOver, autopilot]);

  const handleRestart = () => {
    setSnake([
      { x: 3, y: 5 },
      { x: 2, y: 5 },
      { x: 1, y: 5 }
    ]);
    setDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setAutopilot(true); // Restart with Screensaver on so it immediately moves
    setIsPlaying(true);
  };

  // Theme design configs
  const themeClasses = {
    cover: {
      container: 'bg-white border border-zinc-200 shadow-lg font-mono-dm text-zinc-950',
      cellEmpty: 'border-zinc-100/50',
      cellSnake: 'bg-zinc-900 rounded-[3px]',
      cellSnakeHead: 'bg-zinc-950 rounded-[4px] shadow-sm',
      cellApple: 'bg-zinc-400 rounded-full scale-90 shadow-sm animate-pulse',
      boardBg: 'bg-zinc-50 border-zinc-200',
      metricText: 'text-zinc-600 font-mono-dm text-xs',
      button: 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800'
    },
    klassisk: {
      container: 'bg-stone-50 border border-stone-200 shadow-sm font-sans-pj text-stone-900',
      cellEmpty: 'border-stone-200/40',
      cellSnake: 'bg-emerald-600 rounded-[4px]',
      cellSnakeHead: 'bg-emerald-700 rounded-[5px]',
      cellApple: 'bg-rose-600 rounded-full scale-90 my-auto shadow-sm',
      boardBg: 'bg-stone-100/80 border-stone-200',
      metricText: 'text-stone-600 text-xs font-semibold uppercase tracking-wider',
      button: 'bg-stone-200 hover:bg-stone-300 text-stone-800 rounded'
    },
    bold: {
      container: 'bg-[#121212] border-2 border-[#ff3c00]/30 shadow-2xl font-sans-bebas text-white',
      cellEmpty: 'border-zinc-800/60',
      cellSnake: 'bg-[#ff3c00] rounded-[2px] shadow-[0_0_8px_#ff3c00]',
      cellSnakeHead: 'bg-white rounded-[2px] shadow-[0_0_12px_rgba(255,255,255,0.7)]',
      cellApple: 'bg-amber-400 rounded-[2px] scale-95 shadow-[0_0_10px_#f59e0b] animate-bounce',
      boardBg: 'bg-black border-zinc-900',
      metricText: 'text-orange-500 font-sans-bebas text-lg tracking-widest',
      button: 'bg-zinc-800 hover:bg-zinc-700 text-white rounded-none border border-zinc-700'
    },
    premium: {
      container: 'bg-[#0f0f12] border border-[#c9a96e]/20 shadow-[-10px_10px_30px_rgba(0,0,0,0.5)] font-sans-pj text-[#f0ede8]',
      cellEmpty: 'border-[#c9a96e]/5',
      cellSnake: 'bg-[#c9a96e] rounded-full scale-95 shadow-[0_0_6px_rgba(201,169,110,0.3)]',
      cellSnakeHead: 'bg-white rounded-full',
      cellApple: 'bg-[#c9a96e] rounded-full scale-100 ring-2 ring-white/10 flex items-center justify-center',
      boardBg: 'bg-[#09090b] border-[#c9a96e]/10',
      metricText: 'text-[#c9a96e] text-xs font-serif-garamond tracking-wider italic',
      button: 'bg-[#141419]/80 border border-[#c9a96e]/20 hover:bg-[#c9a96e]/10 text-white rounded-md'
    }
  };

  const style = themeClasses[theme];

  return (
    <div className={`p-4 md:p-6 rounded-xl flex flex-col justify-between h-full select-none ${style.container}`}>
      {/* Title bar with controls */}
      <div className="flex justify-between items-center mb-4">
        <span className={`text-sm tracking-wider uppercase font-semibold ${
          theme === 'bold' ? 'text-white' : theme === 'premium' ? 'text-[#c9a96e]' : 'text-zinc-800'
        }`}>
          Slange Arkade
        </span>
        <div className="flex items-center gap-2">
          {/* Autopilot Badge */}
          <button
            onClick={() => setAutopilot((a) => !a)}
            className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest flex items-center gap-1.5 cursor-pointer transition-all ${
              autopilot 
                ? 'bg-orange-500/10 text-orange-400 hover:bg-orange-500/20' 
                : 'bg-zinc-500/10 text-zinc-400 hover:bg-zinc-500/20'
            }`}
            title="Skru autopilot av/på"
          >
            <Zap className={`w-3 h-3 ${autopilot ? 'fill-orange-400 stroke-orange-400' : 'stroke-zinc-400'}`} />
            {autopilot ? 'Autopilot' : 'Manuell'}
          </button>
        </div>
      </div>

      {/* Grid Canvas Board */}
      <div 
        className={`aspect-square max-w-[210px] w-full mx-auto grid rounded-lg overflow-hidden border p-1 my-auto transition-all duration-300 ${style.boardBg}`}
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID_SIZE }).map((_, y) => 
          Array.from({ length: GRID_SIZE }).map((_, x) => {
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.slice(1).some((segment) => segment.x === x && segment.y === y);
            const isApple = apple.x === x && apple.y === y;

            return (
              <div 
                key={`${x}-${y}`} 
                className={`aspect-square w-full border border-dotted flex items-center justify-center ${style.cellEmpty}`}
              >
                {isHead && (
                  <motion.div 
                    layoutId="snake-head"
                    className={`w-[85%] h-[85%] ${style.cellSnakeHead}`} 
                  />
                )}
                {isBody && (
                  <div className={`w-[75%] h-[75%] ${style.cellSnake}`} />
                )}
                {isApple && (
                  <motion.div 
                    layoutId="apple"
                    animate={{ scale: [0.9, 1.1, 0.9] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className={`w-[75%] h-[75%] ${style.cellApple}`} 
                  >
                    {theme === 'premium' && <span className="text-[5px] text-[#0c0c0e] font-black">👑</span>}
                  </motion.div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Stats Panel */}
      <div className="mt-4 flex justify-between items-center px-2 py-1.5 border-t border-b border-dashed border-zinc-200/15">
        <span className={style.metricText}>
          Score: <strong className="font-bold">{score}</strong>
        </span>
        <span className={style.metricText}>
          Record: <strong className="font-bold">{highScore}</strong>
        </span>
      </div>

      {/* Overlay controls or Action row */}
      <div className="mt-4 flex gap-1.5 justify-center items-center">
        {isGameOver ? (
          <button 
            onClick={handleRestart}
            className={`w-full py-2 flex items-center justify-center gap-1.5 text-xxs tracking-wider uppercase font-bold cursor-pointer ${style.button}`}
          >
            <RefreshCw className="w-3 h-3" /> Spill Igjen
          </button>
        ) : (
          <div className="flex gap-2 w-full justify-between items-center text-[10px] text-zinc-400 font-mono-dm leading-none">
            {autopilot ? (
              <p className="text-center w-full italic opacity-75">
                Autopilot kjører... Trykk piltaster eller WASD for å ta kontroll!
              </p>
            ) : (
              <div className="space-y-1 w-full flex flex-col items-center">
                <span className="font-semibold text-xxs uppercase tracking-wider text-center">Bruk WASD- / piltaster</span>
                {/* Mobile Virtual Directions Pad */}
                <div className="flex gap-1 mt-1 justify-center">
                  <button onClick={() => { if (direction !== 'RIGHT') { setDirection('LEFT'); setAutopilot(false); } }} className="px-2 py-1 bg-zinc-200/20 text-xxs hover:bg-zinc-200/50 active:bg-zinc-200 cursor-pointer rounded">V</button>
                  <div className="flex flex-col gap-1">
                    <button onClick={() => { if (direction !== 'DOWN') { setDirection('UP'); setAutopilot(false); } }} className="px-2 py-1 bg-zinc-200/20 text-xxs hover:bg-zinc-200/50 active:bg-zinc-200 cursor-pointer rounded">▲</button>
                    <button onClick={() => { if (direction !== 'UP') { setDirection('DOWN'); setAutopilot(false); } }} className="px-2 py-1 bg-zinc-200/20 text-xxs hover:bg-zinc-200/50 active:bg-zinc-200 cursor-pointer rounded">▼</button>
                  </div>
                  <button onClick={() => { if (direction !== 'LEFT') { setDirection('RIGHT'); setAutopilot(false); } }} className="px-2 py-1 bg-zinc-200/20 text-xxs hover:bg-zinc-200/50 active:bg-zinc-200 cursor-pointer rounded">H</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
