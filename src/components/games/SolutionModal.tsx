interface Props {
  isOpen: boolean;
  onClose: () => void;
  imagePieces: string[];
}

export const SolutionModal = ({ isOpen, onClose, imagePieces }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="btn btn-sm btn-circle absolute right-4 top-4"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold text-center mb-4 text-black">Solución</h2>
        <div className="grid grid-cols-3 gap-1 mx-auto w-fit">
          {imagePieces.slice(0, 8).map((img, i) => (
            <div key={i} className="w-16 h-16 border border-gray-300 overflow-hidden">
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="w-16 h-16 bg-white border-2 border-dashed border-gray-300"></div>
        </div>
        <div className="text-center mt-4">
          <button onClick={onClose} className="btn btn-primary">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

