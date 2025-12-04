import { Button } from '../Button/Button';
import './FavoriteApps.scss';

export const FavoriteApps = () => {
  const apps = [
    { icon: '📱', color: '#4F9CF9' },
    { icon: '💬', color: '#6BCB77' },
    { icon: '🎨', color: '#7E57C2' },
    { icon: '📊', color: '#FFA726' },
    { icon: '🔧', color: '#4FC3F7' },
    { icon: '⚡', color: '#FF6B6B' }
  ];

  return (
    <section className="favorite-apps">
      <div className="favorite-apps__container">
        <div className="favorite-apps__icons">
          {apps.map((app, index) => (
            <div
              key={index}
              className="favorite-apps__icon"
              style={{ backgroundColor: app.color }}
            >
              {app.icon}
            </div>
          ))}
        </div>
        <div className="favorite-apps__content">
          <h2 className="favorite-apps__title">
            Work with Your Favorite Apps Using whitepace
          </h2>
          <p className="favorite-apps__description">
            Whitepace teams up with your favorite software. Integrate with over 1000+ apps
            with Zapier to have all the tools you need for your project success.
          </p>
          <Button variant="light" icon="→">
            Read more
          </Button>
        </div>
      </div>
    </section>
  );
};
