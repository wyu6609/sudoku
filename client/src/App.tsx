import { useSudoku } from './lib/stores/useSudoku';
import { MainMenu } from './components/sudoku/MainMenu';
import { GameScreen } from './components/sudoku/GameScreen';
import "@fontsource/inter";

function App() {
  const { phase } = useSudoku();
  
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {phase === 'menu' && <MainMenu />}
      {(phase === 'playing' || phase === 'won') && <GameScreen />}
    </div>
  );
}

export default App;
