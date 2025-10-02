// Winning combinations
export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/**
 * Calculate the winner from the current board state
 * @param board - The current board
 * @returns The winner ("X" or "O") or empty string if no winner
 */
export function calculateWinner(board: string[]): string {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return "";
}

/**
 * Check if the game is a draw
 * @param board - The current board
 * @returns True if all squares are filled and there's no winner
 */
export function checkDraw(board: string[]): boolean {
  return board.every((cell) => cell !== "");
}
