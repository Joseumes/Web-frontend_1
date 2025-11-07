import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';
import { useCartStore } from '../stores/useCartStore';
import { comprasAPI } from '../services/api';
import { Button } from '../components/ui/Button';
import { PaymentModal } from '../components/ui/PaymentModal';
import { toast } from 'react-toastify';
import { useState } from 'react';

export const CartPage = () => {
  const { usuario, isAuthenticated } = useAuthStore();
  const { items, removeItem, clearCart, getTotal } = useCartStore();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Debes iniciar sesión para comprar.');
      navigate('/login');
      return;
    }
    if (items.length === 0) {
      toast.error('Tu carrito está vacío.');
      return;
    }
    setIsModalOpen(true);
  };

  const processPayment = async () => {
    setIsProcessing(true);
    try {
      const compraItems = items.map(item => ({
        juegoId: item.juego._id,
        costo: item.juego.costo,
      }));

      await comprasAPI.create(compraItems);

      useAuthStore.getState().updateUser({
        juegosComprados: [...(usuario?.juegosComprados || []), ...items.map(i => i.juego._id)],
      });

      toast.success('¡Compra realizada con éxito!');
      clearCart();
      setIsModalOpen(false);
      navigate('/mis-juegos');
    } catch (err: any) {
      toast.error(err.response?.data?.msg || 'Error al procesar la compra.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold">Inicia sesión para ver tu carrito</h2>
        <Link to="/login" className="btn btn-primary mt-4">Iniciar Sesión</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-xl mb-4">Tu carrito está vacío.</p>
        <Link to="/">
          <Button>Explorar Juegos</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Mi Carrito</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.juego._id} className="card bg-base-100 shadow-xl p-4 flex items-center gap-4">
              <img src={item.juego.icono} alt={item.juego.nombre} className="w-16 h-16 rounded object-cover" />
              <div className="flex-1">
                <h3 className="font-bold">{item.juego.nombre}</h3>
                <p className="text-sm opacity-80">{item.juego.descripcion}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">
                  {item.juego.esGratuito ? 'GRATIS' : `Q ${item.juego.costo.toFixed(2)}`}
                </p>
                <Button variant="ghost" size="sm" className="text-error" onClick={() => removeItem(item.juego._id)}>
                  Eliminar
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="card bg-base-100 shadow-xl p-6 h-fit">
          <h2 className="font-bold text-lg mb-3">Resumen</h2>
          <div className="flex justify-between mb-2">
            <span>Total:</span>
            <span className="font-bold">Q {getTotal().toFixed(2)}</span>
          </div>
          <Button className="w-full mt-4" onClick={handleCheckout}>
            Proceder al Pago
          </Button>
          <p className="text-xs text-center mt-2 text-gray-500">Método de pago ficticio</p>
        </div>
      </div>

      {isModalOpen && (
        <PaymentModal
          items={items}
          total={getTotal()}
          onClose={() => setIsModalOpen(false)}
          onPaymentSuccess={processPayment}
          isProcessing={isProcessing}
        />
      )}
    </div>
  );
};