import { useState } from 'react';
import { Rocket, Radio, Users, Telescope } from 'lucide-react';

const IMG = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ── Section 16: Space Age History ────────────────────────────────────────────
export function SpaceAgeSection() {
  const milestones = [
    { year: '1957', event: 'Sputnik 1 Launched', detail: 'First artificial satellite; the Space Age begins. The Soviet Union stuns the world.' },
    { year: '1961', event: 'Yuri Gagarin', detail: 'First human in space — orbited Earth in 108 minutes aboard Vostok 1.' },
    { year: '1969', event: 'Moon Landing', detail: 'Apollo 11: Armstrong and Aldrin walk on the Moon. "One giant leap for mankind."' },
    { year: '1977', event: 'Voyager 1 & 2', detail: 'Twin probes launched to explore the outer planets and beyond the solar system.' },
    { year: '1990', event: 'Hubble Telescope', detail: 'Space telescope reveals the universe in unprecedented detail from orbit.' },
    { year: '1998', event: 'ISS Construction', detail: 'International Space Station assembly begins — largest human-made structure in space.' },
    { year: '2004', event: 'Mars Rovers', detail: 'Spirit and Opportunity land on Mars, proving ancient water activity.' },
    { year: '2015', event: 'Pluto Flyby', detail: 'New Horizons reveals Pluto\'s complex geology — mountains, plains, and possible ocean.' },
    { year: '2019', event: 'Black Hole Image', detail: 'Event Horizon Telescope captures first-ever image of a black hole in M87.' },
    { year: '2021', event: 'James Webb', detail: 'Launched on Christmas Day — the most powerful space telescope ever built.' },
    { year: '2024', event: 'Artemis Era', detail: 'NASA\'s Artemis program prepares to return humans to the Moon.' },
  ];

  return (
    <section id="exploration" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020818] via-[#04101e] to-[#020818]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 text-sm uppercase tracking-widest mb-4">
            <Rocket className="w-4 h-4" /> Section 16
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">The Space Age</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            From Sputnik's beep to Webb's first images — humanity's journey into space spans 67 years of
            triumphs, tragedies, and astonishing discoveries.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-cyan-500/20 to-transparent" />
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className={`flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-4 ml-16 md:ml-0`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                  <div className="glass rounded-xl p-4 card-hover inline-block text-left max-w-xs">
                    <div className="font-orbitron text-sm font-bold text-cyan-400 mb-1">{m.year}</div>
                    <div className="font-semibold text-white mb-1">{m.event}</div>
                    <p className="text-xs text-gray-400">{m.detail}</p>
                  </div>
                </div>
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-cyan-500/40 border-2 border-cyan-400 flex-shrink-0" />
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 17: Apollo Program ────────────────────────────────────────────────
export function ApolloSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-yellow-400 text-sm uppercase tracking-widest mb-4">
            <Rocket className="w-4 h-4" /> Section 17
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Apollo Program</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            NASA's Apollo program put 12 humans on the Moon between 1969 and 1972 —
            the greatest engineering achievement in human history.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { v: '12', l: 'Moonwalkers' },
                  { v: '842 lbs', l: 'Moon rocks returned' },
                  { v: '6', l: 'Successful landings' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-orbitron text-2xl font-bold text-yellow-400">{s.v}</div>
                    <div className="text-xs text-gray-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {[
              { mission: 'Apollo 11', date: 'July 1969', crew: 'Armstrong, Aldrin, Collins', note: 'First Moon landing — Sea of Tranquility' },
              { mission: 'Apollo 13', date: 'April 1970', crew: 'Lovell, Swigert, Haise', note: '"Successful failure" — crew survived against all odds' },
              { mission: 'Apollo 17', date: 'Dec 1972', crew: 'Cernan, Schmitt, Evans', note: 'Last Moon landing — longest surface stay (75 hrs)' },
            ].map((a) => (
              <div key={a.mission} className="glass rounded-xl p-4 card-hover flex gap-4">
                <div className="w-16 h-16 bg-yellow-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-7 h-7 text-yellow-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-orbitron font-bold text-yellow-400">{a.mission}</span>
                    <span className="text-xs text-gray-500">{a.date}</span>
                  </div>
                  <div className="text-xs text-gray-300 mb-1">{a.crew}</div>
                  <div className="text-xs text-gray-400">{a.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <img
              src={IMG(998641)}
              alt="Apollo Astronaut"
              className="w-full h-64 object-cover rounded-2xl shadow-2xl shadow-yellow-400/10"
            />
            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-3">Apollo 11 — July 20, 1969</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                At 20:17 UTC, the Eagle lunar module landed in the Sea of Tranquility.
                Neil Armstrong stepped onto the lunar surface at 02:56 UTC the following day,
                uttering the words: <em className="text-yellow-400">"That's one small step for man, one giant leap for mankind."</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 18: Space Telescopes ─────────────────────────────────────────────
export function TelescopesSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#040c1a] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-blue-400 text-sm uppercase tracking-widest mb-4">
            <Telescope className="w-4 h-4" /> Section 18
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Space Telescopes</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            By placing telescopes above Earth's atmosphere, we can observe the universe in wavelengths
            impossible from the ground, revealing unprecedented cosmic detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: 'Hubble Space Telescope',
              launched: '1990',
              wavelength: 'UV, Visible, Near-IR',
              orbit: '547 km',
              img: IMG(2104153),
              highlight: 'Determined the expansion rate of the universe and discovered that expansion is accelerating. Over 1.5 million observations.',
            },
            {
              name: 'James Webb Space Telescope',
              launched: '2021',
              wavelength: 'Near/Mid-Infrared',
              orbit: 'L2 Lagrange Point (1.5M km)',
              img: IMG(8036089),
              highlight: 'Peers through dust clouds to see first galaxies, characterizes exoplanet atmospheres, and studies cosmic dawn.',
            },
            {
              name: 'Chandra X-ray',
              launched: '1999',
              wavelength: 'X-ray',
              orbit: 'Highly elliptical, 139,000 km',
              img: IMG(11032475),
              highlight: 'Reveals high-energy phenomena: black holes, neutron stars, supernova remnants, and dark matter distribution.',
            },
            {
              name: 'Spitzer Space Telescope',
              launched: '2003',
              wavelength: 'Infrared (retired 2020)',
              orbit: 'Earth-trailing solar orbit',
              img: IMG(1072824),
              highlight: 'Revealed star-forming regions, exoplanet atmospheres, and detected the largest ring of Saturn.',
            },
            {
              name: 'Kepler Space Telescope',
              launched: '2009',
              wavelength: 'Visible (retired 2018)',
              orbit: 'Earth-trailing heliocentric',
              img: IMG(957905),
              highlight: 'Discovered 2,662 exoplanets; showed Earth-sized planets are common throughout the galaxy.',
            },
            {
              name: 'Fermi Gamma-ray',
              launched: '2008',
              wavelength: 'Gamma-ray',
              orbit: '550 km',
              img: IMG(1341279),
              highlight: 'Detected gamma-ray bursts, mapped the Milky Way, and searched for dark matter annihilation signatures.',
            },
          ].map((t) => (
            <div key={t.name} className="glass rounded-2xl overflow-hidden card-hover">
              <div className="relative h-44">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020818] to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-xs bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {t.wavelength}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="font-orbitron font-bold text-white text-sm mb-1">{t.name}</div>
                <div className="flex gap-3 text-xs text-gray-500 mb-3">
                  <span>Launched: {t.launched}</span>
                  <span>•</span>
                  <span>{t.orbit}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{t.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Section 19: Mars Exploration ─────────────────────────────────────────────
export function MarsSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/5 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-red-400 text-sm uppercase tracking-widest mb-4">
            <Radio className="w-4 h-4" /> Section 19
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">Mars Exploration</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            Our neighboring planet has been explored by over 50 spacecraft. Today, rovers inch across
            Martian soil searching for signs of ancient life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
          <div>
            <img
              src={IMG(3910141)}
              alt="Mars"
              className="w-full h-72 object-cover rounded-2xl shadow-2xl shadow-red-500/15 mb-6"
            />
            <div className="grid grid-cols-2 gap-4">
              {[
                { l: 'Olympus Mons', v: '21.9 km high', sub: 'Tallest volcano in solar system' },
                { l: 'Valles Marineris', v: '4,000 km long', sub: 'Deepest canyon system known' },
                { l: 'Gravity', v: '3.72 m/s²', sub: '38% of Earth\'s gravity' },
                { l: 'Atmosphere', v: '95% CO₂', sub: '0.6% Earth pressure' },
              ].map((s) => (
                <div key={s.l} className="glass rounded-xl p-4">
                  <div className="font-orbitron text-sm font-bold text-red-400">{s.v}</div>
                  <div className="text-xs text-white mt-1">{s.l}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-orbitron text-lg font-bold text-white mb-4">Mission Timeline</h3>
            {[
              { name: 'Mariner 4', year: '1965', agency: 'NASA', feat: 'First successful Mars flyby; revealed a cratered, Moon-like surface.' },
              { name: 'Viking 1 & 2', year: '1976', agency: 'NASA', feat: 'First successful Mars landers; searched for signs of life in the soil.' },
              { name: 'Mars Pathfinder', year: '1997', agency: 'NASA', feat: 'Deployed Sojourner — first Mars rover. Proved roving was feasible.' },
              { name: 'Spirit & Opportunity', year: '2004', agency: 'NASA', feat: 'Found conclusive evidence Mars once had liquid water on its surface.' },
              { name: 'Curiosity', year: '2012', agency: 'NASA', feat: 'Nuclear-powered rover; confirmed ancient habitable environment in Gale Crater.' },
              { name: 'Perseverance', year: '2021', agency: 'NASA', feat: 'Collecting rock samples; deployed Ingenuity helicopter — first powered flight on another world.' },
              { name: 'Tianwen-1', year: '2021', agency: 'CNSA', feat: 'China\'s first Mars mission — orbiter + lander + Zhurong rover.' },
            ].map((m) => (
              <div key={m.name} className="glass rounded-xl p-4 card-hover border-l-2 border-red-500/40">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-white text-sm">{m.name}</span>
                  <span className="text-xs text-red-400">{m.year}</span>
                  <span className="text-xs text-gray-500 ml-auto">{m.agency}</span>
                </div>
                <p className="text-xs text-gray-400">{m.feat}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section 20: International Space Station ──────────────────────────────────
export function ISSSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#020818] via-[#050d1a] to-[#020818]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-teal-400 text-sm uppercase tracking-widest mb-4">
            <Users className="w-4 h-4" /> Section 20
          </div>
          <h2 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-4">International Space Station</h2>
          <div className="section-divider" />
          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            The largest human-made structure in space — a collaborative achievement of 15 nations,
            continuously inhabited since November 2, 2000.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { v: '408 km', l: 'Orbital Altitude', icon: '🛸' },
            { v: '27,600 km/h', l: 'Orbital Speed', icon: '⚡' },
            { v: '92 min', l: 'Orbit Period', icon: '🔄' },
            { v: '109 m', l: 'Width (solar panels)', icon: '☀️' },
            { v: '420 tonnes', l: 'Total Mass', icon: '⚖️' },
            { v: '250+', l: 'Crew Members Ever', icon: '👨‍🚀' },
            { v: '15', l: 'Partner Nations', icon: '🌍' },
            { v: '24 yrs+', l: 'Continuous Habitation', icon: '🏠' },
          ].map((s) => (
            <div key={s.l} className="glass rounded-xl p-4 text-center card-hover">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-orbitron text-xl font-bold text-teal-400">{s.v}</div>
              <div className="text-xs text-gray-400 mt-1">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-orbitron text-lg font-bold text-white mb-5">Scientific Research</h3>
            <div className="space-y-3">
              {[
                { area: 'Biology & Medicine', ex: 'Effects of microgravity on human physiology; cancer research in space' },
                { area: 'Physics', ex: 'Cold Atom Lab — coldest known place in the universe (-273.1499°C)' },
                { area: 'Astronomy', ex: 'Alpha Magnetic Spectrometer detecting dark matter and antimatter' },
                { area: 'Earth Science', ex: 'Monitoring climate change, natural disasters, and polar ice caps' },
                { area: 'Technology', ex: 'Testing next-generation life support, propulsion, and materials' },
              ].map((r) => (
                <div key={r.area} className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium text-white">{r.area}: </span>
                    <span className="text-sm text-gray-400">{r.ex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <img
              src={IMG(2098427)}
              alt="ISS"
              className="w-full h-44 object-cover rounded-2xl"
            />
            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">A Day on the ISS</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div>06:00 — Wake-up, personal hygiene, breakfast</div>
                <div>08:30 — Daily planning conference with Mission Control</div>
                <div>10:00 — Scientific experiments and maintenance</div>
                <div>13:00 — Lunch, exercise (2 hrs/day mandatory)</div>
                <div>19:30 — Evening planning, dinner</div>
                <div>21:30 — Free time, sleep preparation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
