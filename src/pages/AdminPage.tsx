import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { juegosAPI } from '../services/api';
import { GameForm } from '../components/games/GameForm';
import { Button } from '../components/ui/Button';
import { toast } from 'react-toastify';

interface Juego {
  _id: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
}

export const AdminPage = () => {
  const { usuario } = useAuthStore();
  const navigate = useNavigate();

  const [juegos, setJuegos] = useState<Juego[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState<Juego | null>(null);

  useEffect(() => {
    if (usuario?.rol !== 'admin') {
      toast.error('Acceso denegado');
      navigate('/');
    }
  }, [usuario, navigate]);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await juegosAPI.getAll();
        setJuegos(res.data);
      } catch {
        toast.error('Error al cargar juegos');
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  const handleSubmit = async (data: Partial<Juego>) => {
    try {
      if (editingGame) {
        await juegosAPI.update(editingGame._id, data);
        toast.success('Juego actualizado');
      } else {
        await juegosAPI.create(data);
        toast.success('Juego creado');
      }
      setShowForm(false);
      setEditingGame(null);
      const res = await juegosAPI.getAll();
      setJuegos(res.data);
    } catch (err: any) {
      const msg = err.response?.data?.msg || 'Error al guardar el juego';
      toast.error(msg);
    }
  };

  const handleEdit = (juego: Juego) => {
    setEditingGame(juego);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar?')) return;
    try {
      await juegosAPI.delete(id);
      toast.success('Eliminado');
      setJuegos(juegos.filter(j => j._id !== id));
    } catch {
      toast.error('Error al eliminar');
    }
  };

  if (usuario?.rol !== 'admin') return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <Button onClick={() => { setEditingGame(null); setShowForm(true); }}>
          + Nuevo Juego
        </Button>
      </div>

      {showForm && (
        <div className="mb-8">
          <GameForm
            initialGame={editingGame}
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Icono</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Costo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {juegos.map(j => (
              <tr key={j._id}>
                <td><img src={j.icono} alt={j.nombre} className="w-10 h-10 rounded" /></td>
                <td>{j.nombre}</td>
                <td>{j.categoria}</td>
                <td>
                  {j.esGratuito ? (
                    <span className="badge badge-success">GRATIS</span>
                  ) : (
                    <span>Q {j.costo.toFixed(2)}</span>
                  )}
                </td>
                <td>
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(j)}>
                    Editar
                  </Button>
                  <Button size="sm" variant="ghost" className="text-error" onClick={() => handleDelete(j._id)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};