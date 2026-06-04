import { useState } from 'react';
import { Atom, Zap, Eye, Globe2, Clock, Layers } from 'lucide-react';

const IMG = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ── Section 1: The Observable Universe ──────────────────────────────────────
export function ObservableUniverse() {
  return (
    <section id="universe" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 nebula-bg" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-sm uppercase tracking-widest mb-4">
            <Globe2 className="w-4 h-4" /> Section 1
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Observable Universe</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Everything we can see, measure, and study stretches 93 billion light-years in diameter —
            yet this is only a fraction of all that exists.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src={IMG(1169754)}
              alt="Observable Universe"
              className="w-full h-72 object-cover rounded-2xl shadow-2xl shadow-cyan-500/20"
            />
          </div>
          <div className="space-y-6">
            {[
              { icon: Globe2, title: '93 Billion Light-Years', desc: 'The diameter of the observable universe, limited by the speed of light and cosmic age.' },
              { icon: Layers, title: '2 Trillion Galaxies', desc: 'Recent estimates suggest the observable universe contains at least two trillion galaxies.' },
              { icon: Clock, title: '13.8 Billion Years', desc: 'The age of the universe since the Big Bang, measured through cosmic microwave background radiation.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 glass rounded-xl p-4 card-hover">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/15 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">{item.title}</div>
                  <div className="text-sm text-gray-400">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cosmic scale cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Diameter', value: '8.8×10²⁶ m', sub: '93 billion light-years', color: 'text-cyan-400' },
            { label: 'Age', value: '13.787 Gyr', sub: '±0.020 billion years', color: 'text-yellow-400' },
            { label: 'Mass (visible)', value: '10⁵³ kg', sub: 'Ordinary baryonic matter', color: 'text-green-400' },
            { label: 'Temperature', value: '2.725 K', sub: 'CMB average temperature', color: 'text-red-400' },
          ].map((c) => (
            <div key={c.label} className="glass rounded-2xl p-6 text-center card-hover">
              <div className={`font-orbitron text-2xl font-bold ${c.color} mb-2`}>{c.value}</div>
              <div className="text-white font-semibold mb-1">{c.label}</div>
              <div className="text-xs text-gray-500">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 2: The Big Bang ──────────────────────────────────────────────────
export function BigBangSection() {
  const timeline = [
    { time: '0 s', event: 'Singularity', desc: 'All matter, energy, space, and time existed as an infinitely dense point.' },
    { time: '10⁻⁴³ s', event: 'Planck Epoch', desc: 'Quantum gravity dominated; all fundamental forces were unified.' },
    { time: '10⁻³⁵ s', event: 'Inflation', desc: 'The universe expanded exponentially — faster than light — smoothing out irregularities.' },
    { time: '1 s', event: 'Nucleosynthesis', desc: 'Protons and neutrons fused to form hydrogen and helium nuclei.' },
    { time: '380,000 yr', event: 'Recombination', desc: 'Electrons joined nuclei; the universe became transparent and released the CMB.' },
    { time: '400M yr', event: 'First Stars', desc: 'Population III stars lit up the cosmic dark ages for the first time.' },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#040d1f] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-sm uppercase tracking-widest mb-4">
            <Zap className="w-4 h-4" /> Section 2
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Big Bang</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            From a singularity smaller than a proton, everything that exists emerged in a fraction of a second.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-3">
            {timeline.map((t, i) => (
              <div key={t.time} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-400/40 flex items-center justify-center text-yellow-400 text-xs font-bold flex-shrink-0 group-hover:bg-yellow-500/30 transition-colors">
                    {i + 1}
                  </div>
                  {i < timeline.length - 1 && <div className="w-px h-6 bg-yellow-400/20 mt-1" />}
                </div>
                <div className="glass rounded-xl p-4 flex-1 card-hover mb-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-orbitron text-xs text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full">{t.time}</span>
                    <span className="font-semibold text-white text-sm">{t.event}</span>
                  </div>
                  <p className="text-xs text-gray-400">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <img
              src={IMG(2150)}
              alt="Big Bang Visualization"
              className="w-full h-64 object-cover rounded-2xl shadow-2xl shadow-yellow-500/10"
            />
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Temperature at t=0', value: '10³² K', icon: '🔥' },
                { label: 'Density at t=0', value: '∞ kg/m³', icon: '⚡' },
                { label: 'CMB Temperature', value: '2.725 K', icon: '🌡️' },
                { label: 'Expansion Speed', value: '>c', icon: '💫' },
              ].map((s) => (
                <div key={s.label} className="glass-cyan rounded-xl p-4 text-center card-hover">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="font-orbitron text-lg font-bold text-yellow-400">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 3: Dark Matter ───────────────────────────────────────────────────
export function DarkMatterSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  const evidence = [
    { title: 'Galaxy Rotation Curves', desc: 'Stars at the edge of galaxies rotate just as fast as those near the center — impossible without invisible mass.', pct: 85 },
    { title: 'Gravitational Lensing', desc: 'Light bends more than visible matter can account for, revealing massive hidden clumps.', pct: 92 },
    { title: 'Bullet Cluster', desc: 'Two colliding galaxy clusters showed matter and gas separating, proving dark matter exists.', pct: 78 },
    { title: 'CMB Fluctuations', desc: 'Cosmic microwave background patterns perfectly match predictions with 27% dark matter.', pct: 96 },
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-800/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 text-sm uppercase tracking-widest mb-4">
            <Eye className="w-4 h-4" /> Section 3
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Dark Matter</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            It neither emits nor absorbs light, yet dark matter makes up 27% of the universe's total energy density,
            holding galaxies together and shaping cosmic structure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 space-y-4">
            {evidence.map((e, i) => (
              <div
                key={e.title}
                className="glass rounded-xl p-5 card-hover cursor-pointer"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-white">{e.title}</h3>
                  <span className="text-sm text-blue-400 font-mono">{e.pct}%</span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{e.desc}</p>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                    style={{ width: hovered === i ? `${e.pct}%` : '20%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <img
              src={IMG(1252873)}
              alt="Dark Matter"
              className="w-full h-48 object-cover rounded-2xl"
            />
            <div className="glass rounded-2xl p-5">
              <h3 className="font-orbitron text-sm font-bold text-blue-400 mb-4 uppercase tracking-wider">Universe Composition</h3>
              {[
                { label: 'Dark Energy', pct: 68, color: 'bg-cyan-400' },
                { label: 'Dark Matter', pct: 27, color: 'bg-blue-500' },
                { label: 'Ordinary Matter', pct: 5, color: 'bg-yellow-400' },
              ].map((c) => (
                <div key={c.label} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-300">{c.label}</span>
                    <span className="text-gray-400">{c.pct}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full">
                    <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Candidate particles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'WIMPs', full: 'Weakly Interacting Massive Particles', mass: '10–1000 GeV', status: 'Searched' },
            { name: 'Axions', full: 'Ultra-light pseudoscalar bosons', mass: '~10⁻⁵ eV', status: 'Candidate' },
            { name: 'Sterile ν', full: 'Sterile Neutrinos', mass: '1 keV – 1 TeV', status: 'Possible' },
            { name: 'PBHs', full: 'Primordial Black Holes', mass: '10¹⁵–10³³ g', status: 'Constrained' },
          ].map((p) => (
            <div key={p.name} className="glass-cyan rounded-xl p-5 card-hover text-center">
              <div className="font-orbitron text-xl font-bold text-blue-400 mb-1">{p.name}</div>
              <div className="text-xs text-gray-300 mb-2">{p.full}</div>
              <div className="text-xs text-gray-500 mb-3">Mass: {p.mass}</div>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300">{p.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 4: Dark Energy ───────────────────────────────────────────────────
export function DarkEnergySection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-r from-[#020818] via-[#030f1f] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-rose-400 text-sm uppercase tracking-widest mb-4">
            <Atom className="w-4 h-4" /> Section 4
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Dark Energy</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            An unknown form of energy permeating all of space, dark energy is driving the accelerating expansion
            of the universe — and we have no idea what it truly is.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <img
              src={IMG(1624496)}
              alt="Dark Energy"
              className="w-full h-80 object-cover rounded-2xl shadow-2xl shadow-rose-500/10 mb-6"
            />
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Discovered', value: '1998', sub: 'Via Type Ia supernovae' },
                { label: 'Density', value: '~10⁻²⁹ g/cm³', sub: 'Nearly zero, but vast' },
                { label: 'Effect', value: 'Repulsive', sub: 'Anti-gravitational pressure' },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 text-center">
                  <div className="font-orbitron text-lg font-bold text-rose-400">{s.value}</div>
                  <div className="text-sm text-white font-medium mt-1">{s.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-orbitron text-sm font-bold text-rose-400 uppercase tracking-wider mb-4">Theories</h3>
              {[
                { name: 'Cosmological Constant (Λ)', desc: 'Einstein\'s "blunder" turned out to be real — a constant energy of empty space.' },
                { name: 'Quintessence', desc: 'A dynamic scalar field whose energy density changes with time.' },
                { name: 'Modified Gravity', desc: 'General relativity may break down at cosmic scales.' },
                { name: 'Vacuum Energy', desc: 'Quantum fluctuations give empty space non-zero energy.' },
              ].map((t) => (
                <div key={t.name} className="mb-4 last:mb-0">
                  <div className="text-sm font-semibold text-white mb-1">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-8 text-center">
          <h3 className="font-orbitron text-xl font-bold text-white mb-4">The Fate of the Universe</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { name: 'Big Rip', icon: '💥', desc: 'If dark energy grows, it will eventually tear apart galaxies, stars, atoms — everything.' },
              { name: 'Big Freeze', icon: '❄️', desc: 'Expansion continues forever until all stars die and the universe approaches absolute zero.' },
              { name: 'Big Crunch', icon: '🌀', desc: 'If dark energy weakens, gravity eventually reverses expansion — collapsing everything back.' },
            ].map((f) => (
              <div key={f.name} className="glass-cyan rounded-xl p-5 card-hover">
                <div className="text-4xl mb-3">{f.icon}</div>
                <div className="font-orbitron text-lg font-bold text-white mb-2">{f.name}</div>
                <div className="text-sm text-gray-400">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 5: Cosmic Web ────────────────────────────────────────────────────
export function CosmicWebSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-teal-400 text-sm uppercase tracking-widest mb-4">
            <Layers className="w-4 h-4" /> Section 5
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Cosmic Web</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Galaxies are not scattered randomly — they form a vast filamentary network of walls,
            filaments, and voids resembling a cosmic neural network.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { title: 'Galaxy Filaments', img: IMG(957905), desc: 'Elongated structures up to hundreds of millions of light-years long, connecting galaxy clusters like bridges.' },
            { title: 'Galaxy Clusters', img: IMG(1072824), desc: 'The largest gravitationally bound structures — home to hundreds to thousands of galaxies plus hot X-ray gas.' },
            { title: 'Cosmic Voids', img: IMG(1341279), desc: 'Vast empty regions between filaments, spanning 100–300 Mly across, containing very few galaxies.' },
          ].map((c) => (
            <div key={c.title} className="glass rounded-2xl overflow-hidden card-hover">
              <img src={c.img} alt={c.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="font-orbitron font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-gray-400">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Largest Structure', value: 'Hercules–Corona Borealis Great Wall', size: '10 Gly long' },
            { label: 'Largest Void', value: 'Boötes Void', size: '330 Mly diameter' },
            { label: 'Nearest Cluster', value: 'Virgo Cluster', size: '16.5 Mly away' },
            { label: 'Local Supercluster', value: 'Laniakea', size: '520 Mly wide' },
          ].map((s) => (
            <div key={s.label} className="glass-cyan rounded-xl p-5 card-hover">
              <div className="text-xs text-teal-400 uppercase tracking-wider mb-2">{s.label}</div>
              <div className="font-semibold text-white mb-1 text-sm">{s.value}</div>
              <div className="text-xs text-gray-500">{s.size}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
