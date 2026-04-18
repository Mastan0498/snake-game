import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIR = { x: 0, y: -1 };

export function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [dir, setDir] = useState(INITIAL_DIR);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  
  const lastProcessedDir = useRef(INITIAL_DIR);

  const generateFood = useCallback((currentSnake: {x:number, y:number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const initGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIR);
    lastProcessedDir.current = INITIAL_DIR;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling when using arrow keys or space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      
      if (!isStarted || gameOver) {
        if (e.key === 'Enter' || e.key === ' ') initGame();
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (lastProcessedDir.current.y === 1) return;
          setDir({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (lastProcessedDir.current.y === -1) return;
          setDir({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (lastProcessedDir.current.x === 1) return;
          setDir({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (lastProcessedDir.current.x === -1) return;
          setDir({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStarted, gameOver, generateFood]);

  useEffect(() => {
    if (!isStarted || gameOver) return;

    const tick = () => {
      lastProcessedDir.current = dir;
      
      setSnake(prev => {
        const head = prev[0];
        const newHead = { x: head.x + dir.x, y: head.y + dir.y };

        // Wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Consume payload
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(60, 150 - Math.floor(score / 20) * 10);
    const intervalId = setInterval(tick, speed);
    return () => clearInterval(intervalId);
  }, [dir, food, gameOver, isStarted, generateFood, score]);

  return (
    <div className="flex flex-col items-center w-full max-w-[580px] h-full justify-center px-4">
      {/* Score/Stats displayed above the Game Grid */}
      <div className="w-full flex gap-4 md:gap-[15px] mb-[15px]">
        <div className="flex-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-[8px] p-3 md:p-[15px]">
           <div className="text-[0.6rem] md:text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">Current Score</div>
           <div className="text-[1.4rem] md:text-[1.8rem] font-[800] font-mono text-[var(--color-neon-cyan)] leading-none">
             {score}
           </div>
        </div>
        <div className="flex-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-[8px] p-3 md:p-[15px]">
           <div className="text-[0.6rem] md:text-[0.7rem] font-bold text-[var(--color-text-dim)] uppercase tracking-[1px] mb-[5px]">Snake Length</div>
           <div className="text-[1.4rem] md:text-[1.8rem] font-[800] font-mono text-[var(--color-neon-cyan)] leading-none">
             {snake.length}
           </div>
        </div>
      </div>

      {/* Game Grid Container */}
      <div className="bg-[#000] border-[2px] border-[var(--color-neon-cyan)] rounded-[4px] relative shadow-[0_0_30px_rgba(0,243,255,0.1)] w-full aspect-square md:max-h-[580px] overflow-hidden">
        <div 
          className="grid w-full h-full" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            let cellClass = "";
            if (isHead || isBody) cellClass = "snake-cell w-[90%] h-[90%]";
            else if (isFood) cellClass = "food-cell w-[80%] h-[80%]";

            return (
              <div key={i} className="w-full h-full flex items-center justify-center">
                {cellClass && <div className={cellClass} />}
              </div>
            );
          })}
        </div>

        {!isStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20 text-center p-4 backdrop-blur-sm">
             <button 
               onClick={initGame} 
               className="bg-[var(--color-bg-surface)] border-[2px] border-[var(--color-neon-cyan)] px-[24px] py-[12px] text-[var(--color-neon-cyan)] hover:bg-[var(--color-neon-cyan)] hover:text-black transition-colors rounded-[4px] uppercase tracking-[2px] font-bold"
             >
               Initialize Game
             </button>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 text-center p-4 backdrop-blur-sm">
             <div className="text-[2.5rem] mb-[5px] text-[var(--color-neon-pink)] font-bold tracking-[2px] uppercase">Game Over</div>
             <div className="text-[var(--color-neon-cyan)] font-mono text-[1.2rem] mb-[25px]">Final Score: {score}</div>
             <button 
               onClick={initGame} 
               className="bg-[var(--color-bg-surface)] border-[2px] border-[var(--color-neon-pink)] px-[24px] py-[12px] text-[var(--color-neon-pink)] hover:bg-[var(--color-neon-pink)] hover:text-black transition-colors rounded-[4px] uppercase tracking-[2px] font-bold"
             >
               Play Again
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
