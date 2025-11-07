import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';

export const RegisterPage = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading, registerUser } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(nombre, email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="card w-full max-w-md bg-white shadow-2xl rounded-2xl border border-indigo-100">
        <div className="card-body p-8">
          <h2 className="text-center text-2xl font-bold text-gray-800 mb-2">
            Crear Cuenta
          </h2>
          <p className="text-center text-gray-500 text-sm mb-6">
            Únete a ARCADESTORE y empieza a jugar hoy
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label text-gray-700">
                <span className="label-text">Nombre Completo</span>
              </label>
              <input
                type="text"
                placeholder="Juan Pérez"
                className="input input-bordered w-full focus:ring-2 focus:ring-purple-400"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label text-gray-700">
                <span className="label-text">Correo Electrónico</span>
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="input input-bordered w-full focus:ring-2 focus:ring-purple-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label text-gray-700">
                <span className="label-text">Contraseña</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full focus:ring-2 focus:ring-purple-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-0 hover:from-purple-700 hover:to-indigo-700"
              loading={loading}
              disabled={loading}
            >
              Registrarse
            </Button>
          </form>

          <div className="divider text-gray-400">O</div>

          <p className="text-center text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="link link-primary font-medium hover:text-purple-600">
              Inicia Sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};