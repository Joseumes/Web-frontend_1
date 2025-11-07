import { useEffect, useState } from 'react';
import { juegosAPI, rankingAPI } from '../services/api';
import { useAuthStore } from '../stores/useAuthStore';
import { useCartStore } from '../stores/useCartStore';
import { HeroSection } from '../components/home/HeroSection';
import { RankingsSection } from '../components/home/RankingsSection';
import { GameFilters } from '../components/home/GameFilters';
import { GameGrid } from '../components/home/GameGrid';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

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

export const HomePage = () => {
  const [juegos, setJuegos] = useState<Juego[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('todos');
  const [rankings, setRankings] = useState<{ [key: string]: Ranking }>({});

  const { usuario, isAuthenticated } = useAuthStore();
  const { addItem } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJuegos = async () => {
      try {
        const res = await juegosAPI.getAll();
        setJuegos(res.data);
      } catch (err) {
        console.error('Error al cargar juegos:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJuegos();
  }, []);

  useEffect(() => {
    if (!juegos.length) return;
    const fetchRankings = async () => {
      const results = await Promise.allSettled(
        juegos.map(async (j) => {
          try {
            const res = await rankingAPI.getByGame(j._id);
            return { id: j._id, data: res.data };
          } catch (err: any) {
            if (err.response?.status !== 404) console.error(`Ranking error: ${j.nombre}`, err);
            return { id: j._id, data: null };
          }
        })
      );
      const newRankings: { [key: string]: Ranking } = {};
      results.forEach(r => {
        if (r.status === 'fulfilled' && r.value.data) {
          newRankings[r.value.id] = r.value.data;
        }
      });
      setRankings(newRankings);
    };
    fetchRankings();
  }, [juegos]);

  const juegosFiltrados = juegos.filter(j =>
    filtro === 'todos' ? true :
    filtro === 'gratis' ? j.esGratuito :
    filtro === 'pago' ? !j.esGratuito :
    j.categoria === filtro
  );

  const handlePlay = (juego: Juego) => {
    if (juego.esGratuito) {
      if (juego.nombre.toLowerCase().includes('balloon')) {
        navigate('/juego/balloon-pop');
      } else {
        if (juego.nombre.toLowerCase().includes('puzzle')) {
          navigate('/juego/puzzle');
        } else {
          alert('Juego gratuito no disponible.');
        }
      }
      return;
    }

    if (!isAuthenticated) {
      toast.error('Inicia sesión para comprar.');
      navigate('/login');
      return;
    }

    const ownsGame = usuario?.juegosComprados?.includes(juego._id);

    if (ownsGame) {
      if (juego.nombre.toLowerCase().includes('puzzle')) {
        navigate('/juego/puzzle');
      } else {
        alert('Juego comprado no disponible.');
      }
    } else {
      addItem(juego);
      toast.info(`"${juego.nombre}" añadido al carrito.`);
      navigate('/carrito');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-purple-500"></span>
      </div>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <HeroSection />
      <RankingsSection juegos={juegos} rankings={rankings} />
      <GameFilters filtro={filtro} onFilterChange={setFiltro} />
      <GameGrid juegos={juegosFiltrados} onPlay={handlePlay} />
    </main>
  );
};