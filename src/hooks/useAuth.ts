import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuthStore } from '../stores/useAuthStore';
import { toast } from 'react-toastify';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const loginUser = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authAPI.login(email, password);
      login(res.data.usuario, res.data.token);
      toast.success('¡Bienvenido de nuevo!');
      navigate('/');
    } catch (err: any) {
      const msg = err.response?.data?.msg || 'Error al iniciar sesión';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (nombre: string, email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authAPI.register(nombre, email, password);
      login(res.data.usuario, res.data.token);
      toast.success('¡Registro exitoso!');
      navigate('/');
    } catch (err: any) {
      const msg = err.response?.data?.msg || 'Error al registrarse';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return { loading, loginUser, registerUser };
};