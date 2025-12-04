import { Button } from '../Button/Button';
import './Pricing.scss';

export const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Capture ideas and find them quickly',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks'
      ],
      buttonText: 'Get Started',
      buttonVariant: 'secondary',
      highlighted: false
    },
    {
      name: 'Personal',
      price: '$11.99',
      description: 'Keep home and family on track',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks'
      ],
      buttonText: 'Get Started',
      buttonVariant: 'primary',
      highlighted: true
    },
    {
      name: 'Organization',
      price: '$49.99',
      description: 'Capture ideas and find them quickly',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks'
      ],
      buttonText: 'Get Started',
      buttonVariant: 'secondary',
      highlighted: false
    }
  ];

  return (
    <section className="pricing">
      <div className="pricing__container">
        <div className="pricing__header">
          <h2 className="pricing__title">Choose Your Plan</h2>
          <p className="pricing__subtitle">
            Whether you want to get organized, keep your personal life on track, or boost workplace
            productivity, Evernote has the right plan for you.
          </p>
        </div>
        <div className="pricing__plans">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing__card ${plan.highlighted ? 'pricing__card--highlighted' : ''}`}
            >
              <h3 className="pricing__plan-name">{plan.name}</h3>
              <div className="pricing__price">{plan.price}</div>
              <p className="pricing__plan-description">{plan.description}</p>
              <ul className="pricing__features">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="pricing__feature">
                    <span className="pricing__feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant={plan.buttonVariant} className="pricing__button">
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
