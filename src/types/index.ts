export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
  juegosComprados: string[];
  createdAt: string;
}

export interface Juego {
  id: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
  createdAt: string;
}
export interface CarritoItem {
  juego: Juego;
  cantidad: number;
}

export interface Ranking {
  juegoId: string;
  nombreJuego: string;
  jugadores: {
    nombreUsuario: string;
    puntaje: number;
    fecha: string;
  }[];
}
export interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface GameState {
  balloonPop: {
    score: number;
    timeLeft: number;
    isPlaying: boolean;
    balloons: Balloon[];
  };
  puzzle: {
    moves: number;
    isPlaying: boolean;
    tiles: (number | null)[];
    isComplete: boolean;
  };
}
export interface Balloon {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
}