
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/useAuthStore';
import { useCartStore } from '../../stores/useCartStore';
import { Button } from '../ui/Button';

export const Header = () => {
  const { usuario, isAuthenticated, logout } = useAuthStore();
  const { getItemCount } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartCount = getItemCount();

  return (
    <header className="navbar bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white shadow-xl">
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold tracking-wide hover:text-yellow-300 transition">
          ARCADE<span className="text-yellow-300">STORE</span>
        </Link>
      </div>

      <div className="flex-none gap-3">
        {isAuthenticated ? (
          <>
            {usuario?.rol === 'usuario' && (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7 text-yellow-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 badge badge-sm badge-error badge-outline text-white animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </label>
                <div
                  tabIndex={0}
                  className="card dropdown-content mt-4 w-56 bg-base-100 shadow-xl rounded-box border border-indigo-300"
                >
                  <div className="card-body p-4">
                    <p className="font-semibold text-gray-700">
                      {cartCount} juego{cartCount !== 1 ? 's' : ''}
                    </p>
                    <Link
                      to="/carrito"
                      className="btn btn-primary btn-sm mt-2 w-full bg-gradient-to-r from-cyan-500 to-blue-600 border-0 text-white"
                    >
                      Ver carrito
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full ring ring-indigo-400 ring-offset-2">
                  <img
                    src="https://i.pravatar.cc/150?img=31"
                    alt="Avatar"
                    className="object-cover"
                  />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-4 z-10 p-3 shadow-lg bg-gray-800 text-white rounded-box w-52 border border-indigo-500"
              >
                <li>
                  <Link to="/perfil" className="hover:text-yellow-300">
                     Mi Perfil
                  </Link>
                </li>
                {usuario?.rol === 'admin' && (
                  <li>
                    <Link to="/admin" className="hover:text-yellow-300">
                       Panel Admin
                    </Link>
                  </li>
                )}
                <li>
                  <Link to="/mis-juegos" className="hover:text-yellow-300">
                    Mis Juegos
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-red-400 hover:text-red-300 w-full text-left"
                  >
                    Cerrar Sesión
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost" className="text-white hover:bg-indigo-700">
                Iniciar Sesión
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold border-0">
                Registrarse
              </Button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
};