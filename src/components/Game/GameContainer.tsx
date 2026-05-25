import { Suspense, lazy } from 'react';

const GameEngine = lazy(() => import('./GameEngine'));

interface GameContainerProps {
  width?: number;
  height?: number;
}

export default function GameContainer({ width, height }: GameContainerProps) {
  return (
    <Suspense
      fallback={
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: width || 800,
            height: height || 600,
            background: '#0B0B0B',
            border: '2px solid #00F5FF',
            borderRadius: '8px',
            color: '#00F5FF',
            fontFamily: 'Orbitron, monospace',
          }}
        >
          CARGANDO MOTOR DE JUEGO...
        </div>
      }
    >
      <GameEngine width={width} height={height} />
    </Suspense>
  );
}