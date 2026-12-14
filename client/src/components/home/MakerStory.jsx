import './MakerStory.css';

// Edit this block to change the section's content.
const story = {
  heading: 'Meet Chuck',
  photo: '/images/Chuck.jpg',
  photoAlt: 'Chuck working in the shop',
  quote: 'Sample quote: one line that captures why the work matters.',
  paragraphs: [
    'Sample text: this is where the story of how the woodworking got started will go, and what first drew him to working with his hands.',
    'Sample text: a few sentences about what keeps it going, the kinds of pieces he enjoys building most, and what he cares about in the craft.',
    'Sample text: a closing line about what customers can expect when they work together on a custom piece.',
  ],
};

function MakerStory() {
  return (
    <section className="maker-story">
      <div className="section-inner story-layout">
        <div className="story-photo">
          <img src={story.photo} alt={story.photoAlt} />
        </div>

        <div className="story-text">
          <h2>{story.heading}</h2>

          {story.quote && (
            <blockquote className="story-quote">{story.quote}</blockquote>
          )}

          {story.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MakerStory;