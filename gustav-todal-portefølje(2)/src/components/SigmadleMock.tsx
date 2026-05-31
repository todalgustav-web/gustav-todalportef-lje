import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

interface SigmadleMockProps {
  theme: 'cover' | 'klassisk' | 'bold' | 'premium';
}

export default function SigmadleMock({ theme }: SigmadleMockProps) {
  const secretWord = 'SIGMA';
  const maxGuesses = 5;
  const wordLength = 5;

  const [guesses, setGuesses] = useState<string[]>([
    'TODAL', // T: Gray, O: Gray, D: Gray, A: Yellow, L: Gray
    'GLIEN'  // G: Yellow, L: Gray, I: Yellow, E: Gray, N: Gray
  ]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasWon, setHasWon] = useState(false);
  const [shakeRow, setShakeRow] = useState(false);

  // Restart clean
  const handleReset = () => {
    setGuesses(['TODAL', 'GLIEN']);
    setCurrentGuess('');
    setIsPlaying(true);
    setHasWon(false);
  };

  const handleKeyPress = (letter: string) => {
    if (!isPlaying) return;
    if (currentGuess.length < wordLength) {
      setCurrentGuess((prev) => (prev + letter).toUpperCase());
    }
  };

  const handleDelete = () => {
    if (!isPlaying) return;
    setCurrentGuess((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (!isPlaying) return;
    if (currentGuess.length !== wordLength) {
      setShakeRow(true);
      setTimeout(() => setShakeRow(false), 500);
      return;
    }

    const nextGuesses = [...guesses, currentGuess];
    setGuesses(nextGuesses);
    
    if (currentGuess === secretWord) {
      setHasWon(true);
      setIsPlaying(false);
    } else if (nextGuesses.length >= maxGuesses) {
      setIsPlaying(false);
    }
    setCurrentGuess('');
  };

  // Keyboard layout config
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'DEL']
  ];

  // Helper to determine letter state color
  const getLetterState = (char: string, index: number, word: string) => {
    if (secretWord[index] === char) return 'correct';
    if (secretWord.includes(char)) return 'present';
    return 'absent';
  };

  // Dynamic theme configurations for the game board
  const themeClasses = {
    cover: {
      card: 'bg-white border border-zinc-200 shadow-lg font-mono-dm',
      tile: {
        correct: 'bg-zinc-900 border-zinc-900 text-white font-semibold',
        present: 'bg-zinc-400 border-zinc-400 text-white',
        absent: 'bg-zinc-100 border-zinc-200 text-zinc-400',
        empty: 'border-zinc-200 text-zinc-950',
        active: 'border-zinc-800 text-zinc-950 scale-102 ring-1 ring-zinc-100'
      },
      key: 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs active:bg-zinc-300',
      actionBtn: 'bg-zinc-900 text-white hover:bg-zinc-800 active:bg-black',
      headerText: 'text-zinc-950 font-serif-garamond font-medium italic text-lg'
    },
    klassisk: {
      card: 'bg-stone-50 border border-stone-200 shadow-sm font-sans-pj',
      tile: {
        correct: 'bg-emerald-700 border-emerald-700 text-white font-medium',
        present: 'bg-amber-600 border-amber-600 text-white',
        absent: 'bg-stone-200 border-stone-300 text-stone-400',
        empty: 'border-stone-300 text-stone-900',
        active: 'border-stone-800 text-stone-900 scale-102'
      },
      key: 'bg-stone-200/70 hover:bg-stone-200 text-stone-800 font-medium active:bg-stone-300',
      actionBtn: 'bg-stone-900 text-white hover:bg-stone-800',
      headerText: 'text-stone-900 font-serif-garamond text-base tracking-wide uppercase'
    },
    bold: {
      card: 'bg-[#121212] border-2 border-[#ff3c00]/30 shadow-2xl font-sans-bebas',
      tile: {
        correct: 'bg-[#ff3c00] border-[#ff3c00] text-white font-black text-xl tracking-wider',
        present: 'bg-zinc-700 border-zinc-600 text-white text-xl',
        absent: 'bg-zinc-900 border-zinc-800 text-zinc-600 text-xl',
        empty: 'border-zinc-700 text-zinc-300 text-xl',
        active: 'border-[#ff3c00] text-white scale-105 ring-1 ring-[#ff3c00]'
      },
      key: 'bg-zinc-800 hover:bg-zinc-700 text-white font-black text-lg active:bg-zinc-600',
      actionBtn: 'bg-[#ff3c00] text-white hover:bg-[#cc3000] active:scale-95 transition-transform duration-100 font-black tracking-wider text-base rounded-none',
      headerText: 'text-[#ff3c00] font-sans-bebas text-2xl tracking-widest'
    },
    premium: {
      card: 'bg-[#0f0f12] border border-[#c9a96e]/20 shadow-[-10px_10px_30px_rgba(0,0,0,0.5)] font-sans-pj',
      tile: {
        correct: 'bg-[#c9a96e] border-[#c9a96e] text-[#0c0c0e] font-semibold',
        present: 'bg-[#c9a96e]/30 border-[#c9a96e]/50 text-[#c9a96e]',
        absent: 'bg-[#181820] border-[#252530] text-[#555]/80',
        empty: 'border-[#c9a96e]/15 text-[#f0ede8]/90',
        active: 'border-[#c9a96e] text-[#f0ede8] scale-102 shadow-[0_0_10px_rgba(201,169,110,0.15)]'
      },
      key: 'bg-[#141419]/80 border border-[#c9a96e]/10 hover:bg-[#c9a96e]/10 text-[#f0ede8]/80 hover:text-white',
      actionBtn: 'bg-transparent border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e]/15 font-serif-garamond font-semibold tracking-wide',
      headerText: 'text-[#c9a96e] font-serif-garamond text-lg italic tracking-wider'
    }
  };

  const style = themeClasses[theme];

  return (
    <div className={`p-4 md:p-6 rounded-xl transition-all duration-300 flex flex-col justify-between h-full ${style.card}`}>
      {/* Mini Title bar with state badge */}
      <div className="flex justify-between items-center mb-4">
        <span className={style.headerText}>Sigmadle Sandbox</span>
        <div className="flex items-center gap-2">
          {!isPlaying && (
            <button
              onClick={handleReset}
              className={`p-1.5 rounded-full transition-transform hover:rotate-180 duration-500 cursor-pointer`}
              title="Prøv igjen"
            >
              <RotateCcw className={`w-4 h-4 ${theme === 'bold' ? 'text-[#ff3c00]' : theme === 'premium' ? 'text-[#c9a96e]' : 'text-zinc-500'}`} />
            </button>
          )}
          <span className={`text-[10px] uppercase font-semibold py-0.5 px-2 rounded-full tracking-wider ${
            hasWon 
              ? 'bg-emerald-500/10 text-emerald-500' 
              : !isPlaying 
                ? 'bg-red-500/10 text-red-500' 
                : 'bg-blue-500/10 text-blue-500'
          }`}>
            {hasWon ? 'Løst!' : !isPlaying ? 'Fullført' : 'Spiller'}
          </span>
        </div>
      </div>

      {/* Grid container */}
      <div className={`flex flex-col gap-1.5 max-w-[210px] mx-auto w-full my-auto ${shakeRow ? 'animate-bounce' : ''}`}>
        {Array.from({ length: maxGuesses }).map((_, rowIndex) => {
          const guess = guesses[rowIndex];
          const isActive = rowIndex === guesses.length;

          return (
            <div key={rowIndex} className="flex gap-1.5 justify-center">
              {Array.from({ length: wordLength }).map((_, letterIndex) => {
                let char = '';
                let status: 'empty' | 'active' | 'correct' | 'present' | 'absent' = 'empty';

                if (guess) {
                  char = guess[letterIndex];
                  const stateVal = getLetterState(char, letterIndex, guess);
                  if (stateVal === 'correct') status = 'correct';
                  else if (stateVal === 'present') status = 'present';
                  else status = 'absent';
                } else if (isActive) {
                  char = currentGuess[letterIndex] || '';
                  status = char ? 'active' : 'empty';
                }

                return (
                  <motion.div
                    key={letterIndex}
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: guess ? 360 : 0 }}
                    transition={{ delay: letterIndex * 0.1, duration: 0.5 }}
                    className={`w-9 h-9 border flex items-center justify-center font-bold text-sm rounded-md md:rounded-lg selection:bg-transparent cursor-default transition-all duration-200 ${style.tile[status]}`}
                  >
                    {char}
                  </motion.div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Embedded soft tactile visual keyboard */}
      <div className="mt-5 space-y-1">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-0.5 md:gap-1">
            {row.map((key) => {
              const isAction = key === 'ENTER' || key === 'DEL';
              let actionHandler = () => handleKeyPress(key);
              if (key === 'ENTER') actionHandler = handleSubmit;
              if (key === 'DEL') actionHandler = handleDelete;

              return (
                <button
                  key={key}
                  onClick={actionHandler}
                  disabled={!isPlaying}
                  className={`py-2 px-1.5 md:px-2 rounded-md transition-all font-semibold select-none cursor-pointer ${
                    isAction ? 'text-[9px] md:text-xxs px-2 flex-grow-1 font-bold' : 'w-6 flex-grow-0'
                  } ${style.key} ${!isPlaying ? 'opacity-30 cursor-not-allowed' : ''}`}
                >
                  {key === 'DEL' ? '⌫' : key}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom overlay status */}
      <div className="mt-4 pt-3 border-t border-dashed border-zinc-200/10 min-h-[30px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {hasWon ? (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-emerald-500 font-bold text-xs flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" /> Perfekt! Svaret er SIGMA!
            </motion.p>
          ) : !isPlaying ? (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-zinc-500 text-xs text-center"
            >
              Gjettegrensen nådd. Prøv en ny runde.
            </motion.p>
          ) : (
            <p className="text-zinc-400 text-xxs text-center font-mono-dm leading-tight opacity-75">
              Skriv bokstaver og trykk ENTER for å bekrefte.
            </p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
