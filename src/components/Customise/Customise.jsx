import { Button } from '../Button/Button';
import './Customise.scss';

export const Customise = () => {
  return (
    <section className="customise">
      <div className="customise__container">
        <div className="customise__image">
          <div className="customise__placeholder"></div>
        </div>
        <div className="customise__content">
          <h2 className="customise__title">
            Customise it to your needs
          </h2>
          <p className="customise__description">
            Customise the app with plugins, custom themes and multiple text editors (Rich
            Text or Markdown). Or create your own scripts and plugins using the Extension API.
          </p>
          <Button variant="primary" icon="→">
            Let's Go
          </Button>
        </div>
      </div>
    </section>
  );
};
