# 🎮 Tic Tac Toe Game

A simple **Tic Tac Toe** game built with React.  
Play against another player on the same device and enjoy the classic 3x3 grid game.

---

## 🚀 Features

- Two-player mode (Player X vs Player O)
- Editable player names
- Highlights the player whose turn it is
- Announces the winner or a draw at the end of the game
- Option to restart the game
- Keeps a log of all turns
- Responsive design (works on desktop & mobile)

---

## 🖼️ Screenshots

### Game Board

![Game board with a few moves played](src/images/game-board.png)

### Game Over Screen

![Game over screen after Player 1 won](src/images/winning-state.png)

---

## ⚙️ Installation

You need [Node.js](https://nodejs.org/) 24 (24.15 or newer).

1. Clone this repository

   ```bash
   git clone https://github.com/Haseeb-Akram928/Tic-Tac-Toe.git
   ```

2. Navigate to the project folder

   ```bash
   cd Tic-Tac-Toe
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Start the project

   ```bash
   npm run dev
   ```

   Then open the URL shown in the terminal (by default <http://localhost:5173>).

### Scripts

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally     |
| `npm run lint`    | Checks the code with ESLint             |
| `npm test`        | Runs the tests with Vitest              |

---

## 🎯 How to Play

- Player X starts first.
- Players take turns placing their symbol (X or O) in an empty cell.
- The first player to align 3 symbols in a row (horizontal, vertical, or diagonal) wins.
- If all cells are filled without a winner, the game ends in a draw.

---

## 📂 Project Structure

```text
Tic-Tac-Toe/
├── public/                     # Logo and background pattern
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx       # The 3x3 grid
│   │   ├── GameOver.jsx        # Result and "Rematch!" button
│   │   ├── Log.jsx             # List of turns
│   │   └── Player.jsx          # Player name (editable) and symbol
│   ├── images/                 # Screenshots for this README
│   ├── App.jsx                 # Game state and winner detection
│   ├── App.test.jsx            # Tests
│   ├── index.css
│   ├── index.jsx
│   └── winning-combinations.js
└── index.html
```

---

## 📌 Tech Stack

- React
- Vite
- Vitest and React Testing Library
