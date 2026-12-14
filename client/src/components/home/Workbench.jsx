import { currentProject } from '../../data/currentProject';
import './Workbench.css';

function formatDate(isoDate) {
  // adding a time keeps the date from shifting a day in some time zones
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function Workbench() {
  const { title, status, summary, updates } = currentProject;

  // newest update first, regardless of the order in the data file
  const sortedUpdates = [...updates].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <section className="workbench">
      <div className="section-inner">
        <h2 className="section-title">On The Workbench</h2>
        <p className="section-subtitle">
          Follow along with what's being built right now.
        </p>

        <div className="workbench-header">
          <h3>{title}</h3>
          {status && <span className="workbench-status">{status}</span>}
        </div>
        <p className="workbench-summary">{summary}</p>

        {sortedUpdates.length > 0 ? (
          <div className="update-grid">
            {sortedUpdates.map((update) => (
              <figure key={update.date + update.caption} className="update-card">
                <img src={update.image} alt={`${title}: ${update.caption}`} />
                <figcaption>
                  <time dateTime={update.date}>{formatDate(update.date)}</time>
                  <p>{update.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="workbench-empty">Progress photos coming soon.</p>
        )}
      </div>
    </section>
  );
}

export default Workbench;