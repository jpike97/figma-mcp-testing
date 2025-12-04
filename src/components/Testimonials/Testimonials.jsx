import './Testimonials.scss';

export const Testimonials = () => {
  const testimonials = [
    {
      quote: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      author: 'Oberon Shaw, MCH',
      avatar: '👨',
      highlighted: false
    },
    {
      quote: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      author: 'Oberon Shaw, MCH',
      avatar: '👨',
      highlighted: true
    },
    {
      quote: 'Whitepace is designed as a collaboration tool for businesses that is a full project management solution.',
      author: 'Oberon Shaw, MCH',
      avatar: '👨',
      highlighted: true
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials__container">
        <h2 className="testimonials__title">What Our Clients Says</h2>
        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`testimonials__card ${testimonial.highlighted ? 'testimonials__card--highlighted' : ''}`}
            >
              <div className="testimonials__quote-icon">"</div>
              <p className="testimonials__quote">{testimonial.quote}</p>
              <div className="testimonials__author">
                <div className="testimonials__avatar">{testimonial.avatar}</div>
                <div className="testimonials__info">
                  <div className="testimonials__name">{testimonial.author}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials__dots">
          <span className="testimonials__dot testimonials__dot--active"></span>
          <span className="testimonials__dot"></span>
          <span className="testimonials__dot"></span>
        </div>
      </div>
    </section>
  );
};
