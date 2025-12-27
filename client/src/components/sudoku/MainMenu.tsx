import { useSudoku } from '@/lib/stores/useSudoku';
import { Difficulty } from '@/lib/sudoku';
import { Grid3X3 } from 'lucide-react';

export function MainMenu() {
  const { startGame } = useSudoku();
  
  const difficulties: { level: Difficulty; label: string; description: string; color: string }[] = [
    { level: 'easy', label: 'Easy', description: '35 cells removed', color: 'bg-green-500 hover:bg-green-600' },
    { level: 'medium', label: 'Medium', description: '45 cells removed', color: 'bg-yellow-500 hover:bg-yellow-600' },
    { level: 'hard', label: 'Hard', description: '55 cells removed', color: 'bg-red-500 hover:bg-red-600' },
  ];
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Grid3X3 className="w-12 h-12 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-800">Sudoku</h1>
        </div>
        
        <p className="text-gray-600 text-center mb-8">
          Choose a difficulty level to start playing
        </p>
        
        <div className="flex flex-col gap-4">
          {difficulties.map(({ level, label, description, color }) => (
            <button
              key={level}
              onClick={() => startGame(level)}
              className={`${color} text-white py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg`}
            >
              <div className="text-xl font-bold">{label}</div>
              <div className="text-sm opacity-90">{description}</div>
            </button>
          ))}
        </div>
        
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Use keyboard (1-9) or click numbers to play</p>
          <p className="mt-1">Arrow keys to navigate cells</p>
        </div>
      </div>
    </div>
  );
}
