import { Telescope, Twitter, Github, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  const sections = [
    { label: 'The Universe', href: '#universe' },
    { label: 'Solar System', href: '#solar-system' },
    { label: 'Stars & Stellar', href: '#stars' },
    { label: 'Galaxies', href: '#galaxies' },
    { label: 'Space Exploration', href: '#exploration' },
    { label: 'Mysteries', href: '#mysteries' },
    { label: 'Future of Space', href: '#future' },
  ];

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#020818]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Telescope className="w-6 h-6 text-cyan-400" />
              <span className="font-orbitron font-bold text-white text-lg">
                SPACE<span className="text-cyan-400">PEDIA</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-xs">
              A comprehensive encyclopedia of the cosmos — exploring the universe from
              the quantum to the cosmic scale.
            </p>
            <div className="flex gap-3">
              {[Twitter, Github, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 glass rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider mb-4">Sections</h3>
            <ul className="space-y-2">
              {sections.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="text-sm text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-1">
                    <span>→</span> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-orbitron text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Facts</h3>
            <div className="space-y-3">
              {[
                { label: 'Universe age', value: '13.8 billion years' },
                { label: 'Observable radius', value: '46.5 billion ly' },
                { label: 'Known exoplanets', value: '5,500+' },
                { label: 'Distance to Moon', value: '384,400 km' },
                { label: 'Speed of light', value: '299,792 km/s' },
              ].map((f) => (
                <div key={f.label} className="flex justify-between text-xs">
                  <span className="text-gray-500">{f.label}</span>
                  <span className="text-cyan-400 font-mono">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="text-xs text-gray-500">
            Space Encyclopedia — A comprehensive guide to the cosmos.
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Data sourced from</span>
            <a href="#" className="text-cyan-400 hover:underline flex items-center gap-1">
              NASA <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a href="#" className="text-cyan-400 hover:underline flex items-center gap-1">
              ESA <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a href="#" className="text-cyan-400 hover:underline flex items-center gap-1">
              JPL <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
