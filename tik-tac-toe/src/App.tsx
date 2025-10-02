import { useState } from "react";
import Board from "./components/Board";
import GameInfo from "./components/GameInfo";
import WinnerAlert from "./WinnerAlert";
import { calculateWinner, checkDraw } from "./utils/gameLogic";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState("");
  const [isDraw, setIsDraw] = useState(false);

  const handleSquareClick = (index: number) => {
    // Prevent click if square is already filled or game is over
    if (board[index] !== "" || winner !== "" || isDraw) return;

    const nextBoard = [...board];
    nextBoard[index] = xIsNext ? "X" : "O";

    const gameWinner = calculateWinner(nextBoard);
    setBoard(nextBoard);

    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    if (checkDraw(nextBoard)) {
      setIsDraw(true);
      return;
    }

    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setXIsNext(true);
    setWinner("");
    setIsDraw(false);
  };

  const currentPlayer = xIsNext ? "X" : "O";
  const isGameOver = winner !== "" || isDraw;

  return (
    <div className="game-container">
      <div className="game">
        <GameInfo
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
        />

        <Board
          board={board}
          onSquareClick={handleSquareClick}
          disabled={isGameOver}
        />
      </div>

      <WinnerAlert winner={winner} isDraw={isDraw} onRestart={resetGame} />
    </div>
  );
}
