import './HowItWorks.css';

const steps = [
  {
    title: 'Browse the gallery',
    text: 'Look through past pieces to get a feel for the style, materials, and craftsmanship.',
  },
  {
    title: 'Send a request',
    text: 'Create an account and describe what you want built, including sizes, wood type, and any inspiration.',
  },
  {
    title: 'Your piece gets built',
    text: 'You will hear back to talk through details and pricing, then your piece is made by hand.',
  },
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="section-inner">
        <h2 className="section-title">How it works</h2>
        <p className="section-subtitle">
          Every piece is custom, so it starts with a conversation.
        </p>

        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;