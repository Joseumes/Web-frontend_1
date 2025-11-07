import { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { useAuthStore } from '../../../stores/useAuthStore';
import { rankingAPI } from '../../../services/api';
import { toast } from 'react-toastify';
import GameHeader from './GameHeader';
import GameArea from './GameArea';
import GameOver from './GameOver';
import Balloon from './Balloon';

export interface BalloonType {
  id: string;
  x: number;
  y: number;
  size: number;
  timeoutId: number | null;
}

interface BalloonPopProps {
  juegoId: string;
}

export const BalloonPop = ({ juegoId }: BalloonPopProps) => {
  const { usuario } = useAuthStore();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [balloons, setBalloons] = useState<BalloonType[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRanking, setShowRanking] = useState(false);
  const [showStartScreen, setShowStartScreen] = useState(true);

  const areaRef = useRef<HTMLDivElement | null>(null);
  const [areaSize, setAreaSize] = useState({ width: 0, height: 0, left: 0, top: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = areaRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setAreaSize({ width: rect.width, height: rect.height, left: rect.left, top: rect.top });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const spawnBalloon = useCallback(() => {
    if (!isPlaying) return;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const size = Math.floor(Math.random() * 76) + 25;

    const maxX = Math.max((areaSize.width || window.innerWidth) - size - 20, 20);
    const maxY = Math.max((areaSize.height || window.innerHeight) - size - 20, 20);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    const timeoutId = window.setTimeout(() => {
      setBalloons(prev => prev.filter(b => b.id !== id));
    }, 2000);

    setBalloons(prev => [...prev, { id, x, y, size, timeoutId }]);
  }, [isPlaying, areaSize]);

  const popBalloon = (id: string) => {
    if (!isPlaying) return;
    const balloonToPop = balloons.find(b => b.id === id);
    if (!balloonToPop) return; 

    if (balloonToPop.timeoutId != null) {
      clearTimeout(balloonToPop.timeoutId);
    }
    setBalloons(prev => prev.filter(b => b.id !== id));
    setScore(prev => prev + 1);
    spawnBalloon();
  };

  const endGame = async () => {
    setIsPlaying(false);
    if (!usuario) {
      toast.error('Inicia sesión para guardar tu puntaje.');
      return;
    }

    const nombre = usuario.nombre || usuario.email.split('@')[0] || 'Anónimo';
    try {
      await rankingAPI.create(juegoId, score, nombre);
      toast.success('Puntaje guardado');
      setShowRanking(true);
    } catch (err: any) {
      toast.error(err.response?.data?.msg || 'Error al guardar');
    }
  };

  const restartGame = () => {
    setScore(0);
    setTimeLeft(30);
    setBalloons([]);
    setShowRanking(false);
    setIsPlaying(true);
    setShowStartScreen(false);
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setBalloons([]);
    setShowRanking(false);
    setShowStartScreen(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    let timer: number | undefined;
    if (isPlaying && timeLeft > 0) {
      timer = window.setTimeout(() => setTimeLeft(t => t - 1), 1000);
    } else if (isPlaying && timeLeft === 0) {
      endGame();
    }
    return () => {
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [isPlaying, timeLeft]);

  useEffect(() => {
    if (!isPlaying) return;
    spawnBalloon();
    const interval = window.setInterval(spawnBalloon, 2000);
    return () => clearInterval(interval);
  }, [isPlaying, spawnBalloon]);

  useEffect(() => {
    return () => {
      balloons.forEach(b => {
        if (b.timeoutId != null) clearTimeout(b.timeoutId);
      });
    };
  }, [balloons]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-blue-500 flex items-center justify-center p-6">
      {showStartScreen ? (
        <div className="bg-white/80 rounded-2xl shadow-lg p-10 text-center max-w-md w-full">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">🎈 Balloon Pop 🎈</h1>
          <p className="text-gray-700 mb-6">
            Revienta todos los globos que puedas antes de que acabe el tiempo.
          </p>
          <button
            onClick={startGame}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition"
          >
            Jugar
          </button>
        </div>
      ) : (
        <div className="max-w-6xl w-full h-[80vh] flex flex-col justify-between">
          <GameHeader score={score} timeLeft={timeLeft} onRestart={restartGame} />

          {showRanking ? (
            <GameOver score={score} onRestart={restartGame} />
          ) : (
            <div
              ref={areaRef}
              className="relative flex-1 rounded-lg overflow-hidden shadow-inner bg-gradient-to-b from-white/40 to-blue-100 border border-blue-300"
            >
              <GameArea />

              {balloons.map(balloon => (
                <Balloon
                  key={balloon.id}
                  balloon={balloon}
                  onPop={() => popBalloon(balloon.id)}
                  disabled={!isPlaying}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BalloonPop;