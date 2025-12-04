import './Sponsors.scss';

export const Sponsors = () => {
  const sponsors = [
    { name: 'Apple', logo: '🍎' },
    { name: 'Microsoft', logo: '⊞' },
    { name: 'Slack', logo: '#' },
    { name: 'Google', logo: 'G' }
  ];

  return (
    <section className="sponsors">
      <div className="sponsors__container">
        <h2 className="sponsors__title">Our sponsors</h2>
        <div className="sponsors__grid">
          {sponsors.map((sponsor, index) => (
            <div key={index} className="sponsors__item">
              <div className="sponsors__logo">{sponsor.logo}</div>
              <span className="sponsors__name">{sponsor.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
