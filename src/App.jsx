import { useState } from "react"
import confetti from "canvas-confetti"
import { Square } from "./components/Square"
import { Turns } from "./constants/constants"
import { checkWinnnerFrom } from "./logic/board"
import { WinnerModal } from "./components/WinnerModal"
import { checkEndGame } from "./logic/board"

function App() {
const [board, setBoard] = useState(Array(9).fill(null))
console.log(board)

const [turn, setTurn] = useState(Turns.X)

const [winner, setWinner] = useState(null)


const resetGame = () => {
  setBoard(Array(9).fill(null))
  setTurn(Turns.X)
  setWinner(null)
}



const updateBoard = (index) => {
  //no actualizamos esta posicion si ya tiene algo
  if (board[index] || winner) return
  //actualizar el tablero
  const newBoard = [...board]
  newBoard[index] = turn
  setBoard(newBoard)
  //cambiar turno
  const newTurn = turn === Turns.X ? Turns.O : Turns.X
  setTurn(newTurn)
  //revisar si hay ganador
  const newWinner = checkWinnnerFrom(newBoard)
  if (newWinner) {
    confetti()
    setWinner(newWinner)
  } else if (checkEndGame(newBoard)) {
    setWinner (false)
  }
}

  return (
    <main className="board">
      <h1>Ta-Te-Ti</h1>
      <button onClick={resetGame}>Reset de juego</button>
      <section className="game">
        {
          board.map((_, index) => {
            return (
              <Square
                key={index}
                index={index}
                updateBoard={updateBoard}
              >
                {board[index]}
              </Square>
            )
          })
        }
      </section>
      <section className="turn">
        <Square isSelected={turn === Turns.X}>{Turns.X}</Square>
        <Square isSelected={turn === Turns.O}>{Turns.O}</Square>
        
      </section>
      <WinnerModal resetGame={resetGame} winner={winner} />
        
    </main>
  )
}

export default App
