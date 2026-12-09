import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Handcrafted woodwork, built for you</h1>
        <p>
          WoodChuck builds custom furniture and outdoor pieces by hand.
          Browse past work, then tell us what you'd like made.
        </p>

        <div className="hero-buttons">
          <Link to="/gallery" className="btn btn-solid">
            View the Gallery
          </Link>
          <Link to="/request" className="btn btn-outline">
            Request a Project
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;