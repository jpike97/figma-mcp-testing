import { Button } from '../Button/Button';
import './Extension.scss';

export const Extension = () => {
  return (
    <section className="extension">
      <div className="extension__container">
        <div className="extension__content">
          <h2 className="extension__title">
            Use as <span className="extension__highlight">Extension</span>
          </h2>
          <p className="extension__description">
            Use the web clipper extension, available on Chrome and Firefox, to save web pages
            or take screenshots as notes.
          </p>
          <Button variant="light">
            Let's Go →
          </Button>
        </div>
        <div className="extension__image">
          <div className="extension__placeholder"></div>
        </div>
      </div>
    </section>
  );
};
