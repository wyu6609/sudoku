import { useSudoku } from '@/lib/stores/useSudoku';
import { SudokuCell } from './SudokuCell';

export function SudokuBoard() {
  const { board, selectCell } = useSudoku();
  
  return (
    <div className="inline-block bg-gray-700 p-0.5 rounded shadow-lg">
      <div className="grid grid-cols-9">
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <SudokuCell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              onClick={() => selectCell(rowIndex, colIndex)}
            />
          ))
        )}
      </div>
    </div>
  );
}
