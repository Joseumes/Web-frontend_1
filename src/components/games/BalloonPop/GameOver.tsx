interface Props {
  score: number;
  onRestart: () => void;
}

const GameOver = ({ score, onRestart }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-white/80 backdrop-blur rounded-2xl p-8">
      <h2 className="text-4xl font-bold text-green-600 mb-4">¡Tiempo terminado!</h2>
      <p className="font-bold text-black text-3xl">
        Puntaje final: <span className="font-extrabold text-black ml-2">{score}</span>
      </p>
      <button
        onClick={onRestart}
        className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition"
      >
        Jugar de nuevo
      </button>
    </div>
  );
};

export default GameOver;