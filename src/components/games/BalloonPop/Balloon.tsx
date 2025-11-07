interface BalloonType {
  id: string;
  x: number;
  y: number;
  size: number;
  timeoutId: any;
}

interface Props {
  balloon: BalloonType;
  onPop: () => void;
  disabled: boolean;
}

const Balloon = ({ balloon, onPop, disabled }: Props) => {
  const hue = (balloon.size * 7) % 360;
  const fontSize = Math.max(12, balloon.size / 3);

  return (
    <button
      style={{
        position: 'absolute',
        left: `${balloon.x}px`,
        top: `${balloon.y}px`,
        width: `${balloon.size}px`,
        height: `${balloon.size}px`,
        borderRadius: '50%',
        background: `linear-gradient(180deg, hsl(${hue}, 80%, 60%), hsl(${(hue + 40) % 360}, 60%, 40%))`,
        border: '2px solid rgba(0,0,0,0.3)',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        userSelect: 'none',
      }}
      onClick={onPop}
      disabled={disabled}
      aria-label="Globo"
    >
      <span style={{ fontSize: `${fontSize}px` }}>🎈</span>
    </button>
  );
};

export default Balloon;