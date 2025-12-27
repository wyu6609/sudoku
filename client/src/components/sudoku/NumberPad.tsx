import { useSudoku } from '@/lib/stores/useSudoku';
import { cn } from '@/lib/utils';
import { Eraser, PenLine } from 'lucide-react';

export function NumberPad() {
  const { setNumber, clearCell, toggleNotesMode, isNotesMode } = useSudoku();
  
  return (
    <div className="flex flex-col items-center gap-3 mt-4">
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button
            key={num}
            onClick={() => setNumber(num)}
            className="w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-gray-300 rounded-lg text-xl font-bold text-gray-700 hover:bg-blue-100 hover:border-blue-400 transition-colors shadow"
          >
            {num}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <button
          onClick={clearCell}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
        >
          <Eraser className="w-5 h-5" />
          <span className="font-medium">Erase</span>
        </button>
        <button
          onClick={toggleNotesMode}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
            isNotesMode ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
          )}
        >
          <PenLine className="w-5 h-5" />
          <span className="font-medium">Notes</span>
        </button>
      </div>
    </div>
  );
}
