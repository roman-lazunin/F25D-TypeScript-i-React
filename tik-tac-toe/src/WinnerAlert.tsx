import React from "react";

type Props = {
  winner: string;
  isDraw: boolean;
  onRestart: () => void;
};

export default function WinnerAlert({ winner, isDraw, onRestart }: Props) {
  if (!winner && !isDraw) return null;

  const message = winner ? `Vinnare: ${winner}` : "Oavgjort";

  return (
    <div
      style={overlayStyle}
      role="dialog"
      aria-modal="true"
      aria-label="Resultat"
    >
      <div style={modalStyle}>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{message}</p>
        <button onClick={onRestart} style={btnStyle}>
          Spela igen
        </button>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.4)",
};

const modalStyle: React.CSSProperties = {
  background: "#fff",
  padding: 16,
  borderRadius: 10,
  minWidth: 220,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  border: "1px solid #222",
};

const btnStyle: React.CSSProperties = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "1px solid #222",
  cursor: "pointer",
  fontSize: 14,
};
