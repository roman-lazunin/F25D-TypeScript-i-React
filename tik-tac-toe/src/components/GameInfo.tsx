type GameInfoProps = {
  currentPlayer: string;
  winner: string;
  isDraw: boolean;
};

export default function GameInfo({
  currentPlayer,
  winner,
  isDraw,
}: GameInfoProps) {
  if (winner || isDraw) return null;

  return (
    <div style={styles.info}>
      <p style={styles.text}>
        Nuvarande spelare: <strong>{currentPlayer}</strong>
      </p>
    </div>
  );
}

const styles = {
  info: {
    padding: 10,
    background: "#eee",
    marginBottom: 10,
  },
  text: {
    margin: 0,
    fontSize: 18,
  },
};
