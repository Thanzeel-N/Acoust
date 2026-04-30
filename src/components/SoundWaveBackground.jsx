import React, { useEffect, useRef } from 'react';

const SoundWaveBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    let time = 0;
    const numLines = 25; // Slightly fewer lines for global background to save performance

    const draw = () => {
      time += 0.003; // Slower movement for global background
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      for (let i = 0; i < numLines; i++) {
        ctx.beginPath();
        
        // Lower opacity for background subtlety
        const opacity = Math.max(0.02, 0.2 - Math.abs((i - numLines/2) / (numLines/2)) * 0.15);
        ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
        ctx.lineWidth = 1;
        
        const phaseOffset = i * 0.08;
        const verticalSpread = (i - numLines / 2) * 4; // Spread out more

        for (let x = 0; x <= width; x += 10) { // Step size increased for performance
          const nx = x / width;
          
          const envelope = Math.pow(Math.sin(nx * Math.PI), 0.6);
          
          const wave1 = Math.sin(nx * 6 + time + phaseOffset) * 150;
          const wave2 = Math.sin(nx * 3 - time * 0.6) * 100;
          const wave3 = Math.sin(nx * 10 + time * 1.2 + phaseOffset * 2) * 50;
          
          const y = centerY + (wave1 + wave2 + wave3 + verticalSpread) * envelope;
            
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none mix-blend-screen opacity-40">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default SoundWaveBackground;
