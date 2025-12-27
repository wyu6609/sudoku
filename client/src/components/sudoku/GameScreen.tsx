import { useEffect, useCallback } from 'react';
import { useSudoku } from '@/lib/stores/useSudoku';
import { SudokuBoard } from './SudokuBoard';
import { NumberPad } from './NumberPad';
import { GameHeader } from './GameHeader';
import { WinScreen } from './WinScreen';

export function GameScreen() {
  const { phase, selectedRow, selectedCol, selectCell, setNumber, clearCell, board } = useSudoku();
  
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (phase !== 'playing') return;
    
    const key = e.key;
    
    if (key >= '1' && key <= '9') {
      setNumber(parseInt(key));
      return;
    }
    
    if (key === 'Backspace' || key === 'Delete' || key === '0') {
      clearCell();
      return;
    }
    
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
      e.preventDefault();
      
      let newRow = selectedRow < 0 ? 4 : selectedRow;
      let newCol = selectedCol < 0 ? 4 : selectedCol;
      
      switch (key) {
        case 'ArrowUp':
          newRow = Math.max(0, newRow - 1);
          break;
        case 'ArrowDown':
          newRow = Math.min(8, newRow + 1);
          break;
        case 'ArrowLeft':
          newCol = Math.max(0, newCol - 1);
          break;
        case 'ArrowRight':
          newCol = Math.min(8, newCol + 1);
          break;
      }
      
      selectCell(newRow, newCol);
    }
  }, [phase, selectedRow, selectedCol, selectCell, setNumber, clearCell]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <GameHeader />
      <SudokuBoard />
      <NumberPad />
      {phase === 'won' && <WinScreen />}
    </div>
  );
}
