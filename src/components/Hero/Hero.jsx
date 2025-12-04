import { Button } from '../Button/Button';
import './Hero.scss';

export const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            Get More Done with whitepace
          </h1>
          <p className="hero__description">
            Project management software that enables your teams to collaborate, plan,
            analyze and manage everyday tasks
          </p>
          <Button variant="primary" icon="→">
            Try Whitepace free
          </Button>
        </div>
        <div className="hero__image">
          <div className="hero__placeholder"></div>
        </div>
      </div>
    </section>
  );
};
