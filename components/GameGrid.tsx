import React from 'react';
import { GridCell } from '../types';

interface GameGridProps {
  grid: GridCell[];
  currentAnswer: number | string;
  onCellClick: (id: number, value: number | string) => void;
  isFinished: boolean;
}

export const GameGrid: React.FC<GameGridProps> = ({ grid, currentAnswer, onCellClick, isFinished }) => {
  return (
    // We change the width logic:
    // When finished, we want 90vmin (90% of whichever is smaller: viewport width or height).
    // This ensures it fits on screen with 10% padding roughly.
    <div 
      className={`grid grid-cols-11 mx-auto transition-all duration-[2000ms] ease-in-out ${
        isFinished 
          ? 'w-[90vmin] gap-0' 
          : 'w-full max-w-lg md:max-w-2xl gap-1 p-4'
      }`}
    >
      {grid.map((cell) => {
        // Dynamic font size: Numbers get standard size, Emojis get larger size
        const isNumber = typeof cell.value === 'number';
        const fontSizeClass = isNumber 
            ? "text-xs sm:text-sm md:text-lg" 
            : "text-xl sm:text-2xl md:text-3xl"; 

        let cellClass = `aspect-square flex items-center justify-center rounded font-bold cursor-pointer transition-all duration-500 select-none ${fontSizeClass}`;
        
        if (isFinished) {
          if (cell.isHeart) {
            // Heart Outline: Solid red, no text
            cellClass += " bg-valentine-600 text-transparent scale-100 shadow-[0_0_10px_rgba(225,29,72,0.8)] z-10 rounded-sm";
          } else {
            // Background: Disappear
            cellClass += " opacity-0 scale-0";
          }
        } else {
          if (cell.isSolved) {
            // Solved state: Solid red, no text
            cellClass += " bg-valentine-600 text-transparent shadow-inner transform scale-100";
          } else {
            // Unsolved state
            cellClass += " bg-white text-gray-600 hover:bg-valentine-50 shadow-sm border border-valentine-100 break-all p-0.5 text-center leading-tight";
          }
        }

        return (
          <div
            key={cell.id}
            onClick={() => !isFinished && !cell.isSolved ? onCellClick(cell.id, cell.value) : undefined}
            className={cellClass}
          >
           <span className={isFinished || cell.isSolved ? 'invisible' : 'block'}>
             {cell.value}
           </span>
          </div>
        );
      })}
    </div>
  );
};