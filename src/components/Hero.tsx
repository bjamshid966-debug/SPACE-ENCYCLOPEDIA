import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: { x: number; y: number; r: number; a: number; da: number; speed: number }[] = [];
    for (let i = 0; i < 280; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random(),
        da: (Math.random() - 0.5) * 0.01,
        speed: Math.random() * 0.05,
      });
    }

    let animId: number;
    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.a += s.da;
        if (s.a <= 0 || s.a >= 1) s.da *= -1;
        s.y += s.speed;
        if (s.y > canvas.height) s.y = 0;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.a})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    }
    draw();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Nebula gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-nebula" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-nebula" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/20 rounded-full blur-[80px]" />
      </div>

      {/* Rotating orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        <div className="relative w-[500px] h-[500px]">
          <div className="absolute inset-0 border border-cyan-500/10 rounded-full animate-rotate-slow" />
          <div className="absolute inset-8 border border-cyan-400/8 rounded-full" style={{ animation: 'rotate-slow 30s linear infinite reverse' }} />
          <div className="absolute inset-16 border border-yellow-400/8 rounded-full animate-rotate-slow" style={{ animationDuration: '45s' }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs text-cyan-400 font-medium tracking-widest uppercase mb-8 animate-pulse-glow">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
          Explore the Cosmos
        </div>

        <h1 className="font-orbitron font-black text-5xl sm:text-7xl md:text-8xl mb-6 leading-tight">
          <span className="block text-white">SPACE</span>
          <span className="block gradient-text text-glow-cyan">ENCYCLOPEDIA</span>
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Journey through 13.8 billion years of cosmic history. From the Big Bang to black holes,
          from distant galaxies to the search for life beyond Earth.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="#universe"
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-1"
          >
            Begin Journey
          </a>
          <a
            href="#exploration"
            className="px-8 py-3 glass border border-cyan-500/30 text-cyan-300 font-semibold rounded-full hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-1"
          >
            Space Missions
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[
            { value: '13.8B', label: 'Years Old' },
            { value: '2T+', label: 'Galaxies' },
            { value: '10²⁴', label: 'Stars' },
            { value: '550+', label: 'Topics' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-xl p-3 text-center">
              <div className="font-orbitron text-xl font-bold text-cyan-400">{s.value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-gray-400 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
