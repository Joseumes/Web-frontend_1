import {useEffect} from 'react';
import { usePuzzle } from '../../hooks/usePuzzle';
import {PuzzlePiece} from './PuzzlePiece';

interface PuzzleBoardProps {
  imagePieces: string[];
  juegoId: string;
  onGameComplete: (moves: number) => void;
}

export const  PuzzleBoard = ({ imagePieces, onGameComplete }: PuzzleBoardProps) => {
  const { pieces, moves, isSolved, movePiece, resetGame } = usePuzzle(imagePieces);

  useEffect(() => {
    if (isSolved) {
      onGameComplete(moves);
    }
  }, [isSolved, moves, onGameComplete]);

  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="text-xl font-semibold">
          Movimientos: <span className="text-purple-700">{moves}</span>
        </div>
        <button onClick={resetGame} className="btn btn-sm btn-primary">
          {isSolved ? 'Jugar de nuevo' : 'Reiniciar'}
        </button>
      </div>

      {isSolved ? (
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold text-green-600">¡Felicidades!</h2>
          <p className="text-gray-700">Completaste el puzzle en {moves} movimientos.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 bg-gray-300 p-2 rounded-xl mx-auto w-fit">
          {pieces.map(piece => (
            <PuzzlePiece
              key={piece.id}
              piece={piece}
              onClick={() => movePiece(piece)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
