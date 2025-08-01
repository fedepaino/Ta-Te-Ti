import { WinnerCombos } from "../constants/constants"

export const checkWinnnerFrom = (boardToCheck) => {
    for (const combo of WinnerCombos) {
        const [a, b, c] = combo
        if (
            boardToCheck[a] &&
            boardToCheck[a] === boardToCheck[b] &&
            boardToCheck[a] === boardToCheck[c]
        ) {
            return boardToCheck[a]
        }
    }
    //si no hay ganador
    return null
}


export const checkEndGame = (newBoard) => {
    return newBoard.every((square) => square !== null)
    //si todas las square son distintas a null termina el juego
}