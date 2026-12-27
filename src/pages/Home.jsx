import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import HomeHero from '../components/HomeHero';
import BuildPanels from '../components/BuildPanels';
import BuildStages from '../components/BuildStages';
import CallToAction from '../components/CallToAction';
import { processSteps } from '../data/services';
import stoneHouses from '../assets/photos/stone-houses.webp';

function Home() {
  return (
    <>
      <SEO
        title="Greania Build Solutions | Earth, stone and community buildings in Kenya"
        description="Construction company in Gilgil, Nakuru County. We build mud houses, seed banks, stone homes and community buildings across Kenya. Free consultation."
      />
      <HomeHero />
      <BuildPanels />

      <section className="wrap">
        <div className="panel intro">
          <div className="intro-photo">
            <img src={stoneHouses} alt="Two stone block houses with white columns and green roof edges facing a path" loading="lazy" />
            <p className="fact"><b>10</b><span>mud houses built for families in Turkana</span></p>
          </div>
          <div className="intro-text">
            <h2>Local materials, properly built</h2>
            <p className="lead">We started in 2020 as a small team of builders. Today we work in several counties, using earth, stone and timber found close to the site.</p>
            <div className="facts">
              <p><b>50</b><span>homes wired for electricity</span></p>
              <p><b>50+</b><span>people certified in sustainable building</span></p>
            </div>
            <Link to="/about" className="btn btn-line">About Greania</Link>
          </div>
        </div>
      </section>

      <BuildStages />

      <section className="section wrap">
        <div className="head"><h2>How a project runs</h2></div>
        <ol className="steps">
          {processSteps.map((step, i) => (
            <li key={step.title}><b>{i + 1}</b><h3>{step.title}</h3><p>{step.text}</p></li>
          ))}
        </ol>
      </section>

      <CallToAction />
    </>
  );
}

export default Home;
