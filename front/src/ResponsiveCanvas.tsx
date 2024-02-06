import React, { useEffect, useRef, useState } from 'react';

const ResponsiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const { width, height } = canvasRef.current.parentElement!.getBoundingClientRect();
        setCanvasSize({ width, height });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Trigger initial resize

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div style={{ width: '80vw', height: '65vh', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      ></canvas>
    </div>
  );
};

export default ResponsiveCanvas;
