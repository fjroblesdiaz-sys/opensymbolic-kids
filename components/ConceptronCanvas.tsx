
import React, { useRef, useEffect } from 'react';
import { Conceptron, Shape } from '../types';

interface ConceptronCanvasProps {
  conceptron: Conceptron | null;
}

const ConceptronCanvas: React.FC<ConceptronCanvasProps> = ({ conceptron }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();

  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape, x: number, y: number, size: number) => {
    ctx.beginPath();
    switch (shape) {
      case 'circle':
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        break;
      case 'square':
        ctx.rect(x - size / 2, y - size / 2, size, size);
        break;
      case 'triangle':
        ctx.moveTo(x, y - size / 2);
        ctx.lineTo(x - size / 2, y + size / 2);
        ctx.lineTo(x + size / 2, y + size / 2);
        ctx.closePath();
        break;
    }
    ctx.fill();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !conceptron) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let startTime = Date.now();
    const render = () => {
      const elapsedTime = Date.now() - startTime;
      const width = canvas.width;
      const height = canvas.height;
      
      ctx.clearRect(0, 0, width, height);

      const baseSize = Math.min(width, height) * 0.4;
      
      // Animation calculations
      let scale = 1;
      let yOffset = 0;
      let currentOpacity = conceptron.opacityBase;

      if (conceptron.animationMode === 'breathing') {
        scale = 1 + Math.sin(elapsedTime / 2000) * 0.05;
        currentOpacity = conceptron.opacityBase + Math.sin(elapsedTime / 2000) * (1 - conceptron.opacityBase);
      } else if (conceptron.animationMode === 'pulse') {
        const pulse = Math.abs(Math.sin(elapsedTime / 500));
        scale = 1 + pulse * 0.1;
      }

      if (conceptron.animationMode === 'float') {
        yOffset = Math.sin(elapsedTime / 3000) * 10;
      }
      
      const size = baseSize * scale;
      const x = width / 2;
      const y = height / 2 + yOffset;

      // Draw halo/glow
      ctx.shadowBlur = 40;
      ctx.shadowColor = conceptron.color;
      
      // Draw shape
      ctx.globalAlpha = currentOpacity;
      ctx.fillStyle = conceptron.color;
      drawShape(ctx, conceptron.shape, x, y, size);

      // Reset shadows and alpha for next frame
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      
      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [conceptron]);

  return (
    <div className="w-full h-full aspect-square max-w-xs p-2">
      {conceptron ? (
         <canvas ref={canvasRef} className="w-full h-full" width="300" height="300"></canvas>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-500">
          Esperando una selección...
        </div>
      )}
    </div>
  );
};

export default ConceptronCanvas;
