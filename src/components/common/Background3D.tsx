// ====================================================================
// MILAN PLATFORM — 3D INTERACTIVE AMBIENT BACKGROUND
// High-performance Canvas 3D particle universe with mouse parallax,
// constellation filaments, romantic glowing nodes, and GPU acceleration.
// ====================================================================

import React, { useEffect, useRef } from 'react';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  size: number;
  color: string;
  speed: number;
  angle: number;
}

export const Background3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Mouse coordinates for 3D parallax tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - width / 2) * 0.05;
      targetMouseY = (e.clientY - height / 2) * 0.05;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Generate 3D romantic constellation particles
    const PARTICLE_COUNT = Math.min(45, Math.floor(width / 35));
    const particles: Particle3D[] = [];
    const colors = ['#E15B7E', '#800020', '#A855F7', '#EC4899', '#F59E0B', '#38BDF8'];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.2,
        y: (Math.random() - 0.5) * height * 1.2,
        z: Math.random() * 800 + 200,
        baseX: (Math.random() - 0.5) * width * 1.2,
        baseY: (Math.random() - 0.5) * height * 1.2,
        size: Math.random() * 2.5 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 0.002 + 0.001,
        angle: Math.random() * Math.PI * 2,
      });
    }

    const fov = 450; // Field of view depth

    const render = () => {
      // Ease mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render projected 3D nodes
      const projected: { x: number; y: number; scale: number; color: string; size: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;
        p.x = p.baseX + Math.cos(p.angle) * 40;
        p.y = p.baseY + Math.sin(p.angle * 1.5) * 35;

        // Apply mouse camera tilt
        const currentX = p.x - mouseX;
        const currentY = p.y - mouseY;

        // Perspective 3D projection formula: screenX = (X * fov) / Z
        const scale = fov / (fov + p.z);
        const screenX = width / 2 + currentX * scale;
        const screenY = height / 2 + currentY * scale;

        projected.push({
          x: screenX,
          y: screenY,
          scale,
          color: p.color,
          size: p.size * scale,
        });
      }

      // Draw subtle connecting 3D constellation lines between nearby nodes
      ctx.lineWidth = 0.5;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.18;
            ctx.strokeStyle = `rgba(225, 91, 126, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing 3D spheres
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.x < -50 || p.x > width + 50 || p.y < -50 || p.y > height + 50) continue;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10 * p.scale;
        ctx.globalAlpha = Math.min(1, Math.max(0.2, p.scale * 1.2));
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40 dark:opacity-60 transition-opacity duration-700"
    />
  );
};
