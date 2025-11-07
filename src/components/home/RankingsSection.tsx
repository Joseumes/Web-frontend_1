export interface Juego {
  _id: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
  createdAt: string;
}

export interface Ranking {
  juegoId: string;
  nombreJuego: string;
  jugadores: { nombreUsuario: string; puntaje: number; fecha: string }[];
}

interface Props {
  juegos: Juego[];
  rankings: { [key: string]: Ranking };
}

export const RankingsSection = ({ juegos, rankings }: Props) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-indigo-800">Tabla de Líderes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {juegos.map((juego) => (
          <div
            key={juego._id}
            className="card bg-gradient-to-br from-indigo-50 to-purple-50 shadow-xl rounded-2xl border border-indigo-200 hover:shadow-2xl transition-shadow"
          >
            <div className="card-body p-5">
              <h3 className="font-bold text-lg text-indigo-700">{juego.nombre}</h3>
              {rankings[juego._id] ? (
                <ul className="mt-4 space-y-2">
                  {rankings[juego._id].jugadores.slice(0, 3).map((jugador, idx) => (
                    <li key={idx} className="flex justify-between items-center py-2 border-b border-indigo-100 last:border-b-0">
                      <span className="font-semibold text-gray-800">#{idx + 1} {jugador.nombreUsuario}</span>
                      <span className="badge badge-sm badge-primary text-white bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-1 rounded-full">
                        {jugador.puntaje} pts
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm mt-3 italic">Sin puntuaciones aún</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};