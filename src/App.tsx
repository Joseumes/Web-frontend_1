
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';

import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { BalloonPop } from './components/games/BalloonPop/BalloonPop';
import { Puzzle } from './components/games/Puzzle';
import { CartPage } from './pages/CartPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';
import { MyGamesPage } from './pages/MyGamesPage';

const BALLOON_POP_ID = '6907b4265a23647ee41f008d';
const PUZZLE_ID = '6907b4265a23647ee41f008e';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-base-200">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/juego/balloon-pop" element={<BalloonPop juegoId={BALLOON_POP_ID} />} />
            <Route path="/juego/puzzle" element={<Puzzle juegoId={PUZZLE_ID} />} />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="/perfil" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/mis-juegos" element={<MyGamesPage />} />
          </Routes>
        </main>
        <ToastContainer />
      </div>
    </Router>
  );
}