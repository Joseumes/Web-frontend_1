interface PuzzlePiece {
  id: number;
  imagePart: string;
  row: number;
  col: number;
  isBlank: boolean;
}

interface Props {
  piece: PuzzlePiece;
  onClick: () => void;
}

export const PuzzlePiece = ({ piece, onClick }: Props) => {
  if (piece.isBlank) {
    return (
      <div
        className="w-24 h-24 bg-white border-2 border-dashed border-gray-400"
        style={{ gridRow: piece.row + 1, gridColumn: piece.col + 1 }}
      />
    );
  }

  return (
    <div
      className="w-24 h-24 cursor-pointer hover:scale-105 transition-transform border-2 border-white shadow-sm"
      style={{ gridRow: piece.row + 1, gridColumn: piece.col + 1 }}
      onClick={onClick}
    >
      <img
        src={piece.imagePart}
        alt={`Pieza ${piece.id}`}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default PuzzlePiece;