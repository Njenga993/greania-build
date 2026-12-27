import { FaDraftingCompass, FaHandshake, FaLeaf, FaUsers } from 'react-icons/fa';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import CallToAction from '../components/CallToAction';
import { areas } from '../data/company';
import { milestonesData } from '../data/milestones';
import stoneHouses from '../assets/photos/stone-houses.webp';

const values = [
  { Icon: FaLeaf, name: 'Sustainability', text: 'Local, low-impact materials wherever they suit the job.' },
  { Icon: FaDraftingCompass, name: 'Quality', text: 'Careful workmanship from foundation to finish.' },
  { Icon: FaHandshake, name: 'Integrity', text: 'Clear processes and honest pricing.' },
  { Icon: FaUsers, name: 'Client focus', text: 'You are part of every decision, from first visit to handover.' },
];

function About() {
  return (
    <>
      <SEO
        path="/about"
        title="About us | Greania Build Solutions"
        description="Greania Build Solutions was founded in 2020. We combine traditional earth building with modern construction for homes and community projects in Kenya."
      />
      <PageHero
        image={stoneHouses}
        alt="Stone block houses with white columns and green roof edges"
        position="50% 55%"
        title="Building since 2020"
        text="Greania Build Solutions is a Kenyan construction company based in Gilgil, Nakuru County."
      />

      <section className="section wrap">
        <div className="two-col">
          <h2>Old methods, modern standards</h2>
          <div className="story">
            <p>We started in 2020 as a small team of builders who wanted Kenyan construction to be more sustainable. Today we work in several counties, on homes, seed banks, places of worship and community infrastructure.</p>
            <p>Much of our work uses earth, stone and timber found close to the site. We pair those materials with planned designs, site supervision and proper finishing, so the building lasts and is easy to maintain.</p>
          </div>
        </div>
        <ul className="values">
          {values.map((v) => <li key={v.name}><v.Icon aria-hidden="true" /><h3>{v.name}</h3>{v.text}</li>)}
        </ul>
      </section>

      <section className="wrap">
        <div className="panel years-panel">
          <div className="head"><h2>Year by year</h2></div>
          <ol className="years" tabIndex="0" aria-label="Company milestones">
            {milestonesData.map((m) => (
              <li key={m.year}><b>{m.year}</b>{m.events.map((e) => <p key={e}>{e}</p>)}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section wrap">
        <div className="head">
          <h2>Where we build</h2>
          <p className="lead">These are our main counties. We also work in Machakos and take on projects across Kenya.</p>
        </div>
        <div className="areas">
          {areas.map((a) => (
            <div key={a.name}><h3>{a.name}</h3><ul>{a.towns.map((t) => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}

export default About;
