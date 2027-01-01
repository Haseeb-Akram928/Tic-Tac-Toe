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
