import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { juegosAPI } from '../services/api';
import { Button } from '../components/ui/Button';

export const MyGamesPage = () => {
  const { usuario } = useAuthStore();
  const navigate = useNavigate();

  const [juegosComprados, setJuegosComprados] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const handlePlay = (juego: any) => {
    const ownsGame = usuario?.juegosComprados?.some(id => id === juego._id);
    if (!ownsGame) {
      alert('Debes comprar este juego para jugar.');
      return;
    }

    if (juego.nombre.toLowerCase().includes('balloon')) {
      navigate('/juego/balloon-pop');
    } else if (juego.nombre.toLowerCase().includes('puzzle')) {
      navigate('/juego/puzzle');
    } else {
      alert('Este juego aún no está disponible para jugar.');
    }
  };

  useEffect(() => {
    const cargarJuegos = async () => {
      if (!usuario?.juegosComprados?.length) {
        setLoading(false);
        return;
      }

      try {
        const promesas = usuario.juegosComprados.map(id => juegosAPI.getById(id));
        const resultados = await Promise.all(promesas);
        setJuegosComprados(resultados.map(r => r.data));
      } catch (err) {
        console.error('Error al cargar juegos:', err);
      } finally {
        setLoading(false);
      }
    };

    cargarJuegos();
  }, [usuario]);

  if (!usuario) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl">Debes iniciar sesión para ver esta página.</p>
        <Button onClick={() => navigate('/login')}>
          Iniciar Sesión
        </Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (juegosComprados.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Mi Colección de Juegos</h1>
        <p className="text-lg mb-6">Aún no has comprado ningún juego.</p>
        <Button onClick={() => navigate('/')}>
          Explorar Tienda
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Mi Colección de Juegos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {juegosComprados.map((juego) => (
          <div key={juego._id} className="card bg-white shadow-lg rounded-xl border border-gray-200 p-4">
            <figure className="flex justify-center mb-3">
              <img
                src={juego.icono || 'https://via.placeholder.com/128?text=🎮'}
                alt={juego.nombre}
                className="w-20 h-20 object-cover rounded"
                onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/128?text=🎮')}
              />
            </figure>
            <h2 className="font-bold text-center text-gray-800 mb-3">{juego.nombre}</h2>
            <Button
              size="sm"
              variant="accent"
              className="w-full"
              onClick={() => handlePlay(juego)}
            >
              JUGAR
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};