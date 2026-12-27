import { useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';

const shown = ['mud-house-construction', 'seedbank-development', 'stone-houses', 'sacred-space-renovation'];
const panels = shown.map((slug) => servicesData.find((s) => s.slug === slug));
const others = servicesData.filter((s) => s.Icon);

function BuildPanels() {
  const [active, setActive] = useState(0);

  return (
    <section className="section wrap">
      <div className="head">
        <h2>What we build</h2>
        <Link to="/services" className="btn btn-dark">See all services</Link>
      </div>
      <div className="builds">
        {panels.map((s, i) => (
          <div className={i === active ? 'build on' : 'build'} key={s.slug} onMouseEnter={() => setActive(i)}>
            <img src={s.image} alt="" loading="lazy" />
            <button type="button" className="build-tab" aria-expanded={i === active} aria-label={s.title} onClick={() => setActive(i)}>
              <span>{s.title}</span>
            </button>
            <div className="build-card">
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <Link to={`/services#${s.slug}`} aria-label={`More about ${s.title.toLowerCase()}`}>More about this</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="others">
        {others.map((s) => (
          <Link to={`/services#${s.slug}`} key={s.slug}><s.Icon aria-hidden="true" />{s.title}</Link>
        ))}
      </div>
    </section>
  );
}

export default BuildPanels;
