import React, { useEffect, useRef, useState } from 'react';
import CustomizationModal from './CustomizationModal';

const ResponsiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [showModal, setShowModal] = useState(false);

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

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ width: '80vw', height: '65vh', position: 'relative', border: '1px solid gray' }}>
        <canvas
          ref={canvasRef}
          width={canvasSize.width}
          height={canvasSize.height}
          style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        ></canvas>
        <button onClick={openModal} style={{ position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)' }}>Customize</button>
      </div>
      {showModal && <CustomizationModal onClose={closeModal} />}
    </div>
  );
};

export default ResponsiveCanvas;
