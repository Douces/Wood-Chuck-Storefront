import { Link } from 'react-router-dom';
import './CallToAction.css';

function CallToAction() {
  return (
    <section className="cta">
      <div className="cta-content">
        <h2>Have a piece in mind?</h2>
        <p>
          Tell us what you'd like built and we'll take it from there.
        </p>
        <Link to="/request" className="btn btn-solid">
          Request a Project
        </Link>
      </div>
    </section>
  );
}

export default CallToAction;