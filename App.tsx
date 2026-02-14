import React, { useState } from 'react';
import { GameState, GridCell } from './types';
import { Button } from './components/Button';
import { GameGrid } from './components/GameGrid';
import { EQUATIONS, INITIAL_GRID } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('LANDING');
  const [noClickedCount, setNoClickedCount] = useState(0);
  const [grid, setGrid] = useState<GridCell[]>(INITIAL_GRID);
  const [currentEqIndex, setCurrentEqIndex] = useState(0);
  const [shakeId, setShakeId] = useState<number | null>(null);

  const handleYes = () => {
    setGameState('PLAYING');
  };

  const handleNo = () => {
    setNoClickedCount((prev) => prev + 1);
  };

  const handleCellClick = (id: number, value: number | string) => {
    if (gameState !== 'PLAYING') return;

    const currentEquation = EQUATIONS[currentEqIndex];
    
    // Check if the clicked value matches the current equation's answer
    if (value === currentEquation.answer) {
      // Correct!
      const newGrid = [...grid];
      const cellIndex = newGrid.findIndex(c => c.id === id);
      if (cellIndex !== -1) {
        newGrid[cellIndex] = { ...newGrid[cellIndex], isSolved: true };
        setGrid(newGrid);
      }

      if (currentEqIndex < EQUATIONS.length - 1) {
        setCurrentEqIndex(prev => prev + 1);
      } else {
        // All equations solved
        setTimeout(() => setGameState('FINISHED'), 500);
      }
    } else {
      // Wrong answer visual feedback
      setShakeId(id);
      setTimeout(() => setShakeId(null), 500);
    }
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center transition-colors duration-[2000ms] overflow-hidden ${gameState === 'FINISHED' ? 'bg-black' : 'bg-valentine-50'}`}>
      
      {/* LANDING PAGE */}
      {gameState === 'LANDING' && (
        <div className="text-center p-6 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-valentine-800 mb-12 drop-shadow-sm">
            Ты будешь моей валентинкой?
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 h-24">
            <Button onClick={handleYes}>
              Да
            </Button>
            
            {noClickedCount === 0 && (
              <Button variant="danger" onClick={handleNo}>
                Нет
              </Button>
            )}
          </div>
          
          {noClickedCount > 0 && (
            <p className="mt-8 text-xl text-valentine-600 font-medium animate-pulse">
              Подумай еще раз, баранка 😡😡😡
            </p>
          )}
        </div>
      )}

      {/* GAME PAGE */}
      {(gameState === 'PLAYING' || gameState === 'FINISHED') && (
        <div className="w-full h-full flex flex-col items-center justify-center relative px-2">
          
          {/* Main Grid Container */}
          <div className="relative z-10 w-full flex justify-center items-center">
             <GameGrid 
                grid={grid} 
                currentAnswer={gameState === 'PLAYING' ? EQUATIONS[currentEqIndex].answer : -1} 
                onCellClick={handleCellClick}
                isFinished={gameState === 'FINISHED'}
             />
             
             {/* Overlay Text for Final State - Positioned inside the heart outline */}
             <div 
                className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000 delay-[1500ms] ${gameState === 'FINISHED' ? 'opacity-100' : 'opacity-0'}`}
             >
                {/* 
                  Text Sizing Logic:
                  The heart "hollow" area is primarily rows 2 through 6.
                  Grid center is row 6.
                  To center text in the hollow area, we shift up by approximately 15-20% of the container height.
                  Font size is set to ~11.5vmin to maximize width (approx 6-7 chars wide) and height (3 lines).
                */}
                <div className="flex flex-col items-center justify-center -mt-[16%]">
                  <h2 className="text-white text-[11.5vmin] font-black text-center leading-[0.85] drop-shadow-2xl select-none whitespace-nowrap">
                    Я тебя<br/>люблю,<br/>Даш ❤️
                  </h2>
                </div>
             </div>
          </div>

          {/* Equation Display */}
          <div className={`mt-8 p-4 md:p-6 bg-white rounded-2xl shadow-xl border-2 border-valentine-100 w-full max-w-md text-center transition-all duration-500 transform ${gameState === 'FINISHED' ? 'opacity-0 translate-y-10 pointer-events-none absolute' : 'opacity-100 translate-y-0 relative'}`}>
            <p className="text-gray-400 text-xs md:text-sm uppercase tracking-widest font-semibold mb-1 md:mb-2">
              Уровень {currentEqIndex + 1} / {EQUATIONS.length}
            </p>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-800">
               {EQUATIONS[currentEqIndex]?.question}
            </h3>
            <p className="mt-2 md:mt-4 text-valentine-400 text-xs md:text-sm">
              Найди ответ в таблице
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

export default App;