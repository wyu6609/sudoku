import { useSudoku } from '@/lib/stores/useSudoku';
import { Trophy, Home, RotateCcw } from 'lucide-react';

export function WinScreen() {
  const { timer, mistakes, difficulty, backToMenu, resetGame } = useSudoku();
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center animate-in zoom-in-95 duration-300">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center">
            <Trophy className="w-12 h-12 text-yellow-800" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Congratulations!</h2>
        <p className="text-gray-600 mb-6">You solved the puzzle!</p>
        
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-sm text-gray-500 uppercase">Difficulty</div>
            <div className="text-xl font-bold text-gray-700">{difficultyLabel}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 uppercase">Time</div>
            <div className="text-xl font-bold text-gray-700 font-mono">{formatTime(timer)}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 uppercase">Mistakes</div>
            <div className="text-xl font-bold text-red-600">{mistakes}</div>
          </div>
        </div>
        
        <div className="flex gap-4 justify-center">
          <button
            onClick={backToMenu}
            className="flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-xl transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            Menu
          </button>
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors font-medium"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
