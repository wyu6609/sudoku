import { Cell } from '@/lib/sudoku';
import { cn } from '@/lib/utils';

interface SudokuCellProps {
  cell: Cell;
  row: number;
  col: number;
  onClick: () => void;
}

export function SudokuCell({ cell, row, col, onClick }: SudokuCellProps) {
  const isRightBorder = col === 2 || col === 5;
  const isBottomBorder = row === 2 || row === 5;
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center cursor-pointer transition-colors border border-gray-300',
        'select-none',
        isRightBorder && 'border-r-2 border-r-gray-700',
        isBottomBorder && 'border-b-2 border-b-gray-700',
        col === 0 && 'border-l-2 border-l-gray-700',
        row === 0 && 'border-t-2 border-t-gray-700',
        col === 8 && 'border-r-2 border-r-gray-700',
        row === 8 && 'border-b-2 border-b-gray-700',
        cell.isSelected && 'bg-blue-300',
        cell.isHighlighted && !cell.isSelected && 'bg-blue-100',
        cell.isError && 'bg-red-200',
        !cell.isSelected && !cell.isHighlighted && !cell.isError && 'bg-white hover:bg-gray-100'
      )}
    >
      {cell.value ? (
        <span
          className={cn(
            'text-xl sm:text-2xl font-bold',
            cell.isOriginal ? 'text-gray-800' : 'text-blue-600',
            cell.isError && 'text-red-600'
          )}
        >
          {cell.value}
        </span>
      ) : cell.notes.length > 0 ? (
        <div className="grid grid-cols-3 gap-0 w-full h-full p-0.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <span
              key={num}
              className="text-[8px] sm:text-[10px] text-gray-500 flex items-center justify-center"
            >
              {cell.notes.includes(num) ? num : ''}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
