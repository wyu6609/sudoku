import { useEffect } from 'react';
import { useSudoku } from '@/lib/stores/useSudoku';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export function GameHeader() {
  const { difficulty, timer, mistakes, backToMenu, resetGame, incrementTimer, phase } = useSudoku();
  
  useEffect(() => {
    if (phase !== 'playing') return;
    
    const interval = setInterval(() => {
      incrementTimer();
    }, 1000);
    
    return () => clearInterval(interval);
  }, [phase, incrementTimer]);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  
  return (
    <div className="flex items-center justify-between w-full max-w-md mb-4 px-2">
      <button
        onClick={backToMenu}
        className="flex items-center gap-1 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Menu</span>
      </button>
      
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase">Difficulty</div>
          <div className="font-bold text-gray-700">{difficultyLabel}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase">Time</div>
          <div className="font-bold text-gray-700 font-mono">{formatTime(timer)}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase">Mistakes</div>
          <div className="font-bold text-red-600">{mistakes}</div>
        </div>
      </div>
      
      <button
        onClick={resetGame}
        className="flex items-center gap-1 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <RotateCcw className="w-5 h-5" />
        <span className="font-medium">Reset</span>
      </button>
    </div>
  );
}
