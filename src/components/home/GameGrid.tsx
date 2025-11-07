import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';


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
interface Props {
  juegos: Juego[];
  onPlay: (juego: Juego) => void;
}

export const GameGrid = ({ juegos, onPlay }: Props) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {juegos.map((juego) => (
        <div
          key={juego._id}
          className="card bg-gray-50 hover:bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-xl border border-gray-200"
        >
          <figure className="px-4 pt-4">
            <img
              src={juego.icono}
              alt={juego.nombre}
              className="h-32 w-32 object-cover mx-auto rounded-xl shadow-sm"
              onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/128?text=🎮')}
            />
          </figure>
          <div className="card-body items-center text-center p-4">
            <h2 className="font-bold text-lg text-gray-800">{juego.nombre}</h2>
            <p className="text-sm text-gray-600 h-12 overflow-hidden mt-1">{juego.descripcion}</p>
            <div className="card-actions justify-between w-full mt-3">
              {juego.esGratuito ? (
                <span className="badge badge-success badge-sm">GRATIS</span>
              ) : (
                <span className="badge badge-primary badge-sm">Q {juego.costo.toFixed(2)}</span>
              )}
            </div>
            <div className="flex gap-2 w-full mt-3">
              <Link to={`/juego/${juego._id}`} className="flex-1">
                <Button size="sm" className="w-full">Detalles</Button>
              </Link>
              <Button size="sm" variant="accent" className="flex-1" onClick={() => onPlay(juego)}>
                JUGAR
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};