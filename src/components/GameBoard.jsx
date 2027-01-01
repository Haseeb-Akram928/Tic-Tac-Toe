export default function GameBoard({ onSelectSquare, board, isGameOver }) {
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  type="button"
                  aria-label={`Row ${rowIndex + 1}, column ${colIndex + 1}, ${
                    playerSymbol ?? "empty"
                  }`}
                  onClick={() => onSelectSquare(rowIndex, colIndex)}
                  disabled={isGameOver || playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
