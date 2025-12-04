import { Button } from '../Button/Button';
import './WorkTogether.scss';

export const WorkTogether = () => {
  return (
    <section className="work-together">
      <div className="work-together__container">
        <div className="work-together__icons">
          <div className="work-together__icon work-together__icon--red"></div>
          <div className="work-together__icon work-together__icon--blue-light"></div>
          <div className="work-together__icon work-together__icon--yellow"></div>
          <div className="work-together__icon work-together__icon--green"></div>
          <div className="work-together__icon work-together__icon--blue"></div>
          <div className="work-together__icon work-together__icon--orange"></div>
          <div className="work-together__icon work-together__icon--purple"></div>
        </div>
        <div className="work-together__content">
          <h2 className="work-together__title">Work together</h2>
          <p className="work-together__description">
            With whitepace, share your notes with your colleagues and collaborate on them.
            You can also publish a note to the internet and share the URL with others.
          </p>
          <Button variant="primary" icon="→">
            Try it now
          </Button>
        </div>
      </div>
    </section>
  );
};
