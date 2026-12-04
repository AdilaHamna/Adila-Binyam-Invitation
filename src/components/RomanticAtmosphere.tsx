import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmplitude: number;
  flipPhase: number;
  flipSpeed: number;
  opacity: number;
  hueType: 'blush' | 'ivory' | 'rose';
}

interface Sparkle {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  driftY: number;
  maxOpacity: number;
  isStar: boolean;
}

export const RomanticAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 768;
    const petalCount = isMobile ? 10 : 16;
    const sparkleCount = isMobile ? 18 : 30;

    const createPetal = (startRandomY = false): Petal => {
      const types: Array<'blush' | 'ivory' | 'rose'> = ['blush', 'blush', 'ivory', 'rose'];
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -30 - Math.random() * 120,
        size: 7 + Math.random() * 8.5,
        speedY: 0.28 + Math.random() * 0.42,
        speedX: (Math.random() - 0.5) * 0.22,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.01,
        swayAmplitude: 0.35 + Math.random() * 0.55,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.012 + Math.random() * 0.016,
        opacity: 0.26 + Math.random() * 0.34,
        hueType: types[Math.floor(Math.random() * types.length)],
      };
    };

    const createSparkle = (): Sparkle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.2 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.018,
      driftY: -0.06 - Math.random() * 0.14,
      maxOpacity: 0.22 + Math.random() * 0.38,
      isStar: Math.random() > 0.62,
    });

    const petals: Petal[] = Array.from({ length: petalCount }, () => createPetal(true));
    const sparkles: Sparkle[] = Array.from({ length: sparkleCount }, () => createSparkle());

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const scaleX = 0.52 + Math.abs(Math.cos(p.flipPhase)) * 0.48;
      ctx.scale(scaleX, 1);

      const s = p.size;
      const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.2, s * 0.1, 0, 0, s * 1.25);

      if (p.hueType === 'blush') {
        grad.addColorStop(0, `rgba(252, 236, 235, ${p.opacity})`);
        grad.addColorStop(0.65, `rgba(238, 198, 198, ${p.opacity * 0.92})`);
        grad.addColorStop(1, `rgba(224, 174, 177, ${p.opacity * 0.6})`);
      } else if (p.hueType === 'rose') {
        grad.addColorStop(0, `rgba(250, 224, 224, ${p.opacity})`);
        grad.addColorStop(0.7, `rgba(230, 184, 186, ${p.opacity * 0.85})`);
        grad.addColorStop(1, `rgba(210, 155, 160, ${p.opacity * 0.55})`);
      } else {
        grad.addColorStop(0, `rgba(255, 253, 249, ${p.opacity})`);
        grad.addColorStop(0.7, `rgba(246, 236, 222, ${p.opacity * 0.85})`);
        grad.addColorStop(1, `rgba(227, 206, 178, ${p.opacity * 0.55})`);
      }

      // Organic rose petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.85, s * 1.05, s * 0.35, 0, s * 1.05);
      ctx.bezierCurveTo(-s * 0.95, s * 0.4, -s * 0.85, -s * 0.78, 0, -s);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate inner petal vein highlight
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.55);
      ctx.quadraticCurveTo(s * 0.12, 0, 0, s * 0.65);
      ctx.strokeStyle = `rgba(255, 252, 248, ${p.opacity * 0.35})`;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      ctx.restore();
    };

    const drawSparkle = (sp: Sparkle) => {
      const alpha = ((Math.sin(sp.phase) + 1) / 2) * sp.maxOpacity;
      if (alpha < 0.02) return;

      ctx.save();
      ctx.translate(sp.x, sp.y);

      // Soft warm champagne glow halo
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, sp.radius * 3.8);
      halo.addColorStop(0, `rgba(225, 193, 122, ${alpha})`);
      halo.addColorStop(0.45, `rgba(197, 160, 89, ${alpha * 0.45})`);
      halo.addColorStop(1, 'rgba(197, 160, 89, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, sp.radius * 3.8, 0, Math.PI * 2);
      ctx.fill();

      if (sp.isStar) {
        const len = sp.radius * 2.5;
        ctx.strokeStyle = `rgba(235, 208, 146, ${alpha * 1.1})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.moveTo(0, -len);
        ctx.lineTo(0, len);
        ctx.stroke();
      }

      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        sp.phase += sp.speed;
        sp.y += sp.driftY;
        if (sp.y < -15) {
          sp.y = height + 15;
          sp.x = Math.random() * width;
        }
        drawSparkle(sp);
      }

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed;
        p.flipPhase += p.flipSpeed;
        p.rotation += p.rotationSpeed;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmplitude;

        if (p.y > height + 36) {
          petals[i] = createPetal(false);
        } else if (p.x < -40) {
          p.x = width + 35;
        } else if (p.x > width + 40) {
          p.x = -35;
        }

        drawPetal(p);
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
};
