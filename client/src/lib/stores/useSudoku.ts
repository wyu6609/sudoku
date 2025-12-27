import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { 
  Board, 
  Difficulty, 
  generatePuzzle, 
  validateBoard, 
  getHighlightedCells, 
  checkWin 
} from '../sudoku';

export type GamePhase = 'menu' | 'playing' | 'won';

interface SudokuState {
  phase: GamePhase;
  difficulty: Difficulty;
  board: Board;
  solution: number[][];
  selectedRow: number;
  selectedCol: number;
  isNotesMode: boolean;
  timer: number;
  mistakes: number;
  
  startGame: (difficulty: Difficulty) => void;
  selectCell: (row: number, col: number) => void;
  setNumber: (num: number) => void;
  clearCell: () => void;
  toggleNotesMode: () => void;
  incrementTimer: () => void;
  backToMenu: () => void;
  resetGame: () => void;
}

export const useSudoku = create<SudokuState>()(
  subscribeWithSelector((set, get) => ({
    phase: 'menu',
    difficulty: 'easy',
    board: [],
    solution: [],
    selectedRow: -1,
    selectedCol: -1,
    isNotesMode: false,
    timer: 0,
    mistakes: 0,
    
    startGame: (difficulty: Difficulty) => {
      const { puzzle, solution } = generatePuzzle(difficulty);
      set({
        phase: 'playing',
        difficulty,
        board: puzzle,
        solution,
        selectedRow: -1,
        selectedCol: -1,
        isNotesMode: false,
        timer: 0,
        mistakes: 0,
      });
    },
    
    selectCell: (row: number, col: number) => {
      const { board } = get();
      const highlightedBoard = getHighlightedCells(board, row, col);
      set({
        selectedRow: row,
        selectedCol: col,
        board: highlightedBoard,
      });
    },
    
    setNumber: (num: number) => {
      const { board, selectedRow, selectedCol, isNotesMode, solution } = get();
      
      if (selectedRow < 0 || selectedCol < 0) return;
      if (board[selectedRow][selectedCol].isOriginal) return;
      
      const newBoard = board.map(row => row.map(cell => ({ ...cell })));
      
      if (isNotesMode) {
        const notes = [...newBoard[selectedRow][selectedCol].notes];
        const index = notes.indexOf(num);
        if (index > -1) {
          notes.splice(index, 1);
        } else {
          notes.push(num);
          notes.sort((a, b) => a - b);
        }
        newBoard[selectedRow][selectedCol].notes = notes;
        newBoard[selectedRow][selectedCol].value = null;
      } else {
        newBoard[selectedRow][selectedCol].value = num;
        newBoard[selectedRow][selectedCol].notes = [];
        
        if (num !== solution[selectedRow][selectedCol]) {
          set({ mistakes: get().mistakes + 1 });
        }
      }
      
      const validatedBoard = validateBoard(newBoard);
      const highlightedBoard = getHighlightedCells(validatedBoard, selectedRow, selectedCol);
      
      if (checkWin(highlightedBoard, solution)) {
        set({ board: highlightedBoard, phase: 'won' });
      } else {
        set({ board: highlightedBoard });
      }
    },
    
    clearCell: () => {
      const { board, selectedRow, selectedCol } = get();
      
      if (selectedRow < 0 || selectedCol < 0) return;
      if (board[selectedRow][selectedCol].isOriginal) return;
      
      const newBoard = board.map(row => row.map(cell => ({ ...cell })));
      newBoard[selectedRow][selectedCol].value = null;
      newBoard[selectedRow][selectedCol].notes = [];
      
      const validatedBoard = validateBoard(newBoard);
      const highlightedBoard = getHighlightedCells(validatedBoard, selectedRow, selectedCol);
      set({ board: highlightedBoard });
    },
    
    toggleNotesMode: () => {
      set({ isNotesMode: !get().isNotesMode });
    },
    
    incrementTimer: () => {
      set({ timer: get().timer + 1 });
    },
    
    backToMenu: () => {
      set({ phase: 'menu' });
    },
    
    resetGame: () => {
      const { difficulty } = get();
      const { puzzle, solution } = generatePuzzle(difficulty);
      set({
        board: puzzle,
        solution,
        selectedRow: -1,
        selectedCol: -1,
        isNotesMode: false,
        timer: 0,
        mistakes: 0,
        phase: 'playing',
      });
    },
  }))
);
