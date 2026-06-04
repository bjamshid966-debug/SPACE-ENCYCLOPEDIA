import { useState } from 'react';
import { Dna, Wifi, Cpu, Globe2, Zap, Star } from 'lucide-react';

const IMG = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ── Section 21: Astrobiology ─────────────────────────────────────────────────
export function AstrobiologySection() {
  return (
    <section id="mysteries" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020818] via-[#031209] to-[#020818]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[300px] bg-green-600/5 rounded-full blur-[80px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-green-400 text-sm uppercase tracking-widest mb-4">
            <Dna className="w-4 h-4" /> Section 21
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Astrobiology</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The study of the origin, evolution, and distribution of life in the universe —
            and the search for life beyond our pale blue dot.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-orbitron text-lg font-bold text-white mb-4">Habitable Zone (Goldilocks Zone)</h3>
              <p className="text-gray-400 text-sm mb-4">
                The region around a star where liquid water could exist on a planet's surface.
                Too close = too hot, water evaporates. Too far = too cold, water freezes.
              </p>
              <div className="flex items-center gap-2 text-xs mb-2">
                <span className="text-red-400">☀️ Star</span>
                <div className="flex-1 h-4 rounded-full overflow-hidden flex">
                  <div className="w-1/4 bg-red-500/40" />
                  <div className="w-2/4 bg-gradient-to-r from-green-500/40 via-green-400/60 to-green-500/40" />
                  <div className="w-1/4 bg-blue-500/30" />
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Too Hot</span>
                <span className="text-green-400">Habitable Zone</span>
                <span>Too Cold</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Extremophiles on Earth',
                  desc: 'Organisms thriving in extreme conditions: hydrothermal vents, acid lakes, polar ice — expanding the range of habitable environments.',
                  icon: '🦠',
                },
                {
                  title: 'Panspermia Hypothesis',
                  desc: 'Life\'s building blocks — or life itself — may travel between planets via meteorites, comets, or even stellar winds.',
                  icon: '☄️',
                },
                {
                  title: 'Biosignatures',
                  desc: 'Chemical or physical signs of life: atmospheric oxygen, methane, specific spectral lines detectable by telescopes like JWST.',
                  icon: '🔬',
                },
                {
                  title: 'Technosignatures',
                  desc: 'Evidence of technological civilizations: radio signals, megastructures (Dyson spheres), laser pulses, artificial light spectra.',
                  icon: '📡',
                },
              ].map((c) => (
                <div key={c.title} className="glass rounded-xl p-5 card-hover">
                  <div className="text-3xl mb-3">{c.icon}</div>
                  <h3 className="font-semibold text-white text-sm mb-2">{c.title}</h3>
                  <p className="text-xs text-gray-400">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <img
              src={IMG(1624668)}
              alt="Astrobiology"
              className="w-full h-48 object-cover rounded-2xl"
            />
            <div className="glass rounded-2xl p-5">
              <h3 className="font-orbitron text-sm font-bold text-green-400 uppercase tracking-wider mb-4">Top Life Candidates</h3>
              {[
                { body: 'Europa', reason: 'Global subsurface ocean with possible hydrothermal vents' },
                { body: 'Enceladus', reason: 'Active water geysers containing organic molecules' },
                { body: 'Mars', reason: 'Ancient habitable environment; subsurface liquid water possible' },
                { body: 'Titan', reason: 'Methane-based chemistry; unique to our solar system' },
                { body: 'Proxima b', reason: 'In habitable zone of nearest star system' },
              ].map((c) => (
                <div key={c.body} className="mb-3 last:mb-0">
                  <div className="text-sm font-medium text-white">{c.body}</div>
                  <div className="text-xs text-gray-400">{c.reason}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 22: SETI ─────────────────────────────────────────────────────────
export function SETISection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-sm uppercase tracking-widest mb-4">
            <Wifi className="w-4 h-4" /> Section 22
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">SETI & The Drake Equation</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The Search for Extraterrestrial Intelligence — 60 years of listening to the cosmos
            for a signal that would change everything.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Drake Equation */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-orbitron text-lg font-bold text-cyan-400 mb-6">The Drake Equation</h3>
            <div className="text-center mb-6">
              <div className="font-orbitron text-xl text-white mb-4">N = R* × fp × ne × fl × fi × fc × L</div>
            </div>
            <div className="space-y-3">
              {[
                { sym: 'R*', desc: 'Rate of star formation in the Milky Way' },
                { sym: 'fp', desc: 'Fraction of stars with planetary systems' },
                { sym: 'ne', desc: 'Number of habitable planets per system' },
                { sym: 'fl', desc: 'Fraction where life actually develops' },
                { sym: 'fi', desc: 'Fraction with intelligent life' },
                { sym: 'fc', desc: 'Fraction that develop detectable technology' },
                { sym: 'L', desc: 'Lifespan of a communicating civilization (years)' },
              ].map((v) => (
                <div key={v.sym} className="flex items-center gap-3">
                  <div className="w-10 h-8 bg-cyan-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-orbitron text-cyan-400 text-xs font-bold">{v.sym}</span>
                  </div>
                  <span className="text-sm text-gray-400">{v.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notable signals & missions */}
          <div className="space-y-4">
            {[
              {
                event: 'Wow! Signal',
                date: 'Aug 15, 1977',
                desc: 'A strong narrowband radio signal at 1420 MHz detected by Jerry Ehman at Big Ear telescope. Never repeated or explained.',
                status: 'Unexplained',
              },
              {
                event: 'Project Ozma',
                date: '1960',
                desc: 'First modern SETI search; Frank Drake pointed Green Bank radio telescope at two nearby sun-like stars.',
                status: 'No detection',
              },
              {
                event: 'Breakthrough Listen',
                date: '2015–present',
                desc: 'Largest ever SETI program, surveying 1M nearest stars and 100 nearest galaxies for artificial signals.',
                status: 'Ongoing',
              },
              {
                event: 'FAST Telescope',
                date: '2016–present',
                desc: 'China\'s 500-meter FAST — world\'s largest radio telescope — actively searching for extraterrestrial signals.',
                status: 'Active',
              },
            ].map((e) => (
              <div key={e.event} className="glass rounded-xl p-4 card-hover">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-white text-sm">{e.event}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{e.date}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      e.status === 'Unexplained' ? 'bg-yellow-400/20 text-yellow-400' :
                      e.status === 'Ongoing' || e.status === 'Active' ? 'bg-green-400/20 text-green-400' :
                      'bg-gray-400/20 text-gray-400'
                    }`}>{e.status}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 23: Space Technology ─────────────────────────────────────────────
export function SpaceTechSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#040e1c] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 text-sm uppercase tracking-widest mb-4">
            <Cpu className="w-4 h-4" /> Section 23
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Rocket Technology</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            From V-2 rockets to reusable super-heavy boosters, propulsion technology has been
            the fundamental gateway to the cosmos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
          <div className="space-y-4">
            {[
              { company: 'SpaceX', rocket: 'Falcon 9 / Starship', highlight: 'First orbital-class booster reuse; Starship is the most powerful rocket ever built.', payload: '22,800 kg to LEO', status: 'Operational' },
              { company: 'NASA', rocket: 'Space Launch System', highlight: 'Moon-class vehicle for Artemis program; evolved from Space Shuttle hardware.', payload: '95,000 kg to LEO', status: 'Active' },
              { company: 'ULA', rocket: 'Vulcan Centaur', highlight: 'Next-gen American rocket with BE-4 engines, designed for national security missions.', payload: '27,200 kg to LEO', status: 'Active' },
              { company: 'ISRO', rocket: 'LVM3', highlight: 'India\'s workhorse heavy-lift rocket; launched Chandrayaan-3 to the Moon in 2023.', payload: '8,000 kg to GTO', status: 'Active' },
              { company: 'Roscosmos', rocket: 'Soyuz', highlight: 'Most reliable rocket in history — 1,960+ flights since 1966, primary crew transport.', payload: '7,080 kg to LEO', status: 'Active' },
            ].map((r) => (
              <div key={r.rocket} className="glass rounded-xl p-5 card-hover">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <span className="text-xs text-blue-400 font-medium">{r.company}</span>
                    <div className="font-semibold text-white">{r.rocket}</div>
                  </div>
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{r.status}</span>
                </div>
                <p className="text-xs text-gray-400 mb-2">{r.highlight}</p>
                <div className="text-xs text-gray-500">Payload: {r.payload}</div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <img
              src={IMG(2104153)}
              alt="Rocket Technology"
              className="w-full h-56 object-cover rounded-2xl"
            />
            <div className="glass rounded-2xl p-6">
              <h3 className="font-orbitron text-sm font-bold text-blue-400 uppercase tracking-wider mb-4">Propulsion Types</h3>
              {[
                { type: 'Chemical', desc: 'Liquid/solid propellants — current standard. High thrust, relatively low efficiency (Isp 250–450 s).' },
                { type: 'Ion Thruster', desc: 'Electrically accelerated ions — very efficient but low thrust. Perfect for deep-space probes (Isp 1,500–10,000 s).' },
                { type: 'Nuclear Thermal', desc: 'Heat propellant with nuclear reactor — 2× better efficiency than chemical; likely key for Mars missions.' },
                { type: 'Solar Sail', desc: 'Photon pressure from sunlight pushes reflective sails — no propellant needed, continuous acceleration.' },
              ].map((p) => (
                <div key={p.type} className="mb-4 last:mb-0">
                  <div className="text-sm font-medium text-white mb-1">{p.type}</div>
                  <div className="text-xs text-gray-400">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 24: Commercial Space ─────────────────────────────────────────────
export function CommercialSpaceSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-sm uppercase tracking-widest mb-4">
            <Star className="w-4 h-4" /> Section 24
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Commercial Space Industry</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The new space race is being run by private companies — reducing launch costs by 90%
            and opening the cosmos to a new generation of explorers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { company: 'SpaceX', founded: '2002', ceo: 'Elon Musk', notable: 'Falcon 9, Dragon, Starlink, Starship', color: 'text-white', accent: 'border-white/20' },
            { company: 'Blue Origin', founded: '2000', ceo: 'Jeff Bezos', notable: 'New Shepard, New Glenn, BE-4 engine', color: 'text-blue-300', accent: 'border-blue-300/20' },
            { company: 'Virgin Galactic', founded: '2004', ceo: 'Richard Branson', notable: 'SpaceShipTwo, VSS Unity space tourism', color: 'text-red-300', accent: 'border-red-300/20' },
            { company: 'Rocket Lab', founded: '2006', ceo: 'Peter Beck', notable: 'Electron rocket, Neutron in development', color: 'text-orange-300', accent: 'border-orange-300/20' },
          ].map((c) => (
            <div key={c.company} className={`glass border rounded-2xl p-5 card-hover ${c.accent}`}>
              <div className={`font-orbitron text-xl font-bold mb-1 ${c.color}`}>{c.company}</div>
              <div className="text-xs text-gray-500 mb-3">Founded {c.founded} • {c.ceo}</div>
              <div className="text-xs text-gray-400">{c.notable}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { metric: '$630B', label: 'Space Economy 2023', sub: 'Expected to exceed $1 trillion by 2030', icon: '📈' },
            { metric: '6,000+', label: 'Active Satellites', sub: 'Starlink alone operates 5,000+ satellites', icon: '🛸' },
            { metric: '$1,500/kg', label: 'Falcon 9 to LEO', sub: 'Down from $54,000/kg on Space Shuttle', icon: '📉' },
          ].map((m) => (
            <div key={m.label} className="glass rounded-2xl p-6 text-center card-hover">
              <div className="text-4xl mb-3">{m.icon}</div>
              <div className="font-orbitron text-3xl font-black gradient-text mb-2">{m.metric}</div>
              <div className="font-semibold text-white mb-1">{m.label}</div>
              <div className="text-xs text-gray-500">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 25: Future of Space ──────────────────────────────────────────────
export function FutureSpaceSection() {
  return (
    <section id="future" className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#050b18] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-sm uppercase tracking-widest mb-4">
            <Globe2 className="w-4 h-4" /> Section 25
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Future of Space Exploration</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Humanity stands at the beginning of becoming a multi-planetary species.
            What lies ahead in the next 50 years of space exploration?
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            {
              decade: '2025–2030',
              title: 'Return to the Moon',
              img: IMG(355935),
              points: ['Artemis III — first woman/person of color on Moon', 'Lunar Gateway space station', 'Permanent lunar base beginnings', 'Commercial lunar payload delivery'],
            },
            {
              decade: '2030–2040',
              title: 'First Humans on Mars',
              img: IMG(3910141),
              points: ['SpaceX Starship Mars missions', 'Establishing first Mars outpost', 'In-situ resource utilization (ISRU)', 'Search for extant or fossil life'],
            },
            {
              decade: '2040–2100',
              title: 'Interplanetary Civilization',
              img: IMG(1169754),
              points: ['Self-sustaining Mars colony', 'Mining asteroids for resources', 'Robotic probes to Alpha Centauri', 'First Dyson swarm proposals'],
            },
          ].map((f) => (
            <div key={f.decade} className="glass rounded-2xl overflow-hidden card-hover">
              <div className="relative h-44">
                <img src={f.img} alt={f.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818] to-transparent" />
                <div className="absolute top-3 left-3 text-xs bg-cyan-500/30 text-cyan-300 px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {f.decade}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-orbitron font-bold text-white mb-3">{f.title}</h3>
                <ul className="space-y-1">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs text-gray-400">
                      <span className="text-cyan-400 mt-0.5">→</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Fermi Paradox */}
        <div className="glass rounded-2xl p-8">
          <div className="text-center mb-6">
            <h3 className="font-orbitron text-2xl font-bold text-white mb-2">The Fermi Paradox</h3>
            <p className="text-gray-400 text-sm">
              "Where is everybody?" — Enrico Fermi, 1950. If intelligent life is common, why haven't we heard from them?
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { solution: 'Great Filter', desc: 'A barrier — past or ahead — that prevents civilizations from reaching spacefaring status.' },
              { solution: 'Zoo Hypothesis', desc: 'Advanced civilizations deliberately avoid contact, observing us like animals in a nature reserve.' },
              { solution: 'Rare Earth', desc: 'Complex life requires such specific conditions that we may truly be alone in the observable universe.' },
              { solution: 'We\'re First', desc: 'Humans may be among the first intelligent life in the universe — the universe is young.' },
            ].map((s) => (
              <div key={s.solution} className="glass-cyan rounded-xl p-4 text-center card-hover">
                <div className="font-semibold text-white mb-2 text-sm">{s.solution}</div>
                <p className="text-xs text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 26: Space Weather ─────────────────────────────────────────────────
export function SpaceWeatherSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-300 text-sm uppercase tracking-widest mb-4">
            <Zap className="w-4 h-4" /> Section 26
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Space Weather</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The Sun doesn't just give us light — it bombards Earth with particles, magnetic fields,
            and plasma that can disable satellites, disrupt GPS, and cause auroras.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            {[
              { event: 'Solar Flares', class: 'X, M, C classes', impact: 'Radio blackouts, GPS disruption, satellite damage', freq: 'Daily–weekly' },
              { event: 'Coronal Mass Ejections', class: 'CME', impact: 'Geomagnetic storms, power grid disruptions, auroras at low latitudes', freq: '1–3 per day at solar max' },
              { event: 'Solar Energetic Particles', class: 'SEP', impact: 'Radiation risk to astronauts, satellite electronics damage', freq: 'Rare, following major events' },
              { event: 'Geomagnetic Storms', class: 'G1–G5', impact: 'Power grid fluctuations, pipeline corrosion, compass errors', freq: 'Several per year' },
            ].map((e) => (
              <div key={e.event} className="glass rounded-xl p-5 card-hover border-l-2 border-yellow-400/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white text-sm">{e.event}</span>
                  <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full">{e.class}</span>
                </div>
                <div className="text-xs text-gray-400 mb-1">{e.impact}</div>
                <div className="text-xs text-gray-500">Frequency: {e.freq}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <img
              src={IMG(956981)}
              alt="Aurora Borealis"
              className="w-full h-56 object-cover rounded-2xl shadow-2xl shadow-green-400/10"
            />
            <div className="glass rounded-2xl p-5">
              <h3 className="font-semibold text-white mb-2">Aurora Borealis & Australis</h3>
              <p className="text-sm text-gray-400 mb-3">
                When solar wind particles interact with Earth's magnetic field and atmosphere, they excite
                oxygen and nitrogen atoms, producing dazzling light shows visible near the poles.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="glass-cyan rounded-lg p-2">
                  <div className="text-green-400 font-medium">Green</div>
                  <div className="text-gray-400">Oxygen at 100–300 km</div>
                </div>
                <div className="glass-cyan rounded-lg p-2">
                  <div className="text-red-400 font-medium">Red</div>
                  <div className="text-gray-400">Oxygen above 300 km</div>
                </div>
                <div className="glass-cyan rounded-lg p-2">
                  <div className="text-blue-400 font-medium">Blue/Purple</div>
                  <div className="text-gray-400">Nitrogen molecules</div>
                </div>
                <div className="glass-cyan rounded-lg p-2">
                  <div className="text-pink-400 font-medium">Pink/Magenta</div>
                  <div className="text-gray-400">Ionized nitrogen</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 27: Cosmic Mysteries ─────────────────────────────────────────────
export function CosmicMysteriesSection() {
  const [active, setActive] = useState(0);

  const mysteries = [
    {
      title: 'Hubble Tension',
      short: 'Two methods of measuring the universe\'s expansion rate give inconsistent results. A fundamental flaw in our cosmological model?',
      detail: 'The Hubble constant (H₀) measured from the CMB gives ~67 km/s/Mpc, while measurements from Cepheid variables and Type Ia supernovae give ~73. This 9% discrepancy has persisted despite better measurements — suggesting unknown physics.',
    },
    {
      title: 'Matter-Antimatter Asymmetry',
      short: 'The Big Bang should have produced equal amounts of matter and antimatter. They should have annihilated each other. Why does matter dominate?',
      detail: 'CP violation — a slight difference in how matter and antimatter behave — exists but isn\'t strong enough to explain the observed asymmetry. This is one of physics\' deepest unsolved puzzles, studied at the LHC and B-factories.',
    },
    {
      title: 'The Multiverse',
      short: 'Inflation theory suggests our universe may be one of countless others in an infinite "multiverse" — each with different physical laws.',
      detail: 'Eternal inflation predicts an infinite number of bubble universes. String theory\'s landscape suggests 10^500 possible vacuum states. While untestable with current technology, multiverse theory elegantly explains fine-tuning puzzles.',
    },
    {
      title: 'Information Paradox',
      short: 'When matter falls into a black hole, does the information about it survive or disappear? This violates quantum mechanics if lost.',
      detail: 'Hawking radiation suggests black holes slowly evaporate, but the radiation seems random — apparently destroying the quantum information of the infallen matter. Recent work by Penington and Almheiri suggests information is preserved via "islands" in the black hole interior.',
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#04091a] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-400 text-sm uppercase tracking-widest mb-4">
            <Star className="w-4 h-4" /> Section 27
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Cosmic Mysteries</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The more we learn about the cosmos, the more mysterious it becomes. These are some of
            the deepest unsolved questions in modern physics and cosmology.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {mysteries.map((m, i) => (
              <button
                key={m.title}
                onClick={() => setActive(i)}
                className={`w-full text-left glass rounded-xl p-4 transition-all ${active === i ? 'border border-pink-400/40 bg-pink-500/5' : 'hover:bg-white/3'}`}
              >
                <div className="font-semibold text-white text-sm mb-1">{m.title}</div>
                <div className="text-xs text-gray-400 line-clamp-2">{m.short}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 glass rounded-2xl p-6">
            <h3 className="font-orbitron text-xl font-bold text-white mb-3">{mysteries[active].title}</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">{mysteries[active].short}</p>
            <div className="border-t border-white/10 pt-4">
              <p className="text-sm text-gray-400 leading-relaxed">{mysteries[active].detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
