import React, { useState } from 'react';
import '../tic-tac_game/TicTacToe.scss';

const TicTacToe = () => {
  // Initialize the board state with an empty array of 9 slots
  const [board, setBoard] = useState(Array(9).fill(null));
  // State to track if it's X's turn (true) or O's turn (false)
  const [isXNext, setIsXNext] = useState(true);
  // Calculate the winner
  const winner = calculateWinner(board);

  // Function to handle when a player clicks on a square
  const handleClick = (index) => {
    // Ignore the click if there's already a winner or the square is filled
    if (winner || board[index]) return;

    // Copy the current board and update the clicked square
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O'; // Set 'X' or 'O' based on whose turn it is
    setBoard(newBoard); // Update the board state
    setIsXNext(!isXNext); // Toggle the turn to the next player
  };

  // Function to render the game square
  const renderSquare = (index) => {
    return (
      <button className="square" onClick={() => handleClick(index)}>
        {board[index]}
      </button>
    );
  };

  // Function to restart the game
  const restartGame = () => {
    setBoard(Array(9).fill(null)); // Reset the board
    setIsXNext(true); // Set X to go first
  };

  // Display the game status (who won or whose turn it is)
  const status = winner
    ? `Winner: ${winner}`
    : `Next Player: ${isXNext ? 'X' : 'O'}`;

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="status">{status}</div>
      <div className="board">
        {/* Render the 9 squares in the Tic Tac Toe grid */}
        <div className="board-row">
          {renderSquare(0)} {renderSquare(1)} {renderSquare(2)}
        </div>
        <div className="board-row">
          {renderSquare(3)} {renderSquare(4)} {renderSquare(5)}
        </div>
        <div className="board-row">
          {renderSquare(6)} {renderSquare(7)} {renderSquare(8)}
        </div>
      </div>
      <button className="restart-button" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
};

// Helper function to check for a winner
const calculateWinner = (squares) => {
  // All possible winning combinations
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  // Check if any of the winning combinations are fulfilled
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Return 'X' or 'O' as the winner
    }
  }
  return null; // If no winner, return null
};

export default TicTacToe;
