import type { Square } from "../types/Square";
import { shuffleRow } from "./shuffleRow";

export function shuffleBoard(item9x9Array: Square) {
  const boardCopy:Square = [...item9x9Array]
  for (let i = 0; i < boardCopy.length; i++) {
    boardCopy[i] = shuffleRow(boardCopy[i])
  }
  return boardCopy;
}