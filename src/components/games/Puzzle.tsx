import { useState} from 'react';
import { useAuthStore } from '../../stores/useAuthStore';
import { rankingAPI } from '../../services/api';
import { toast } from 'react-toastify';
import {PuzzleBoard} from './PuzzleBoard';
import {SolutionModal} from './SolutionModal';


interface PuzzleProps {
  juegoId: string;
}

import piece0 from '../../assets/images/img1.jpg';
import piece1 from '../../assets/images/img2.jpg';
import piece2 from '../../assets/images/img3.jpg';
import piece3 from '../../assets/images/img4.jpg';
import piece4 from '../../assets/images/img5.jpg';
import piece5 from '../../assets/images/img6.jpg';
import piece6 from '../../assets/images/img7.jpg';
import piece7 from '../../assets/images/img8.jpg';
import piece8 from '../../assets/images/img9.jpg';

export const Puzzle = ({ juegoId }: PuzzleProps) => {
  const { usuario } = useAuthStore();
  const [showSolution, setShowSolution] = useState(false);
  const imagePieces = [
    piece0, piece1, piece2,
    piece3, piece4, piece5,
    piece6, piece7, piece8,
  ];

  const onGameComplete = async (moves: number) => {
    if (!usuario) {
      toast.error('Inicia sesión para guardar tu puntaje.');
      return;
    }

    const nombre = usuario.nombre || usuario.email.split('@')[0] || 'Anónimo';
    try {
      await rankingAPI.create(juegoId, moves, nombre);
      toast.success('¡Puntaje guardado en ranking!');
    } catch (err: any) {
      toast.error(err.response?.data?.msg || 'Error al guardar');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-purple-500 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800"> Puzzle</h1>
            <button
              onClick={() => setShowSolution(true)}
              className="btn btn-sm btn-primary"
            >
              Ver solución
            </button>
          </div>
        </div>

        <PuzzleBoard
          imagePieces={imagePieces}
          juegoId={juegoId}
          onGameComplete={onGameComplete}
        />

        <SolutionModal
          isOpen={showSolution}
          onClose={() => setShowSolution(false)}
          imagePieces={imagePieces}
        />
      </div>
    </div>
  );
};