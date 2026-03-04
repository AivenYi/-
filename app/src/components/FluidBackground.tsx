import { useEffect, useRef } from 'react';
import paper from 'paper';

const FluidBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Initialize Paper.js
    paper.setup(canvasRef.current);

    const view = paper.view;
    const width = view.size.width;
    const height = view.size.height;
    const center = view.center;

    // Configuration
    const blobCount = 3;
    const colors = ['#D4C5B9', '#B5C4B1', '#C9B8A8']; // Morandi colors
    const blobs: paper.Path[] = [];

    // Create blobs
    for (let i = 0; i < blobCount; i++) {
      const path = new paper.Path.Circle({
        center: center.add(new paper.Point(
          (Math.random() - 0.5) * width * 0.5,
          (Math.random() - 0.5) * height * 0.5
        )),
        radius: Math.min(width, height) * (0.2 + Math.random() * 0.2),
        fillColor: colors[i % colors.length]
      });
      
      // Style for glass/fluid look
      path.opacity = 0.6;
      path.blendMode = 'multiply';
      
      blobs.push(path);
    }

    // Animation frame
    const onFrame = (event: any) => {
      blobs.forEach((blob, i) => {
        // Slow, viscous movement
        const time = event.time;
        const delta = Math.sin(time + i) * 0.5;
        
        // Slight position shift
        blob.position = blob.position.add(new paper.Point(
          Math.sin(time * 0.5 + i) * 0.5,
          Math.cos(time * 0.4 + i) * 0.5
        ));

        // Smooth reshaping (wobble)
        // Note: For a true fluid simulation we'd manipulate segments, 
        // but simple scaling/rotation works for a background effect
        blob.rotate(Math.sin(time * 0.1) * 0.1);
        
        // Keep within bounds (softly)
        const vector = center.subtract(blob.position);
        blob.position = blob.position.add(vector.multiply(0.001));
      });
    };

    view.onFrame = onFrame;

    // Handle resize
    const onResize = () => {
      view.viewSize = new paper.Size(window.innerWidth, window.innerHeight);
    };
    
    view.onResize = onResize;

    return () => {
      paper.project.remove();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full opacity-40 pointer-events-none mix-blend-multiply filter blur-3xl"
      style={{ background: '#fef5e7' }} // Cream background base
    />
  );
};

export default FluidBackground;
