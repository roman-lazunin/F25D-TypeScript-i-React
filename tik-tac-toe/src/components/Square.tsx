type SquareProps = {
  value: string;
  onClick: () => void;
  disabled: boolean;
  index: number;
};

export default function Square({
  value,
  onClick,
  disabled,
  index,
}: SquareProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={styles.square}
      aria-label={`Ruta ${index + 1}, ${value === "" ? "tom" : value}`}
    >
      {value}
    </button>
  );
}

const styles = {
  square: {
    width: 80,
    height: 80,
    fontSize: 32,
    fontWeight: "bold" as const,
    cursor: "pointer" as const,
    background: "white",
    border: "2px solid #333",
  },
};
