import React from 'react';

interface Juego {
  id: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
}

interface CarritoItem {
  juego: Juego;
  cantidad: number;
}

interface PaymentModalProps {
  items: CarritoItem[];
  total: number;
  onClose: () => void;
  onPaymentSuccess: () => void;
  isProcessing: boolean;
}

export const PaymentModal = ({
  items,
  total,
  onClose,
  onPaymentSuccess,
  isProcessing,
}: PaymentModalProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPaymentSuccess();
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box w-11/12 max-w-2xl">
        <h3 className="font-bold text-xl mb-4">Procesar Compra</h3>

        <div className="bg-base-200 rounded-lg p-4 mb-4 max-h-60 overflow-y-auto">
          {items.map((item) => (
            <div key={item.juego.id} className="flex items-center gap-3 mb-2">
              <img src={item.juego.icono} alt={item.juego.nombre} className="w-12 h-12 rounded object-cover" />
              <div className="flex-1">
                <p className="font-medium">{item.juego.nombre}</p>
              </div>
              <span className="font-bold">Q {item.juego.costo.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-control mb-3">
            <input type="text" placeholder="Nombre en la tarjeta" className="input input-bordered" required disabled={isProcessing} />
          </div>
          <div className="form-control mb-3">
            <input type="text" placeholder="1234 5678 9012 3456" className="input input-bordered" required disabled={isProcessing} />
          </div>
          <div className="flex gap-3 mb-4">
            <input type="text" placeholder="MM/AA" className="input input-bordered flex-1" required disabled={isProcessing} />
            <input type="text" placeholder="CVV" className="input input-bordered w-24" required disabled={isProcessing} />
          </div>

          <div className="divider"></div>
          <div className="flex justify-between text-xl font-bold mb-4">
            <span>Total:</span>
            <span className="text-primary">Q {total.toFixed(2)}</span>
          </div>

          <div className="modal-action">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isProcessing}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={isProcessing}>
              {isProcessing && <span className="loading loading-spinner loading-sm"></span>}
              Pagar Ahora
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};