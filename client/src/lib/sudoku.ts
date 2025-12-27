export type Difficulty = 'easy' | 'medium' | 'hard';

export type CellValue = number | null;

export interface Cell {
  value: CellValue;
  isOriginal: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  isError: boolean;
  notes: number[];
}

export type Board = Cell[][];

const GRID_SIZE = 9;
const BOX_SIZE = 3;

function createEmptyGrid(): number[][] {
  return Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
}

function isValidPlacement(grid: number[][], row: number, col: number, num: number): boolean {
  for (let x = 0; x < GRID_SIZE; x++) {
    if (grid[row][x] === num) return false;
  }

  for (let y = 0; y < GRID_SIZE; y++) {
    if (grid[y][col] === num) return false;
  }

  const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
  const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;
  for (let y = boxRow; y < boxRow + BOX_SIZE; y++) {
    for (let x = boxCol; x < boxCol + BOX_SIZE; x++) {
      if (grid[y][x] === num) return false;
    }
  }

  return true;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function solveSudoku(grid: number[][]): boolean {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === 0) {
        const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of numbers) {
          if (isValidPlacement(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveSudoku(grid)) {
              return true;
            }
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function countSolutions(grid: number[][], limit: number = 2): number {
  let count = 0;
  
  function solve(): boolean {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (grid[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValidPlacement(grid, row, col, num)) {
              grid[row][col] = num;
              if (solve()) {
                grid[row][col] = 0;
                if (count >= limit) return true;
              }
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    count++;
    return count >= limit;
  }
  
  solve();
  return count;
}

function hasUniqueSolution(grid: number[][]): boolean {
  const copy = grid.map(row => [...row]);
  return countSolutions(copy, 2) === 1;
}

function generateSolvedGrid(): number[][] {
  const grid = createEmptyGrid();
  solveSudoku(grid);
  return grid;
}

function getCellsToRemove(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy':
      return 35;
    case 'medium':
      return 45;
    case 'hard':
      return 55;
  }
}

export function generatePuzzle(difficulty: Difficulty): { puzzle: Board; solution: number[][] } {
  const solution = generateSolvedGrid();
  const puzzle = solution.map(row => [...row]);
  
  const cellsToRemove = getCellsToRemove(difficulty);
  const positions: [number, number][] = [];
  
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      positions.push([row, col]);
    }
  }
  
  const shuffledPositions = shuffleArray(positions);
  let removed = 0;
  
  for (const [row, col] of shuffledPositions) {
    if (removed >= cellsToRemove) break;
    
    const backup = puzzle[row][col];
    puzzle[row][col] = 0;
    
    if (hasUniqueSolution(puzzle)) {
      removed++;
    } else {
      puzzle[row][col] = backup;
    }
  }
  
  const board: Board = puzzle.map((row) =>
    row.map((value) => ({
      value: value === 0 ? null : value,
      isOriginal: value !== 0,
      isSelected: false,
      isHighlighted: false,
      isError: false,
      notes: [],
    }))
  );
  
  return { puzzle: board, solution };
}

export function checkWin(board: Board, solution: number[][]): boolean {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (board[row][col].value !== solution[row][col]) {
        return false;
      }
    }
  }
  return true;
}

export function validateBoard(board: Board): Board {
  const newBoard = board.map(row => row.map(cell => ({ ...cell, isError: false })));
  
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const value = newBoard[row][col].value;
      if (value === null) continue;
      
      for (let x = 0; x < GRID_SIZE; x++) {
        if (x !== col && newBoard[row][x].value === value) {
          newBoard[row][col].isError = true;
          newBoard[row][x].isError = true;
        }
      }
      
      for (let y = 0; y < GRID_SIZE; y++) {
        if (y !== row && newBoard[y][col].value === value) {
          newBoard[row][col].isError = true;
          newBoard[y][col].isError = true;
        }
      }
      
      const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
      const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;
      for (let y = boxRow; y < boxRow + BOX_SIZE; y++) {
        for (let x = boxCol; x < boxCol + BOX_SIZE; x++) {
          if ((y !== row || x !== col) && newBoard[y][x].value === value) {
            newBoard[row][col].isError = true;
            newBoard[y][x].isError = true;
          }
        }
      }
    }
  }
  
  return newBoard;
}

export function getHighlightedCells(board: Board, selectedRow: number, selectedCol: number): Board {
  const newBoard = board.map(row => row.map(cell => ({ ...cell, isHighlighted: false, isSelected: false })));
  
  if (selectedRow < 0 || selectedCol < 0) return newBoard;
  
  for (let col = 0; col < GRID_SIZE; col++) {
    newBoard[selectedRow][col].isHighlighted = true;
  }
  
  for (let row = 0; row < GRID_SIZE; row++) {
    newBoard[row][selectedCol].isHighlighted = true;
  }
  
  const boxRow = Math.floor(selectedRow / BOX_SIZE) * BOX_SIZE;
  const boxCol = Math.floor(selectedCol / BOX_SIZE) * BOX_SIZE;
  for (let row = boxRow; row < boxRow + BOX_SIZE; row++) {
    for (let col = boxCol; col < boxCol + BOX_SIZE; col++) {
      newBoard[row][col].isHighlighted = true;
    }
  }
  
  newBoard[selectedRow][selectedCol].isSelected = true;
  
  return newBoard;
}
