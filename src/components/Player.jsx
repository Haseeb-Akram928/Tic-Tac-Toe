import { useState } from "react";

export default function Player({
  initialName,
  symbol,
  isActive,
  onChangeName,
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(e) {
    setPlayerName(e.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;
  //   let btnCaption = "Edit";

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        aria-label={`Name of player ${symbol}`}
        required
        value={playerName}
        onChange={handleChange}
      />
    );
    // btnCaption = "Save";
  }

  return (
    <li
      className={isActive ? "active" : undefined}
      aria-current={isActive ? "true" : undefined}
    >
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button
        type="button"
        aria-label={`${isEditing ? "Save" : "Edit"} name of player ${symbol}`}
        onClick={handleEditClick}
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </li>
  );
}
