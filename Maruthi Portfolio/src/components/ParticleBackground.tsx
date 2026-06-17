import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  isBinary: boolean;
  char: string;
  alpha: number;
  originalAlpha: number;
  speedMultiplier: number;
}

export default function ParticleBackground({ isDarkMode }: { isDarkMode: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false, radius: 140 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const getColors = () => {
      return isDarkMode
        ? [
            { r: 59, g: 130, b: 246 },  // Blue
            { r: 6, g: 182, b: 212 },   // Cyan
            { r: 139, g: 92, b: 246 },  // Violet
            { r: 16, g: 185, b: 129 }   // Emerald
          ]
        : [
            { r: 37, g: 99, b: 235 },   // Royal Blue
            { r: 8, g: 145, b: 178 },   // Deep Cyan
            { r: 124, g: 58, b: 237 },  // Deep Purple
            { r: 13, g: 148, b: 136 }   // Teal
          ];
    };

    const initParticles = (width: number, height: number) => {
      // Scale particle density with screen size to maximize performance
      const area = width * height;
      const isMobile = width < 768;
      const particleDensity = isMobile ? 35 : 75;
      
      const colors = getColors();
      const items: Particle[] = [];

      for (let i = 0; i < particleDensity; i++) {
        const size = Math.random() * 3 + 1.2;
        const colorObj = colors[Math.floor(Math.random() * colors.length)];
        const isBinary = Math.random() > 0.65;
        const char = Math.random() > 0.5 ? '1' : '0';
        const alpha = Math.random() * 0.4 + 0.15; // subtle opacities

        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: isBinary ? Math.random() * 10 + 8 : size, // Binary characters look better slightly larger
          color: `rgba(${colorObj.r}, ${colorObj.g}, ${colorObj.b}, `,
          isBinary,
          char,
          alpha,
          originalAlpha: alpha,
          speedMultiplier: Math.random() * 0.7 + 0.5
        });
      }
      particles = items;
    };

    // Keep track of parent size accurately using ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        // set dimensions on the canvas element directly
        canvas.width = width;
        canvas.height = height;
        // Re-initialize particles to span the new dimensions
        initParticles(width, height);
      }
    });

    resizeObserver.observe(container);

    // Initial manual setup in case ResizeObserver completes in next tick
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width || window.innerWidth;
    canvas.height = rect.height || 800;
    initParticles(canvas.width, canvas.height);

    // Track mouse coordinates on window to allow seamless pointer-events-none hover tracking
    const handleMouseMove = (e: MouseEvent) => {
      const parentRect = container.getBoundingClientRect();
      const mouseX = e.clientX - parentRect.left;
      const mouseY = e.clientY - parentRect.top;
      
      // Active connection only when inside general viewport screen area
      if (
        mouseX >= -200 &&
        mouseX <= parentRect.width + 200 &&
        mouseY >= -200 &&
        mouseY <= parentRect.height + 200
      ) {
        mouseRef.current.x = mouseX;
        mouseRef.current.y = mouseY;
        mouseRef.current.active = true;
      } else {
        mouseRef.current.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Draw frame rate-locked neural constellation swarm
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isMobile = canvas.width < 768;

      const mouse = mouseRef.current;
      const maxDistance = isMobile ? 85 : 125;

      // Update and render nodes
      particles.forEach((p) => {
        // Subtle natural drift
        p.x += p.vx * p.speedMultiplier;
        p.y += p.vy * p.speedMultiplier;

        // Wrap around boundaries
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Reactive Mouse Swarm Gravitational Force
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            // Compute gentle gravitational pull intensity proportional to proximity
            const force = (mouse.radius - dist) / mouse.radius;
            const pullX = (dx / dist) * force * 0.35;
            const pullY = (dy / dist) * force * 0.35;
            
            p.x += pullX;
            p.y += pullY;
            p.alpha = Math.min(p.originalAlpha * 2, 0.85); // glowing aura when active
          } else {
            // Decay aura back smoothly
            p.alpha = p.alpha > p.originalAlpha ? p.alpha - 0.01 : p.originalAlpha;
          }
        } else {
          p.alpha = p.alpha > p.originalAlpha ? p.alpha - 0.01 : p.originalAlpha;
        }

        // Draw node
        if (p.isBinary) {
          ctx.font = `bold ${p.size}px monospace`;
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.fillText(p.char, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.fill();
        }
      });

      // Draw constellation links lines
      const lineOpacityMultiplier = isDarkMode ? 0.3 : 0.2;
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];

          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            // Compute normalized alpha proportional to proximity squared
            const linkAlpha = (1 - dist / maxDistance) * lineOpacityMultiplier;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            
            // Premium bi-color connections
            if (isDarkMode) {
              ctx.strokeStyle = `rgba(59, 130, 246, ${linkAlpha})`;
            } else {
              ctx.strokeStyle = `rgba(37, 99, 235, ${linkAlpha})`;
            }
            
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        // Connect nodes to mouse cursor directly for engaging feedback
        if (mouse.active) {
          const dx = pi.x - mouse.x;
          const dy = pi.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const linkAlpha = (1 - dist / mouse.radius) * 0.45;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(mouse.x, mouse.y);
            
            // Connect with premium glow accent
            ctx.strokeStyle = isDarkMode 
              ? `rgba(6, 182, 212, ${linkAlpha})` 
              : `rgba(8, 145, 178, ${linkAlpha})`;
              
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDarkMode]);

  return (
    <div 
      id="canvas-particle-container" 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block pointer-events-none opacity-85 dark:opacity-75 transition-opacity" 
      />
    </div>
  );
}
