import { Link } from 'react-router-dom';
import makueni from '../assets/photos/makueni.webp';
import makueniSmall from '../assets/photos/makueni-small.webp';

// x and y are percentages of the photo, not of the screen.
const tags = [
  { label: 'Timber roof', x: 47, y: 30 },
  { label: 'Earth block walls', x: 49, y: 64 },
  { label: 'Reused tyres at the base', x: 72, y: 79 },
];

function HomeHero() {
  return (
    <header className="hero">
      <div className="hero-photo">
        <img
          src={makueni}
          srcSet={`${makueniSmall} 800w, ${makueni} 1600w`}
          sizes="100vw"
          alt="A builder at work on red earth-block walls under a new timber roof in Makueni"
          fetchPriority="high"
        />
        {tags.map((tag) => (
          <span className="tag" key={tag.label} style={{ left: `${tag.x}%`, top: `${tag.y}%` }}>{tag.label}</span>
        ))}
      </div>
      <div className="hero-panel">
        <h1>We build with earth and stone</h1>
        <p className="lead">Homes, seed banks and community buildings across Kenya, from our office in Gilgil.</p>
        <div className="btn-row">
          <Link to="/contact" className="btn btn-main">Request a quote</Link>
          <Link to="/projects" className="btn btn-line">See our projects</Link>
        </div>
      </div>
    </header>
  );
}

export default HomeHero;
