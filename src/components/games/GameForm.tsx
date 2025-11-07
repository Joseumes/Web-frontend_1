import React, { useState, useEffect } from 'react';

interface FormData {
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
}

interface Props {
  initialGame?: {
    _id: string;
    nombre: string;
    descripcion: string;
    costo: number;
    icono: string;
    categoria: string;
    esGratuito: boolean;
  } | null;
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

export const GameForm = ({ initialGame, onSubmit, onCancel }: Props) => {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    descripcion: '',
    costo: 0,
    icono: '',
    categoria: 'Acción',
    esGratuito: true,
  });

  useEffect(() => {
    if (initialGame) {
      setFormData({
        nombre: initialGame.nombre,
        descripcion: initialGame.descripcion,
        costo: initialGame.costo,
        icono: initialGame.icono,
        categoria: initialGame.categoria,
        esGratuito: initialGame.esGratuito,
      });
    } else {
      setFormData({
        nombre: '',
        descripcion: '',
        costo: 0,
        icono: '',
        categoria: 'Acción',
        esGratuito: true,
      });
    }
  }, [initialGame]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'costo') {
      setFormData(prev => ({ ...prev, costo: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-2xl p-[2px] w-full max-w-lg relative">
        <div className="bg-white rounded-3xl p-6">
          <button
            onClick={onCancel}
            className="absolute top-4 right-6 text-gray-500 hover:text-red-500 text-2xl font-bold"
          >
            ✕
          </button>

          <h2 className="text-3xl font-extrabold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">
            {initialGame ? 'Editar Juego' : 'Crear Juego'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-gray-700">
            <input
              name="nombre"
              placeholder="Nombre del juego"
              className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
            <textarea
              name="descripcion"
              placeholder="Descripción del juego"
              className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={formData.descripcion}
              onChange={handleChange}
              required
            />
            <input
              name="icono"
              placeholder="URL del ícono "
              className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={formData.icono}
              onChange={handleChange}
              required
            />
            <input
              name="categoria"
              placeholder="Categoría (Ej. Acción, Aventura...)"
              className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={formData.categoria}
              onChange={handleChange}
              required
            />

            <div className="flex items-center justify-between bg-gray-100 p-3 rounded-xl border border-gray-300">
              <label className="flex items-center gap-2 text-sm">
                <span className="text-gray-800 font-medium">¿Es gratuito?</span>
                <input
                  type="checkbox"
                  name="esGratuito"
                  checked={formData.esGratuito}
                  onChange={handleChange}
                />
              </label>
            </div>

            {!formData.esGratuito && (
              <input
                name="costo"
                type="number"
                step="0.01"
                placeholder="Costo (Q)"
                className="w-full bg-gray-100 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                value={formData.costo}
                onChange={handleChange}
                min="0"
                required
              />
            )}

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold"
                onClick={onCancel}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-semibold"
              >
                {initialGame ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
