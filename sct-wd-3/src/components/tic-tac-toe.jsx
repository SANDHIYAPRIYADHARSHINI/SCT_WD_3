import { useState } from 'react';
import useTictacToe from './hooks/use-tic-tac-toe';
import '../App.css';

const TicTacToe = () => {
    const { board, handleClick, statusmessage, resetGame } = useTictacToe();

  return (
    <div className="game-container">
      <div className="status">{statusmessage()}
      <button onClick={resetGame}>Reset Game</button>
      </div>
      <div className="board">
        {board.map((b, index) => (
          <button className="cell" 
          key={index} 
          onClick={() => handleClick(index)}
          disabled={b !== null || statusmessage().includes('Winner')}>
            {b}
          </button>
        ))}
      </div>
      </div>
    
  )
}

export default TicTacToe;
