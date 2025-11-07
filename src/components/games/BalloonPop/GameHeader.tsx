interface Props {
  score: number;
  timeLeft: number;
  onRestart: () => void;
}

const GameHeader = ({ score, timeLeft, onRestart }: Props) => {
  return (
    <div className="flex justify-between items-center bg-white/80 backdrop-blur rounded-2xl p-4 mb-4 shadow">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">🎈 Balloon Pop</h1>
        <p className="text-sm text-gray-600">Reventa globos en 30 segundos</p>
      </div>
      <div className="flex gap-4">
        <div className="px-4 py-2 bg-indigo-100 rounded-lg font-semibold text-indigo-700">
          Puntaje: <span className="font-bold">{score}</span>
        </div>
        <div className="px-4 py-2 bg-cyan-100 rounded-lg font-semibold text-cyan-700">
          Tiempo: <span className="font-bold">{timeLeft}s</span>
        </div>
        <button
          onClick={onRestart}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition"
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
};

export default GameHeader;