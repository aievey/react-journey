"use client";
import "./app.css";
import { useState } from "react";
// -------------------
// Definition of cell.
// -------------------
const Square = ({ value, onSquareClick }) => {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
};

function Board() {
  const [xIsNext, setNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  // ---------------------------------
  // Handles click on individual cell.
  // ---------------------------------
  const handleClick = (i) => {
    if (squares[i] || calculateWinner(squares)) return;
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    setNext(!xIsNext);
    setSquares(nextSquares);
  };
  // ----------------
  // Message display.
  // ----------------
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }
  // ------------------------
  // Loop for creating cells.
  // ------------------------
  // const rows = [];
  // let k = 0;
  // for (let i = 0; i < 3; i++) {
  //   const cells = [];
  //   for (let j = 0; j < 3; j++) {
  //     cells.push(
  //       <Square onSquareClick={() => handleClick({ k })} value={squares[k]} />
  //     );
  //     k += 1;
  //   }
  //   rows.push(<div className="board-row">{cells}</div>);
  // }

  return (
    <section id="projects" className="max-w-7xl mx-auto py-24 px-6">
      <div className="status">{status}</div>
      {/* {rows} */}
      <div className="board-row">
        <Square onSquareClick={() => handleClick(0)} value={squares[0]} />
        <Square onSquareClick={() => handleClick(1)} value={squares[1]} />
        <Square onSquareClick={() => handleClick(2)} value={squares[2]} />
      </div>
      <div className="board-row">
        <Square onSquareClick={() => handleClick(3)} value={squares[3]} />
        <Square onSquareClick={() => handleClick(4)} value={squares[4]} />
        <Square onSquareClick={() => handleClick(5)} value={squares[5]} />
      </div>
      <div className="board-row">
        <Square onSquareClick={() => handleClick(6)} value={squares[6]} />
        <Square onSquareClick={() => handleClick(7)} value={squares[7]} />
        <Square onSquareClick={() => handleClick(8)} value={squares[8]} />
      </div>
    </section>
  );
}

// -----------
// Game Logic.
// -----------

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Board;
