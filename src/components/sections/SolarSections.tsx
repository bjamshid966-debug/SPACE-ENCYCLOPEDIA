import { useState } from 'react';
import { Star, Sun, Globe, Telescope } from 'lucide-react';

const IMG = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ── Section 6: The Milky Way ─────────────────────────────────────────────────
export function MilkyWaySection() {
  return (
    <section id="solar-system" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[300px] bg-yellow-500/5 rounded-full blur-[80px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-300 text-sm uppercase tracking-widest mb-4">
            <Star className="w-4 h-4" /> Section 6
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Milky Way</h2>
          <di v className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Our home galaxy — a barred spiral spanning 100,000 light-years containing 100–400 billion stars
            and a supermassive black hole at its heart.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <img
            src={IMG(1341279)}
            alt="Milky Way"
            className="w-full h-80 object-cover rounded-2xl shadow-2xl shadow-yellow-400/10"
          />
          <div className="space-y-4">
            {[
              { label: 'Type', value: 'Barred Spiral (SBbc)' },
              { label: 'Diameter', value: '100,000 – 180,000 ly' },
              { label: 'Thickness', value: '1,000 ly (disk)' },
              { label: 'Stars', value: '100 – 400 billion' },
              { label: 'Age', value: '13.61 billion years' },
              { label: 'Central BH', value: 'Sgr A* — 4M solar masses' },
              { label: 'Rotation period', value: '225–250 million years' },
              { label: 'Part of', value: 'Laniakea Supercluster' },
            ].map((s) => (
              <div key={s.label} className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="text-gray-400 text-sm">{s.label}</span>
                <span className="text-white font-medium text-sm">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Milky Way structure */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { zone: 'Galactic Core', desc: 'Dense central bulge with ancient red stars and Sgr A* black hole.', color: 'border-red-500/30 text-red-400' },
            { zone: 'Spiral Arms', desc: 'Four major arms: Perseus, Sagittarius, Centaurus, Norma — rich in young stars.', color: 'border-blue-500/30 text-blue-400' },
            { zone: 'Stellar Disk', desc: 'Flat disk ~1,000 ly thick where most stars, gas, and dust reside.', color: 'border-yellow-500/30 text-yellow-400' },
            { zone: 'Dark Matter Halo', desc: 'A vast spherical cloud of dark matter extending far beyond the visible disk.', color: 'border-cyan-500/30 text-cyan-400' },
          ].map((z) => (
            <div key={z.zone} className={`glass border rounded-xl p-5 card-hover ${z.color.split(' ')[0]}`}>
              <div className={`font-orbitron text-sm font-bold mb-3 ${z.color.split(' ')[1]}`}>{z.zone}</div>
              <p className="text-sm text-gray-400">{z.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 7: The Sun ───────────────────────────────────────────────────────
export function SunSection() {
  const [tab, setTab] = useState<'structure' | 'activity' | 'facts'>('structure');

  const content = {
    structure: [
      { layer: 'Core', temp: '15M K', desc: 'Nuclear fusion converts 4M tons of hydrogen to helium every second.' },
      { layer: 'Radiative Zone', temp: '2–7M K', desc: 'Energy travels as photons, taking up to 170,000 years to pass through.' },
      { layer: 'Convective Zone', temp: '2M K', desc: 'Plasma convection cells (granules) carry energy to the surface.' },
      { layer: 'Photosphere', temp: '5,778 K', desc: 'The visible surface — 500 km thick layer we see as sunlight.' },
      { layer: 'Chromosphere', temp: '20,000 K', desc: 'A thin reddish layer visible during eclipses, hotter than photosphere.' },
      { layer: 'Corona', temp: '1–3M K', desc: 'The mysterious outer atmosphere — inexplicably hotter than the surface.' },
    ],
    activity: [
      { event: 'Solar Flares', desc: 'Sudden bursts of radiation from magnetic reconnection events.' },
      { event: 'Coronal Mass Ejections', desc: 'Billions of tons of plasma ejected at millions of km/h.' },
      { event: 'Sunspots', desc: 'Cooler dark regions from intense magnetic field concentrations.' },
      { event: '11-Year Cycle', desc: 'Solar activity peaks and wanes in regular 11-year cycles.' },
      { event: 'Solar Wind', desc: 'Constant stream of charged particles flowing into interplanetary space.' },
      { event: 'Prominences', desc: 'Huge plasma loops extending 150,000 km above the surface.' },
    ],
    facts: [
      { label: 'Mass', value: '1.989 × 10³⁰ kg' },
      { label: 'Radius', value: '695,700 km' },
      { label: 'Luminosity', value: '3.83 × 10²⁶ W' },
      { label: 'Spectral Type', value: 'G2V Yellow Dwarf' },
      { label: 'Age', value: '4.6 billion years' },
      { label: 'Remaining life', value: '~5 billion years' },
    ],
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#0a0800] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-orange-400 text-sm uppercase tracking-widest mb-4">
            <Sun className="w-4 h-4" /> Section 7
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Sun</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Our nearest star — a G-type main-sequence star containing 99.86% of the solar system's mass,
            converting 600 million tons of hydrogen to helium every single second.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <img
                src={IMG(1207875, 600)}
                alt="The Sun"
                className="w-full h-64 object-cover rounded-2xl shadow-2xl shadow-orange-500/20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/60 to-transparent rounded-2xl" />
              <div className="absolute bottom-4 left-4">
                <div className="font-orbitron text-2xl font-black text-orange-400 text-glow-gold">SOL</div>
                <div className="text-xs text-gray-300">G2V Yellow Dwarf</div>
              </div>
            </div>

            {/* Animated sun stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { v: '109×', l: 'Earth diameters' },
                { v: '333k×', l: 'Earth mass' },
                { v: '8 min', l: 'Light to Earth' },
                { v: '250 km/s', l: 'Galactic orbit' },
              ].map((s) => (
                <div key={s.l} className="glass rounded-lg p-3 text-center animate-pulse-glow" style={{ animationDelay: Math.random() + 's' }}>
                  <div className="font-orbitron text-lg font-bold text-orange-400">{s.v}</div>
                  <div className="text-xs text-gray-400">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex gap-2 mb-6">
              {(['structure', 'activity', 'facts'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                    tab === t
                      ? 'bg-orange-500 text-black'
                      : 'glass text-gray-400 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {tab === 'structure' && content.structure.map((l) => (
                <div key={l.layer} className="glass rounded-xl p-4 card-hover">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white text-sm">{l.layer}</span>
                    <span className="text-xs text-orange-400 font-mono bg-orange-400/10 px-2 py-0.5 rounded-full">{l.temp}</span>
                  </div>
                  <p className="text-xs text-gray-400">{l.desc}</p>
                </div>
              ))}
              {tab === 'activity' && content.activity.map((a) => (
                <div key={a.event} className="glass rounded-xl p-4 card-hover">
                  <div className="font-semibold text-white text-sm mb-1">{a.event}</div>
                  <p className="text-xs text-gray-400">{a.desc}</p>
                </div>
              ))}
              {tab === 'facts' && (
                <div className="grid grid-cols-2 gap-3">
                  {content.facts.map((f) => (
                    <div key={f.label} className="glass rounded-xl p-4">
                      <div className="text-xs text-gray-400 mb-1">{f.label}</div>
                      <div className="font-orbitron text-sm font-bold text-orange-400">{f.value}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 8: Inner Planets ─────────────────────────────────────────────────
export function InnerPlanetsSection() {
  const [active, setActive] = useState(0);

  const planets = [
    {
      name: 'Mercury',
      color: 'text-gray-300',
      ring: 'border-gray-400/30',
      dist: '0.39 AU',
      day: '58.6 Earth days',
      year: '88 Earth days',
      moons: 0,
      temp: '-173°C to 427°C',
      img: IMG(39561),
      facts: 'Smallest planet, no atmosphere, extreme temperature swings. Covered in craters. Has a large iron core.',
    },
    {
      name: 'Venus',
      color: 'text-yellow-200',
      ring: 'border-yellow-300/30',
      dist: '0.72 AU',
      day: '243 Earth days',
      year: '225 Earth days',
      moons: 0,
      temp: '462°C average',
      img: IMG(1274260),
      facts: 'Hottest planet due to runaway greenhouse effect. Thick CO₂ atmosphere. Rotates backwards.',
    },
    {
      name: 'Earth',
      color: 'text-blue-300',
      ring: 'border-blue-400/30',
      dist: '1.00 AU',
      day: '23h 56m',
      year: '365.25 days',
      moons: 1,
      temp: '-88°C to 58°C',
      img: IMG(87651),
      facts: 'Only known planet with life. 71% covered in water. Has a protective magnetic field and ozone layer.',
    },
    {
      name: 'Mars',
      color: 'text-red-400',
      ring: 'border-red-400/30',
      dist: '1.52 AU',
      day: '24h 37m',
      year: '687 Earth days',
      moons: 2,
      temp: '-125°C to 20°C',
      img: IMG(3910141),
      facts: 'The Red Planet. Home to Olympus Mons (tallest volcano) and Valles Marineris (deepest canyon). Evidence of ancient water.',
    },
  ];

  const p = planets[active];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-300 text-sm uppercase tracking-widest mb-4">
            <Globe className="w-4 h-4" /> Section 8
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Inner Planets</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Four rocky terrestrial worlds orbiting closest to the Sun — each vastly different in temperature,
            atmosphere, and history.
          </p>
        </div>

        {/* Planet selector */}
        <div className="flex justify-center gap-3 mb-8">
          {planets.map((pl, i) => (
            <button
              key={pl.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? `bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border ${pl.ring} ${pl.color}`
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {pl.name}
            </button>
          ))}
        </div>

        {/* Planet detail */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative">
            <img src={p.img} alt={p.name} className="w-full h-72 object-cover rounded-2xl shadow-2xl" />
            <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(to top, #020818 0%, transparent 60%)' }} />
            <div className="absolute bottom-4 left-4">
              <div className={`font-orbitron text-3xl font-black ${p.color}`}>{p.name}</div>
              <div className="text-gray-400 text-sm">Distance: {p.dist}</div>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">{p.facts}</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { l: 'Day Length', v: p.day },
                { l: 'Year Length', v: p.year },
                { l: 'Moons', v: p.moons.toString() },
                { l: 'Temperature', v: p.temp },
              ].map((s) => (
                <div key={s.l} className="glass rounded-xl p-3">
                  <div className="text-xs text-gray-500 mb-1">{s.l}</div>
                  <div className={`font-semibold text-sm ${p.color}`}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 9: Outer Planets ─────────────────────────────────────────────────
export function OuterPlanetsSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#030c1a] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-teal-400 text-sm uppercase tracking-widest mb-4">
            <Telescope className="w-4 h-4" /> Section 9
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Outer Planets</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Gas giants and ice giants — massive worlds of swirling gases, stunning ring systems,
            and dozens of moons with potential for hidden oceans.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: 'Jupiter',
              img: IMG(1624668),
              type: 'Gas Giant',
              diameter: '142,984 km',
              moons: '95 known',
              fact: 'Largest planet. The Great Red Spot — a storm larger than Earth — has raged for 350+ years.',
              color: 'text-orange-300',
            },
            {
              name: 'Saturn',
              img: IMG(36717),
              type: 'Gas Giant',
              diameter: '120,536 km',
              moons: '146 known',
              fact: 'Its spectacular ring system spans 282,000 km but is only 10–100 m thick.',
              color: 'text-yellow-200',
            },
            {
              name: 'Uranus',
              img: IMG(268533),
              type: 'Ice Giant',
              diameter: '51,118 km',
              moons: '28 known',
              fact: 'Rotates on its side with 98° axial tilt. Has faint rings and methane-blue atmosphere.',
              color: 'text-cyan-200',
            },
            {
              name: 'Neptune',
              img: IMG(1933239),
              type: 'Ice Giant',
              diameter: '49,528 km',
              moons: '16 known',
              fact: 'Strongest winds in the solar system — up to 2,100 km/h. Deep-blue due to methane.',
              color: 'text-blue-300',
            },
          ].map((pl) => (
            <div key={pl.name} className="glass rounded-2xl overflow-hidden card-hover">
              <div className="relative h-44">
                <img src={pl.img} alt={pl.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818] to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs bg-white/10 text-gray-300 px-2 py-0.5 rounded-full">{pl.type}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className={`font-orbitron text-xl font-bold mb-3 ${pl.color}`}>{pl.name}</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Diameter</span>
                    <span className="text-gray-300">{pl.diameter}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Moons</span>
                    <span className="text-gray-300">{pl.moons}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{pl.fact}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Asteroid belt & Kuiper belt */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {[
            {
              name: 'Asteroid Belt',
              dist: '2.2–3.2 AU',
              desc: 'Between Mars and Jupiter, millions of rocky bodies orbit the Sun — remnants from planet formation blocked by Jupiter\'s gravity.',
              notable: 'Ceres (largest), Vesta, Pallas',
              img: IMG(1108099),
            },
            {
              name: 'Kuiper Belt',
              dist: '30–50 AU',
              desc: 'A vast disc of icy bodies beyond Neptune, including Pluto. Source of short-period comets.',
              notable: 'Pluto, Eris, Makemake, Haumea',
              img: IMG(11032475),
            },
          ].map((b) => (
            <div key={b.name} className="glass rounded-2xl overflow-hidden card-hover flex flex-col md:flex-row">
              <img src={b.img} alt={b.name} className="w-full md:w-40 h-40 object-cover" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-orbitron font-bold text-white">{b.name}</h3>
                  <span className="text-xs text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded-full">{b.dist}</span>
                </div>
                <p className="text-sm text-gray-400 mb-2">{b.desc}</p>
                <div className="text-xs text-gray-500">Notable: <span className="text-gray-300">{b.notable}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 10: Moons ────────────────────────────────────────────────────────
export function MoonsSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#04091a]/50 to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-gray-300 text-sm uppercase tracking-widest mb-4">
            <Star className="w-4 h-4" /> Section 10
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Moons of the Solar System</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Over 290 natural satellites orbit the planets, many with volcanoes, subsurface oceans,
            and conditions that might support life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Earth's Moon", planet: 'Earth', img: IMG(355935), highlight: 'Stabilizes Earth\'s axial tilt; only extraterrestrial body humans have visited.', size: '3,474 km' },
            { name: 'Europa', planet: 'Jupiter', img: IMG(1624496), highlight: 'Subsurface liquid ocean beneath its icy crust — top candidate for extraterrestrial life.', size: '3,121 km' },
            { name: 'Titan', planet: 'Saturn', img: IMG(2098427), highlight: 'Thick nitrogen atmosphere with methane lakes and rivers — Earth-like weather cycle.', size: '5,150 km' },
            { name: 'Io', planet: 'Jupiter', img: IMG(957905), highlight: 'Most volcanically active body in the solar system — over 400 active volcanoes.', size: '3,643 km' },
            { name: 'Enceladus', planet: 'Saturn', img: IMG(1072824), highlight: 'Geysers of water vapor erupt from a global ocean, containing organic compounds.', size: '504 km' },
            { name: 'Ganymede', planet: 'Jupiter', img: IMG(7672272), highlight: 'Largest moon in the solar system — bigger than Mercury, with its own magnetic field.', size: '5,268 km' },
          ].map((m) => (
            <div key={m.name} className="glass rounded-2xl overflow-hidden card-hover">
              <div className="relative h-44">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-black/50 text-gray-300 text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {m.planet}
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-orbitron font-bold text-white">{m.name}</h3>
                  <span className="text-xs text-gray-500">{m.size}</span>
                </div>
                <p className="text-sm text-gray-400">{m.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
