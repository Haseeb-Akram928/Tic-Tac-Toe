import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import App from "./App.jsx";

// Moves are [row, column], counted from 1 like the labels in the UI.
const X_WINS = [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3]];
const O_WINS = [[1, 1], [1, 3], [1, 2], [2, 2], [3, 3], [3, 1]];
const DRAW = [
  [1, 1], [1, 2], [1, 3],
  [2, 2], [2, 1], [2, 3],
  [3, 2], [3, 1], [3, 3],
];

function square(row, column) {
  return screen.getByRole("button", {
    name: new RegExp(`^Row ${row}, column ${column},`),
  });
}

async function play(user, moves) {
  for (const [row, column] of moves) {
    await user.click(square(row, column));
  }
}

describe("playing a game", () => {
  it("alternates between X and O, starting with X", async () => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, [[1, 2], [3, 3]]);

    expect(square(1, 2)).toHaveAccessibleName("Row 1, column 2, X");
    expect(square(3, 3)).toHaveAccessibleName("Row 3, column 3, O");
    expect(square(2, 2)).toHaveAccessibleName("Row 2, column 2, empty");
    expect(square(1, 2)).toBeDisabled();
  });

  it("logs the moves with row and column numbers, latest first", async () => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, [[1, 2], [3, 3]]);

    const log = screen.getAllByText(/selected/).map((item) => item.textContent);
    expect(log).toEqual([
      "O selected row 3, column 3",
      "X selected row 1, column 2",
    ]);
  });

  it.each([
    ["Player 1", X_WINS],
    ["Player 2", O_WINS],
  ])("announces that %s won", async (name, moves) => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, moves);

    expect(screen.getByRole("alert")).toHaveTextContent(`${name} won!`);
  });

  it("announces a draw when the board is full without a winner", async () => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, DRAW.slice(0, -1));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await play(user, DRAW.slice(-1));
    expect(screen.getByRole("alert")).toHaveTextContent("It's a draw!");
  });

  it("does not accept more moves once the game is won", async () => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, X_WINS);
    for (const emptySquare of screen.getAllByRole("button", {
      name: /empty$/,
    })) {
      expect(emptySquare).toBeDisabled();
    }
    await play(user, [[3, 3]]);

    expect(square(3, 3)).toHaveAccessibleName("Row 3, column 3, empty");
    expect(screen.getAllByText(/selected/)).toHaveLength(X_WINS.length);
  });

  it("starts again with an empty board after a rematch", async () => {
    const user = userEvent.setup();
    render(<App />);

    await play(user, X_WINS);
    await user.click(
      within(screen.getByRole("alert")).getByRole("button", {
        name: "Rematch!",
      })
    );

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.queryByText(/selected/)).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /empty$/ })).toHaveLength(9);
  });
});

describe("editing a player name", () => {
  async function renamePlayer(user, symbol, newName) {
    await user.click(
      screen.getByRole("button", { name: `Edit name of player ${symbol}` })
    );
    const input = screen.getByRole("textbox", {
      name: `Name of player ${symbol}`,
    });
    await user.clear(input);
    if (newName) {
      await user.type(input, newName);
    }
    await user.click(
      screen.getByRole("button", { name: `Save name of player ${symbol}` })
    );
  }

  it("uses the new name, without surrounding spaces, in the result", async () => {
    const user = userEvent.setup();
    render(<App />);

    await renamePlayer(user, "X", "  Ada ");
    await play(user, X_WINS);

    expect(screen.getByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("Ada won!")).toBeInTheDocument();
  });

  it.each([
    ["empty", ""],
    ["blank", "   "],
  ])("keeps the last saved name when the new one is %s", async (_, newName) => {
    const user = userEvent.setup();
    render(<App />);

    await renamePlayer(user, "X", "Ada");
    await renamePlayer(user, "X", newName);

    expect(screen.getByText("Ada")).toBeInTheDocument();
  });

  it("still detects a win after an empty name was saved", async () => {
    const user = userEvent.setup();
    render(<App />);

    await renamePlayer(user, "X", "");
    await play(user, X_WINS);

    expect(screen.getByRole("alert")).toHaveTextContent("Player 1 won!");
  });
});
