import { Button } from '../ui/Button';

interface Props {
  filtro: string;
  onFilterChange: (filtro: string) => void;
}

export const GameFilters = ({ filtro, onFilterChange }: Props) => {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
      <h2 className="text-2xl font-bold text-gray-800">Catálogo de Juegos</h2>
      <div className="flex flex-wrap gap-2">
        {['todos', 'gratis', 'pago'].map((f) => (
          <Button
            key={f}
            variant={filtro === f ? 'primary' : 'ghost'}
            onClick={() => onFilterChange(f)}
            className="capitalize"
          >
            {f === 'todos' ? 'Todos' : f === 'gratis' ? 'Gratuitos' : 'De Pago'}
          </Button>
        ))}
      </div>
    </div>
  );
};