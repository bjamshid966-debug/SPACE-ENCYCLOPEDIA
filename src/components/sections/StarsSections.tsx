import { useState } from 'react';
import { Sparkles, Zap, Circle, Triangle } from 'lucide-react';

const IMG = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ── Section 11: Star Life Cycle ──────────────────────────────────────────────
export function StarLifeCycleSection() {
  const [path, setPath] = useState<'low' | 'high'>('low');

  const cycles = {
    low: [
      { stage: 'Nebula', desc: 'Giant molecular cloud collapses under gravity.' },
      { stage: 'Protostar', desc: 'Core heats as gas compresses; fusion not yet started.' },
      { stage: 'Main Sequence', desc: 'Hydrogen fusion begins; stable for billions of years.' },
      { stage: 'Red Giant', desc: 'Hydrogen exhausted; star expands enormously.' },
      { stage: 'Planetary Nebula', desc: 'Outer layers shed, forming a beautiful glowing shell.' },
      { stage: 'White Dwarf', desc: 'Exposed core slowly cools over trillions of years.' },
    ],
    high: [
      { stage: 'Nebula', desc: 'More massive cloud collapses faster.' },
      { stage: 'Massive Star', desc: 'Burns bright and hot — lives only millions of years.' },
      { stage: 'Red Supergiant', desc: 'Expands to enormous size; fuses progressively heavier elements.' },
      { stage: 'Supernova', desc: 'Catastrophic explosion — outshines an entire galaxy briefly.' },
      { stage: 'Neutron Star / BH', desc: 'Core collapses to a neutron star or black hole.' },
    ],
  };

  return (
    <section id="stars" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#020818] via-[#050d20] to-[#020818]" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-yellow-400/5 rounded-full blur-[80px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-sm uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4" /> Section 11
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Star Life Cycles</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Every star is born in a nebula, lives by nuclear fusion, and ends in a spectacular death —
            the path depends entirely on its mass.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setPath('low')}
            className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${path === 'low' ? 'bg-yellow-400/20 border border-yellow-400/40 text-yellow-400' : 'glass text-gray-400 hover:text-white'}`}
          >
            Low-Mass Stars (like our Sun)
          </button>
          <button
            onClick={() => setPath('high')}
            className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${path === 'high' ? 'bg-red-400/20 border border-red-400/40 text-red-400' : 'glass text-gray-400 hover:text-white'}`}
          >
            High-Mass Stars
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {cycles[path].map((s, i) => (
            <div key={s.stage} className="flex items-center gap-2">
              <div className={`glass rounded-xl p-4 w-44 text-center card-hover ${path === 'low' ? 'hover:border-yellow-400/30' : 'hover:border-red-400/30'} border border-transparent transition-all`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-bold ${path === 'low' ? 'bg-yellow-400/20 text-yellow-400' : 'bg-red-400/20 text-red-400'}`}>
                  {i + 1}
                </div>
                <div className="font-semibold text-white text-sm mb-1">{s.stage}</div>
                <div className="text-xs text-gray-400">{s.desc}</div>
              </div>
              {i < cycles[path].length - 1 && (
                <div className={`text-xl ${path === 'low' ? 'text-yellow-400/40' : 'text-red-400/40'}`}>→</div>
              )}
            </div>
          ))}
        </div>

        {/* Star types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { type: 'O', color: 'bg-blue-300/20 border-blue-300/30 text-blue-300', temp: '>30,000 K', ex: 'Theta1 Ori C', life: '~3M yr' },
            { type: 'A', color: 'bg-white/10 border-white/20 text-white', temp: '7,500–10,000 K', ex: 'Sirius', life: '~2B yr' },
            { type: 'G', color: 'bg-yellow-300/20 border-yellow-300/30 text-yellow-300', temp: '5,200–6,000 K', ex: 'Our Sun', life: '~10B yr' },
            { type: 'K', color: 'bg-orange-300/20 border-orange-300/30 text-orange-300', temp: '3,700–5,200 K', ex: 'Alpha Cen B', life: '~30B yr' },
            { type: 'M', color: 'bg-red-400/20 border-red-400/30 text-red-400', temp: '<3,700 K', ex: 'Proxima Cen', life: '>1T yr' },
          ].map((s) => (
            <div key={s.type} className={`glass border rounded-xl p-4 text-center card-hover ${s.color.split(' ').slice(0, 2).join(' ')}`}>
              <div className={`font-orbitron text-3xl font-black mb-2 ${s.color.split(' ')[2]}`}>{s.type}</div>
              <div className="text-xs text-gray-400 mb-1">{s.temp}</div>
              <div className="text-xs text-white mb-1">{s.ex}</div>
              <div className="text-xs text-gray-500">Life: {s.life}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 12: Black Holes ──────────────────────────────────────────────────
export function BlackHoleSection() {
  return (
    <section className="py-24 px-4 bg-black relative overflow-hidden">
      {/* Accretion disk effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[800px] h-[800px] opacity-10">
          <div className="absolute inset-0 rounded-full border border-orange-500/30 animate-rotate-slow" style={{ animationDuration: '20s' }} />
          <div className="absolute inset-8 rounded-full border border-yellow-400/20 animate-rotate-slow" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
          <div className="absolute inset-16 rounded-full border border-red-500/20 animate-rotate-slow" style={{ animationDuration: '45s' }} />
          <div className="absolute inset-0 bg-radial-gradient" style={{ background: 'radial-gradient(ellipse, rgba(255,100,0,0.05) 0%, transparent 60%)' }} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-red-400 text-sm uppercase tracking-widest mb-4">
            <Circle className="w-4 h-4" /> Section 12
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Black Holes</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Regions of spacetime where gravity is so extreme that nothing — not even light — can escape
            once it crosses the event horizon.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                title: 'Event Horizon',
                icon: '🌑',
                desc: 'The point of no return. Once anything crosses this boundary, it cannot escape — not even light. For Sgr A*, the event horizon is about 17 solar radii across.',
              },
              {
                title: 'Singularity',
                icon: '♾️',
                desc: 'At the center, all matter is compressed to infinite density, and spacetime curvature becomes infinite. Physics as we know it breaks down here.',
              },
              {
                title: 'Accretion Disk',
                icon: '🔥',
                desc: 'Superheated gas spiraling into the black hole forms a glowing disk, reaching billions of degrees. Jets of particles can shoot perpendicular at nearly light speed.',
              },
              {
                title: 'Hawking Radiation',
                icon: '✨',
                desc: 'Stephen Hawking predicted that black holes slowly emit thermal radiation due to quantum effects near the event horizon, eventually evaporating over immense timescales.',
              },
            ].map((c) => (
              <div key={c.title} className="flex gap-4 glass rounded-xl p-5 card-hover border border-white/5">
                <div className="text-3xl flex-shrink-0">{c.icon}</div>
                <div>
                  <h3 className="font-semibold text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-orbitron text-sm font-bold text-red-400 uppercase tracking-wider mb-5">Types</h3>
              {[
                { type: 'Stellar', mass: '3–100 M☉', origin: 'Massive star collapse' },
                { type: 'Intermediate', mass: '100–10⁵ M☉', origin: 'Unclear, possibly mergers' },
                { type: 'Supermassive', mass: '10⁵–10¹⁰ M☉', origin: 'Galactic center growth' },
                { type: 'Primordial', mass: '< 10¹⁵ g', origin: 'Early universe density fluctuations' },
              ].map((t) => (
                <div key={t.type} className="mb-4 last:mb-0 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <div className="font-semibold text-white text-sm">{t.type}</div>
                  <div className="text-xs text-red-400">{t.mass}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{t.origin}</div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-5">
              <h3 className="font-orbitron text-sm font-bold text-orange-400 uppercase tracking-wider mb-4">Notable BHs</h3>
              {[
                { name: 'Sgr A*', loc: 'Milky Way Center', mass: '4M M☉' },
                { name: 'M87*', loc: 'Virgo A Galaxy', mass: '6.5B M☉' },
                { name: 'TON 618', loc: 'Canes Venatici', mass: '66B M☉' },
              ].map((b) => (
                <div key={b.name} className="flex justify-between items-center mb-3 last:mb-0">
                  <div>
                    <div className="text-white text-sm font-medium">{b.name}</div>
                    <div className="text-xs text-gray-500">{b.loc}</div>
                  </div>
                  <div className="text-orange-400 text-xs font-mono">{b.mass}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gravitational waves */}
        <div className="glass rounded-2xl p-8">
          <div className="text-center mb-6">
            <h3 className="font-orbitron text-2xl font-bold text-white">Gravitational Waves</h3>
            <p className="text-gray-400 mt-2">Ripples in spacetime caused by accelerating massive objects, first detected by LIGO in 2015</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { event: 'First Detection', date: 'Sept 14, 2015', detail: 'GW150914: Two black holes merging 1.3 billion light-years away — shook LIGO mirrors by 1/1000th the diameter of a proton.' },
              { event: 'First Neutron Star', date: 'Aug 17, 2017', detail: 'GW170817: Two neutron stars colliding, simultaneously observed in gamma rays, visible light, and radio — multi-messenger astronomy born.' },
              { event: 'LIGO O3 Run', date: '2019–2020', detail: 'Detected 90 gravitational wave events, including several black hole-neutron star mergers previously never observed.' },
            ].map((e) => (
              <div key={e.event} className="glass-cyan rounded-xl p-5 card-hover">
                <div className="text-xs text-cyan-400 mb-2">{e.date}</div>
                <div className="font-semibold text-white mb-2 text-sm">{e.event}</div>
                <p className="text-xs text-gray-400">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 13: Nebulae ──────────────────────────────────────────────────────
export function NebulaeSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#020818] to-black" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-400 text-sm uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4" /> Section 13
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Nebulae</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Cosmic clouds of gas and dust — the birthplaces and graveyards of stars, painted in
            breathtaking colors by ionized hydrogen, oxygen, and sulfur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Orion Nebula', type: 'Emission', dist: '1,344 ly', img: IMG(1169754), desc: 'Nearest star-forming region to Earth, visible to the naked eye.' },
            { name: 'Crab Nebula', type: 'Supernova Remnant', dist: '6,500 ly', img: IMG(2150), desc: 'Remnant of a supernova observed by Chinese astronomers in 1054 AD.' },
            { name: 'Pillars of Creation', type: 'Emission', dist: '7,000 ly', img: IMG(1624496), desc: 'Iconic towers of cosmic gas and dust in the Eagle Nebula, actively forming stars.' },
            { name: 'Helix Nebula', type: 'Planetary', dist: '655 ly', img: IMG(957905), desc: 'Nearest planetary nebula — dubbed the "Eye of God" for its uncanny appearance.' },
            { name: 'Horsehead Nebula', type: 'Dark', dist: '1,375 ly', img: IMG(1252873), desc: 'A dark cloud of dust and gas silhouetted against a bright emission nebula.' },
            { name: 'Lagoon Nebula', type: 'Emission', dist: '4,100 ly', img: IMG(7672272), desc: 'Active star-forming region in Sagittarius, spanning 110×50 light-years.' },
          ].map((n) => (
            <div key={n.name} className="glass rounded-2xl overflow-hidden card-hover group">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={n.img}
                  alt={n.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs bg-pink-500/30 text-pink-300 px-2 py-0.5 rounded-full backdrop-blur-sm border border-pink-500/20">
                    {n.type}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-orbitron font-bold text-white text-sm">{n.name}</h3>
                  <span className="text-xs text-gray-500">{n.dist}</span>
                </div>
                <p className="text-xs text-gray-400">{n.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 14: Galaxies ─────────────────────────────────────────────────────
export function GalaxiesSection() {
  return (
    <section id="galaxies" className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#030b18] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-violet-400 text-sm uppercase tracking-widest mb-4">
            <Triangle className="w-4 h-4" /> Section 14
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Galaxies</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Systems of billions of stars, gas, dust, and dark matter — galaxies are the fundamental
            building blocks of the large-scale structure of the universe.
          </p>
        </div>

        {/* Types */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { type: 'Spiral', img: IMG(1169754), ex: 'Milky Way, Andromeda', desc: 'Flat rotating disk with spiral arms winding outward from a central bulge.' },
            { type: 'Elliptical', img: IMG(1341279), ex: 'M87, NGC 1600', desc: 'Smooth, featureless ellipsoids ranging from near-spherical to elongated.' },
            { type: 'Lenticular', img: IMG(2150), ex: 'NGC 5866, Sombrero', desc: 'Disk-shaped like spirals but without spiral arms — intermediate type.' },
            { type: 'Irregular', img: IMG(1252873), ex: 'LMC, SMC', desc: 'No regular shape, often distorted by gravitational interactions with neighbors.' },
          ].map((g) => (
            <div key={g.type} className="glass rounded-2xl overflow-hidden card-hover">
              <img src={g.img} alt={g.type} className="w-full h-36 object-cover" />
              <div className="p-4">
                <div className="font-orbitron text-lg font-bold text-violet-400 mb-1">{g.type}</div>
                <div className="text-xs text-gray-400 mb-2">e.g. {g.ex}</div>
                <p className="text-xs text-gray-500">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Notable galaxies */}
        <div className="glass rounded-2xl p-8">
          <h3 className="font-orbitron text-xl font-bold text-white text-center mb-8">Notable Galaxies</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: 'Andromeda (M31)', dist: '2.537 Mly', fact: 'Nearest large galaxy; on collision course with the Milky Way in ~4.5 billion years.', stars: '1 trillion' },
              { name: 'Triangulum (M33)', dist: '2.73 Mly', fact: 'Third-largest Local Group member; visible to naked eye under ideal conditions.', stars: '40 billion' },
              { name: 'Sombrero (M104)', dist: '31.1 Mly', fact: 'Has an unusually bright nucleus and a large central bulge visible from Earth.', stars: '800 billion' },
              { name: 'Whirlpool (M51)', dist: '31 Mly', fact: 'Classic example of a spiral galaxy actively interacting with its companion NGC 5195.', stars: '160 billion' },
              { name: 'Centaurus A', dist: '13.7 Mly', fact: 'Nearest active galactic nucleus; enormous radio jets extend 13,000 light-years.', stars: '~1 trillion' },
              { name: 'IC 1101', dist: '1.04 Bly', fact: 'Largest known galaxy — 6 million light-years across, 100× the Milky Way.', stars: '100 trillion' },
            ].map((g) => (
              <div key={g.name} className="glass-cyan rounded-xl p-4 card-hover">
                <div className="font-semibold text-white mb-1 text-sm">{g.name}</div>
                <div className="text-xs text-violet-400 mb-2">{g.dist} away · {g.stars} stars</div>
                <p className="text-xs text-gray-400">{g.fact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 15: Exoplanets ───────────────────────────────────────────────────
export function ExoplanetsSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-green-600/8 rounded-full blur-[80px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-green-400 text-sm uppercase tracking-widest mb-4">
            <Zap className="w-4 h-4" /> Section 15
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Exoplanets</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Over 5,500 confirmed planets beyond our solar system — from scorching hot Jupiters to
            potentially habitable Earth-sized worlds in the "Goldilocks zone."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <div className="font-orbitron text-5xl font-black gradient-text mb-2">5,500+</div>
              <div className="text-gray-300 mb-4">Confirmed exoplanets (as of 2024)</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Super-Earths', count: '1,700+', color: 'text-green-400' },
                  { label: 'Gas Giants', count: '1,200+', color: 'text-orange-400' },
                  { label: 'Neptune-like', count: '1,800+', color: 'text-blue-400' },
                  { label: 'Earth-sized', count: '200+', color: 'text-yellow-400' },
                ].map((t) => (
                  <div key={t.label} className="glass-cyan rounded-lg p-3">
                    <div className={`font-orbitron text-xl font-bold ${t.color}`}>{t.count}</div>
                    <div className="text-xs text-gray-400">{t.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Kepler-452b', type: 'Super-Earth', dist: '1,400 ly', note: '"Earth\'s cousin" — 60% larger, orbits in the habitable zone of a Sun-like star.' },
              { name: 'TRAPPIST-1e', type: 'Earth-sized', dist: '40 ly', note: 'One of seven Earth-sized planets; orbits in the habitable zone of an ultracool dwarf star.' },
              { name: 'Proxima b', type: 'Super-Earth', dist: '4.2 ly', note: 'Nearest known exoplanet — orbits in the habitable zone of Proxima Centauri.' },
              { name: 'HD 209458 b', type: 'Hot Jupiter', dist: '150 ly', note: '"Osiris" — first exoplanet found to have an evaporating atmosphere observed directly.' },
            ].map((p) => (
              <div key={p.name} className="glass rounded-xl p-4 card-hover">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-white text-sm">{p.name}</span>
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{p.type}</span>
                  <span className="text-xs text-gray-500 ml-auto">{p.dist}</span>
                </div>
                <p className="text-xs text-gray-400">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
