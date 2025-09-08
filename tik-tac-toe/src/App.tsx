import { useState } from "react";
import WinnerAlert from "./WinnerAlert";

// Constants
const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Component
export default function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState("");
  const [isDraw, setIsDraw] = useState(false);

  function handleClick(index: number) {
    if (board[index] !== "" || winner !== "" || isDraw) return;

    const next = [...board];
    next[index] = xIsNext ? "X" : "O";

    const w = calculateWinner(next);
    setBoard(next);

    if (w) {
      setWinner(w);
      return;
    }

    if (next.every((cell) => cell !== "")) {
      setIsDraw(true);
      return;
    }

    setXIsNext(!xIsNext);
  }

  function calculateWinner(b: string[]): string {
    for (const line of LINES) {
      const [a, c, d] = line;
      const bIdx = c;
      const cIdx = d;
      if (b[a] !== "" && b[a] === b[bIdx] && b[a] === b[cIdx]) {
        return b[a];
      }
    }
    return "";
  }

  function resetGame() {
    setBoard(Array(9).fill(""));
    setXIsNext(true);
    setWinner("");
    setIsDraw(false);
  }

  return (
    <div style={styles.app}>
      <div style={styles.board}>
        {board.map((value, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            disabled={board[i] !== "" || winner !== "" || isDraw}
            style={styles.square}
            aria-label={`Ruta ${i + 1}, ${board[i] === "" ? "tom" : board[i]}`}
          >
            {value}
          </button>
        ))}
      </div>

      <WinnerAlert winner={winner} isDraw={isDraw} onRestart={resetGame} />
    </div>
  );
}

// Styles
const styles = {
  app: {
    display: "flex" as const,
    flexDirection: "column" as const,
    alignItems: "center" as const,
    gap: 12,
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    padding: 24,
  },
  board: {
    display: "grid" as const,
    gridTemplateColumns: "repeat(3, 80px)",
    gridTemplateRows: "repeat(3, 80px)",
    gap: 6,
  },
  square: {
    width: 80,
    height: 80,
    border: "2px solid #333",
    borderRadius: 8,
    display: "flex" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    fontSize: 32,
    fontWeight: 700,
    userSelect: "none" as const,
    cursor: "pointer" as const,
    background: "#fff",
  },
};
