import { Button } from '../Button/Button';
import './DataSecurity.scss';

export const DataSecurity = () => {
  return (
    <section className="data-security">
      <div className="data-security__container">
        <div className="data-security__content">
          <h2 className="data-security__title">
            100% your data
          </h2>
          <p className="data-security__description">
            The app is open source and your notes are saved to an open format, so you'll always
            have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and
            ensure no-one but yourself can access them.
          </p>
          <Button variant="primary" icon="→">
            Read more
          </Button>
        </div>
        <div className="data-security__illustration">
          <div className="data-security__icons">
            <div className="data-security__icon data-security__icon--1"></div>
            <div className="data-security__icon data-security__icon--2"></div>
            <div className="data-security__icon data-security__icon--3"></div>
            <div className="data-security__icon data-security__icon--4"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
