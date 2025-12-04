import './Footer.scss';

export const Footer = () => {
  const footerLinks = {
    product: ['Overview', 'Pricing', 'Customer stories'],
    resources: ['Blog', 'Guides & tutorials', 'Help center'],
    company: ['About us', 'Careers', 'Media kit']
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">⚡</span>
              <span className="footer__logo-text">whitepace</span>
            </div>
            <p className="footer__tagline">
              whitepace was created for the new ways we live and work. We make a better workspace
              around the world.
            </p>
          </div>
          <div className="footer__links">
            <div className="footer__column">
              <h3 className="footer__heading">Product</h3>
              <ul className="footer__list">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__heading">Resources</h3>
              <ul className="footer__list">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__heading">Company</h3>
              <ul className="footer__list">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__column">
              <h3 className="footer__heading">Try It Today</h3>
              <p className="footer__description">
                Get started for free. Add your whole team as your needs grow.
              </p>
              <button className="footer__cta">Start today →</button>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <select className="footer__language">
              <option>English</option>
            </select>
            <a href="#" className="footer__bottom-link">Terms & privacy</a>
            <a href="#" className="footer__bottom-link">Security</a>
            <a href="#" className="footer__bottom-link">Status</a>
          </div>
          <div className="footer__bottom-right">
            <p className="footer__copyright">©2021 Whitepace LLC.</p>
            <div className="footer__social">
              <a href="#" className="footer__social-link">f</a>
              <a href="#" className="footer__social-link">𝕏</a>
              <a href="#" className="footer__social-link">in</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
