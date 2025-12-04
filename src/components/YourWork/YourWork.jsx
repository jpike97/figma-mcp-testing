import { Button } from '../Button/Button';
import './YourWork.scss';

export const YourWork = () => {
  return (
    <section className="your-work">
      <div className="your-work__container">
        <h2 className="your-work__title">
          Your work, everywhere you are
        </h2>
        <p className="your-work__description">
          Access your notes from your computer, phone or tablet by synchronising with various
          services, including whitepace, Dropbox and OneDrive. The app is available on Windows,
          macOS, Linux, Android and iOS. A terminal app is also available!
        </p>
        <Button variant="light" icon="→">
          Try Taskey
        </Button>
      </div>
    </section>
  );
};
