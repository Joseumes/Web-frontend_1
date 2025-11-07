import { useState, useEffect } from 'react';

interface PuzzlePiece {
  id: number;
  imagePart: string;
  row: number;
  col: number;
  isBlank: boolean;
}

export const usePuzzle = (imagePieces: string[]) => {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  const createSolvedPieces = () => {
    const newPieces: PuzzlePiece[] = [];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const id = row * 3 + col;
        const isBlank = id === 8;
        newPieces.push({
          id,
          imagePart: isBlank ? '' : imagePieces[id],
          row,
          col,
          isBlank,
        });
      }
    }
    return newPieces;
  };

  const shufflePieces = (pieces: PuzzlePiece[]) => {
    const shuffled = [...pieces];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.map((piece, index) => ({
      ...piece,
      row: Math.floor(index / 3),
      col: index % 3,
    }));
  };

  const initializeGame = () => {
    const solved = createSolvedPieces();
    const shuffled = shufflePieces(solved);
    setPieces(shuffled);
    setMoves(0);
    setIsSolved(false);
  };

  const movePiece = (clicked: PuzzlePiece) => {
    if (isSolved) return;
    const blank = pieces.find(p => p.isBlank)!;
    const { row: cR, col: cC } = clicked;
    const { row: bR, col: bC } = blank;

    const adjacent =
      (Math.abs(cR - bR) === 1 && cC === bC) ||
      (Math.abs(cC - bC) === 1 && cR === bR);

    if (!adjacent) return;

    const newPieces = pieces.map(p => {
      if (p.id === clicked.id) return { ...p, row: bR, col: bC };
      if (p.id === blank.id) return { ...p, row: cR, col: cC };
      return p;
    });

    setPieces(newPieces);
    setMoves(m => m + 1);

    const solved = newPieces.every(p => {
      const expectedRow = Math.floor(p.id / 3);
      const expectedCol = p.id % 3;
      return p.row === expectedRow && p.col === expectedCol;
    });
    setIsSolved(solved);
  };

  useEffect(() => {
    if (imagePieces.length === 9) initializeGame();
  }, [imagePieces]);

  return { pieces, moves, isSolved, movePiece, resetGame: initializeGame };
};