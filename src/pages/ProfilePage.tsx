import { useState } from 'react';
import { useAuthStore } from '../stores/useAuthStore';

const EMOJI_AVATARS = ['😀', '😎', '🤓', '🥳', '🦸‍♂️', '🧙‍♀️', '👾', '🐉'];

export const ProfilePage = () => {
  const { usuario, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);

  if (!usuario) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <span className="loading loading-spinner loading-lg text-purple-400"></span>
      </div>
    );
  }

  const handleAvatarSelect = (emoji: string) => {
    updateUser({ avatarUrl: emoji });
    setIsEditing(false);
  };

  const currentAvatar = usuario.avatarUrl || EMOJI_AVATARS[0];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="card bg-gray-900 border border-purple-700 shadow-lg rounded-3xl w-full max-w-4xl mx-auto p-10">
        <h2 className="text-4xl font-extrabold text-center mb-8 text-purple-400">
          Mi Perfil 
        </h2>

        <div className="flex flex-col items-center mb-8">
          <div className="w-32 h-32 flex items-center justify-center text-7xl bg-gray-800 rounded-full ring-4 ring-purple-500 mb-5 select-none text-white">
            {currentAvatar}
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-5 py-2 rounded-full bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700"
            >
              Cambiar avatar 
            </button>
          ) : (
            <div className="w-full text-center">
              <div className="grid grid-cols-4 gap-4 mb-5 justify-items-center">
                {EMOJI_AVATARS.map((emoji, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleAvatarSelect(emoji)}
                    className="w-16 h-16 flex items-center justify-center text-3xl bg-gray-800 rounded-full cursor-pointer hover:bg-purple-700 text-white"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <button
                onClick={() => setIsEditing(false)}
                className="text-gray-400 text-sm font-semibold hover:text-gray-200"
              >
                Cancelar 
              </button>
            </div>
          )}
        </div>

        <div className="space-y-5 text-gray-200 bg-gray-800 p-10 rounded-2xl">
          <InfoRow label=" Nombre" value={usuario.nombre} />
          <InfoRow label=" Email" value={usuario.email} />
          <div className="flex justify-between items-center text-lg">
            <span className="font-semibold"> Rol</span>
            <span className="bg-purple-600 text-white px-4 py-1.5 rounded-full text-sm font-medium">
              {usuario.rol}
            </span>
          </div>
          <InfoRow
            label="Miembro desde"
            value={new Date(usuario.createdAt).toLocaleDateString('es-ES')}
          />
          <InfoRow
            label="Juegos Comprados"
            value={usuario.juegosComprados?.length || 0}
          />
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex justify-between border-b border-purple-800 pb-2 text-lg">
    <span className="font-semibold">{label}</span>
    <span>{value}</span>
  </div>
);
