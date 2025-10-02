import Square from "./Square";

type BoardProps = {
  board: string[];
  onSquareClick: (index: number) => void;
  disabled: boolean;
};

export default function Board({ board, onSquareClick, disabled }: BoardProps) {
  return (
    <div style={styles.board}>
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          disabled={value !== "" || disabled}
          index={index}
        />
      ))}
    </div>
  );
}

const styles = {
  board: {
    display: "grid" as const,
    gridTemplateColumns: "repeat(3, 80px)",
    gap: 5,
    marginTop: 20,
  },
};
