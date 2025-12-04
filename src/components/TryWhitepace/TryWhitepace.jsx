import { Button } from '../Button/Button';
import './TryWhitepace.scss';

export const TryWhitepace = () => {
  return (
    <section className="try-whitepace">
      <div className="try-whitepace__container">
        <h2 className="try-whitepace__title">
          Try Whitepace<br />today
        </h2>
        <p className="try-whitepace__description">
          Get started for free.<br />
          Add your whole team as your needs grow.
        </p>
        <Button variant="light" icon="→">
          Try Taskey free
        </Button>
        <p className="try-whitepace__note">
          On a big team? Contact sales
        </p>
        <div className="try-whitepace__platforms">
          <span className="try-whitepace__platform">🍎</span>
          <span className="try-whitepace__platform">⊞</span>
          <span className="try-whitepace__platform">🤖</span>
        </div>
      </div>
    </section>
  );
};
