import React from 'react';
import './home-page.css';

// Image assets from Figma
const imgGroup = "https://www.figma.com/api/mcp/asset/15ec82f0-777d-4a1a-9588-a3e78e57cd5f";
const imgVector = "https://www.figma.com/api/mcp/asset/cef49037-ff2d-441f-9aef-2e431e518ec3";
const imgGroup212 = "https://www.figma.com/api/mcp/asset/2b94658b-9000-4ed9-853b-bed45afbe149";
const imgGroup212Hero = "https://www.figma.com/api/mcp/asset/58ad2e8a-b3b9-4e18-832f-fee887e71618";

function HomePage() {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="header" data-name="Header" data-node-id="9:7575">
        <div className="header-logo" data-name="Logo" data-node-id="9:7576">
          <div className="logo-container" data-name="Logo" data-node-id="9:7577">
            <div className="logo-icon" data-name="Logo Icon" data-node-id="9:7578">
              <img alt="Logo" src={imgGroup} />
            </div>
            <h1 className="logo-text">whitepace</h1>
          </div>
        </div>
        <nav className="header-nav" data-node-id="9:7585">
          <div className="nav-menu" data-name="Nav-menu" data-node-id="9:7586">
            <div className="nav-item" data-name="Products" data-node-id="9:7587">
              <span>Products</span>
              <div className="nav-arrow">
                <img alt="" src={imgVector} />
              </div>
            </div>
            <div className="nav-item" data-name="Solutions" data-node-id="9:7590">
              <span>Solutions</span>
              <div className="nav-arrow">
                <img alt="" src={imgVector} />
              </div>
            </div>
            <div className="nav-item" data-name="Resources" data-node-id="9:7593">
              <span>Resources</span>
              <div className="nav-arrow">
                <img alt="" src={imgVector} />
              </div>
            </div>
            <div className="nav-item" data-name="Pricing" data-node-id="9:7596">
              <span>Pricing</span>
              <div className="nav-arrow">
                <img alt="" src={imgVector} />
              </div>
            </div>
          </div>
          <div className="header-buttons" data-name="Btn" data-node-id="9:7599">
            <button className="btn-login" data-name="Btn-login" data-node-id="9:7600">
              Login
            </button>
            <button className="btn-free-trial" data-name="Btn-free-trial" data-node-id="9:7602">
              Try Whitepace free
              <div className="btn-icon">
                <img alt="" src={imgGroup212} />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section" data-name="Hero-section" data-node-id="9:6481">
        <div className="hero-content">
          <div className="hero-heading" data-name="Heading" data-node-id="9:6549">
            <div className="hero-text-block" data-name="Text-block" data-node-id="9:6550">
              <h2 className="hero-title" data-node-id="9:6551">
                Get More Done with whitepace
              </h2>
              <p className="hero-description" data-node-id="9:6552">
                Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks
              </p>
            </div>
            <button className="btn-free-trial-hero" data-name="Btn-free-trial" data-node-id="9:6553">
              Try Whitepace free
              <div className="btn-icon-small">
                <img alt="" src={imgGroup212Hero} />
              </div>
            </button>
          </div>
          <div className="hero-image-container" data-name="Image-container" data-node-id="9:6558"></div>
        </div>
      </section>

      {/* Work Management Section */}
      <section className="work-management" data-name="Work-management" data-node-id="9:7608">
        <div className="work-content">
          <div className="work-headline" data-name="Headline" data-node-id="9:7610">
            <div className="work-text-block" data-name="Text-block" data-node-id="9:7611">
              <h2 className="work-title" data-node-id="9:7641">Project Management</h2>
              <p className="work-description" data-node-id="9:7642">
                Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.
              </p>
            </div>
            <button className="btn-get-started" data-name="Btn-get-started" data-node-id="9:7643">
              Get Started
              <div className="btn-icon-small">
                <img alt="" src={imgGroup212Hero} />
              </div>
            </button>
          </div>
          <div className="work-image-container" data-name="Image-container" data-node-id="9:7649"></div>
        </div>
        <div className="work-together">
          <div className="work-together-image" data-name="Work Together Image" data-node-id="9:7867"></div>
          <div className="work-together-headline" data-name="Headline" data-node-id="9:9135">
            <div className="work-together-text-block" data-name="Text-block" data-node-id="9:9136">
              <h2 className="work-together-title" data-node-id="9:9166">Work together</h2>
              <p className="work-together-description" data-node-id="9:9167">
                With whitepace, share your notes with your colleagues and collaborate on them. You can also publish a note to the internet and share the URL with others.
              </p>
            </div>
            <button className="btn-try-now" data-name="Btn-get-started" data-node-id="9:9192">
              Try it now
              <div className="btn-icon-small">
                <img alt="" src={imgGroup212Hero} />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Customise Section */}
      <section className="customise-section" data-name="Customise it to your needs" data-node-id="9:6692">
        <div className="customise-heading" data-name="Heading" data-node-id="9:6693">
          <div className="customise-text-block" data-name="Text-block" data-node-id="9:6694">
            <h2 className="customise-title" data-node-id="9:6724">Use as Extension</h2>
            <p className="customise-description" data-node-id="9:6725">
              Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.
            </p>
          </div>
          <button className="btn-get-started" data-name="Btn-get-started" data-node-id="9:6726">
            Let's Go
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
        </div>
        <div className="customise-illustration" data-name="Illustration" data-node-id="9:6732"></div>
      </section>

      {/* Customise it to your needs Section 2 */}
      <section className="customise-section-2" data-name="Customise it to your needs" data-node-id="9:9213">
        <div className="customise-image-container" data-name="Image container" data-node-id="9:9214"></div>
        <div className="customise-heading-2" data-name="Heading" data-node-id="9:9429">
          <div className="customise-text-block-2" data-name="Text-block" data-node-id="9:9430">
            <h2 className="customise-title-2" data-node-id="9:9460">Customise it to your needs</h2>
            <p className="customise-description-2" data-node-id="9:9461">
              Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API.
            </p>
          </div>
          <button className="btn-lets-go" data-name="Btn-get-started" data-node-id="9:9462">
            Let's Go
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" data-name="Pricing" data-node-id="9:6905">
        <div className="pricing-heading" data-name="Heading" data-node-id="9:6906">
          <h2 className="pricing-title" data-node-id="9:6936">Choose Your Plan</h2>
          <p className="pricing-subtitle" data-node-id="9:6937">
            Whether you want to get organized, keep your personal life on track, or boost workplace productivity, Evernote has the right plan for you.
          </p>
        </div>
        <div className="price-list" data-name="Price list" data-node-id="9:6938">
          <div className="price-board" data-name="Price-board" data-node-id="9:6939">
            <div className="price-text-block" data-name="Text-block-01" data-node-id="9:6940">
              <h3 className="price-plan-name" data-node-id="9:6941">Free</h3>
              <p className="price-amount" data-node-id="9:6942">$0</p>
              <p className="price-description" data-node-id="9:6943">Capture ideas and find them quickly</p>
            </div>
            <ul className="price-features" data-name="Bullet-point" data-node-id="9:6944">
              <li>Sync unlimited devices</li>
              <li>10 GB monthly uploads</li>
              <li>200 MB max. note size</li>
              <li>Customize Home dashboard and access extra widgets</li>
              <li>Connect primary Google Calendar account</li>
              <li>Add due dates, reminders, and notifications to your tasks</li>
            </ul>
            <button className="btn-get-started-price" data-name="Btn-get-started" data-node-id="9:6975">Get Started</button>
          </div>
          <div className="price-board price-board-featured" data-name="Price-board" data-node-id="9:6977">
            <div className="price-text-block" data-name="Text-block" data-node-id="9:6978">
              <h3 className="price-plan-name" data-node-id="9:6979">Personal</h3>
              <p className="price-amount" data-node-id="9:6980">$11.99</p>
              <p className="price-description" data-node-id="9:6981">Keep home and family on track</p>
            </div>
            <ul className="price-features" data-name="Bullet-point" data-node-id="9:6982">
              <li>Sync unlimited devices</li>
              <li>10 GB monthly uploads</li>
              <li>200 MB max. note size</li>
              <li>Customize Home dashboard and access extra widgets</li>
              <li>Connect primary Google Calendar account</li>
              <li>Add due dates, reminders, and notifications to your tasks</li>
            </ul>
            <button className="btn-get-started-price" data-name="Btn-get-started" data-node-id="9:7013">Get Started</button>
          </div>
          <div className="price-board" data-name="Price-board" data-node-id="9:7015">
            <div className="price-text-block" data-name="Text-block-01" data-node-id="9:7016">
              <h3 className="price-plan-name" data-node-id="9:7017">Organization</h3>
              <p className="price-amount" data-node-id="9:7018">$49.99</p>
              <p className="price-description" data-node-id="9:7019">Capture ideas and find them quickly</p>
            </div>
            <ul className="price-features" data-name="Bullet-point" data-node-id="9:7020">
              <li>Sync unlimited devices</li>
              <li>10 GB monthly uploads</li>
              <li>200 MB max. note size</li>
              <li>Customize Home dashboard and access extra widgets</li>
              <li>Connect primary Google Calendar account</li>
              <li>Add due dates, reminders, and notifications to your tasks</li>
            </ul>
            <button className="btn-get-started-price" data-name="Btn-get-started" data-node-id="9:7051">Get Started</button>
          </div>
        </div>
      </section>

      {/* Your Work Section */}
      <section className="your-work-section" data-name="Your-work" data-node-id="9:7053">
        <div className="your-work-heading" data-name="Heading" data-node-id="9:7054">
          <div className="your-work-text-block" data-name="Text-block" data-node-id="9:7055">
            <h2 className="your-work-title" data-node-id="9:7085">Your work, everywhere you are</h2>
            <p className="your-work-description" data-node-id="9:7086">
              Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!
            </p>
          </div>
          <button className="btn-try-taskey" data-name="Btn-try" data-node-id="9:7087">
            Try Taskey
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
        </div>
      </section>

      {/* Your Data Section */}
      <section className="your-data-section" data-name="Your data" data-node-id="9:7118">
        <div className="your-data-heading" data-name="Heading" data-node-id="9:7119">
          <div className="your-data-text-block" data-name="Text-block" data-node-id="9:7120">
            <h2 className="your-data-title" data-node-id="9:7150">100% your data</h2>
            <p className="your-data-description" data-node-id="9:7151">
              The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them.
            </p>
          </div>
          <button className="btn-read-more" data-name="Btn-try" data-node-id="9:7152">
            Read more
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
        </div>
        <div className="your-data-element" data-name="Element" data-node-id="9:7158"></div>
      </section>

      {/* Our Sponsors Section */}
      <section className="sponsors-section" data-name="Our sponsors" data-node-id="9:7217">
        <h2 className="sponsors-title" data-node-id="9:7247">Our sponsors</h2>
        <div className="sponsors-logos" data-name="sponsors" data-node-id="9:7248">
          <div className="sponsor-logo" data-name="Apple" data-node-id="9:7249">Apple</div>
          <div className="sponsor-logo" data-name="Microsoft" data-node-id="9:7254">Microsoft</div>
          <div className="sponsor-logo" data-name="Slack" data-node-id="9:7261">Slack</div>
          <div className="sponsor-logo" data-name="Google" data-node-id="9:7269">Google</div>
        </div>
      </section>

      {/* Apps Section */}
      <section className="apps-section" data-name="Apps" data-node-id="9:7277">
        <div className="apps-visual" data-name="Apps" data-node-id="9:7345"></div>
        <div className="apps-heading" data-name="Heading" data-node-id="9:7422">
          <div className="apps-text-block" data-name="Text-block" data-node-id="9:7423">
            <h2 className="apps-title" data-node-id="9:7424">Work with Your Favorite Apps Using whitepace</h2>
            <p className="apps-description" data-node-id="9:7425">
              Whitepace teams up with your favorite software. Integrate with over 1000+ apps with Zapier to have all the tools you need for your project success.
            </p>
          </div>
          <button className="btn-read-more" data-name="Btn-try" data-node-id="9:7426">
            Read more
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
        </div>
      </section>

      {/* Free Trial Section */}
      <section className="free-trial-section" data-name="Free Trial" data-node-id="9:6400">
        <div className="free-trial-heading" data-name="Heading" data-node-id="9:6401">
          <div className="free-trial-text-block" data-name="Text-block" data-node-id="9:6402">
            <h2 className="free-trial-title" data-node-id="9:6403">Try Whitepace today</h2>
            <p className="free-trial-description" data-node-id="9:6404">
              Get started for free. Add your whole team as your needs grow.
            </p>
          </div>
          <button className="btn-try-taskey-free" data-name="Btn-try" data-node-id="9:6405">
            Try Taskey free
            <div className="btn-icon-small">
              <img alt="" src={imgGroup212Hero} />
            </div>
          </button>
          <p className="free-trial-contact" data-node-id="9:6411">On a big team? Contact sales</p>
          <div className="app-icons" data-name="App-icon" data-node-id="9:6412">
            <div className="app-icon" data-name="apple-black-logo 2" data-node-id="9:6413"></div>
            <div className="app-icon" data-name="windows-logo 1" data-node-id="9:6418"></div>
            <div className="app-icon" data-name="android-logo 1" data-node-id="9:6425"></div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial-section" data-name="Testimonial" data-node-id="9:9468">
        <h2 className="testimonial-title" data-node-id="9:9498">What Our Clients Says</h2>
        <div className="testimonials-content" data-name="Content" data-node-id="9:9499">
          <div className="testimonial-card" data-name="Client" data-node-id="9:9500">
            <div className="testimonial-comment" data-name="Comment" data-node-id="9:9501">
              <div className="testimonial-quote" data-name="Quote" data-node-id="9:9502">"</div>
              <p className="testimonial-text" data-node-id="9:9507">
                Whitepate is designed as a collaboration tool for businesses that is a full project management solution.
              </p>
            </div>
            <div className="testimonial-author" data-name="Name-box" data-node-id="9:9508">
              <div className="testimonial-avatar" data-name="Avater" data-node-id="9:9509"></div>
              <div className="testimonial-name" data-name="Name" data-node-id="9:9510">
                <p className="author-name" data-node-id="9:9511">Oberon Shaw, MCH</p>
                <p className="author-role" data-node-id="9:9512">Head of Talent Acquisition, North America</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card" data-name="Client" data-node-id="9:9513">
            <div className="testimonial-comment" data-name="Comment" data-node-id="9:9514">
              <div className="testimonial-quote" data-name="Quote" data-node-id="9:9515">"</div>
              <p className="testimonial-text" data-node-id="9:9520">
                Whitepate is designed as a collaboration tool for businesses that is a full project management solution.
              </p>
            </div>
            <div className="testimonial-author" data-name="Name-box" data-node-id="9:9521">
              <div className="testimonial-avatar" data-name="Avater" data-node-id="9:9522"></div>
              <div className="testimonial-name" data-name="Name" data-node-id="9:9523">
                <p className="author-name" data-node-id="9:9524">Oberon Shaw, MCH</p>
                <p className="author-role" data-node-id="9:9525">Head of Talent Acquisition, North America</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card" data-name="Client" data-node-id="9:9526">
            <div className="testimonial-comment" data-name="Comment" data-node-id="9:9527">
              <div className="testimonial-quote" data-name="Quote" data-node-id="9:9528">"</div>
              <p className="testimonial-text" data-node-id="9:9533">
                Whitepate is designed as a collaboration tool for businesses that is a full project management solution.
              </p>
            </div>
            <div className="testimonial-author" data-name="Name-box" data-node-id="9:9534">
              <div className="testimonial-avatar" data-name="Avater" data-node-id="9:9535"></div>
              <div className="testimonial-name" data-name="Name" data-node-id="9:9536">
                <p className="author-name" data-node-id="9:9537">Oberon Shaw, MCH</p>
                <p className="author-role" data-node-id="9:9538">Head of Talent Acquisition, North America</p>
              </div>
            </div>
          </div>
        </div>
        <div className="testimonial-slider" data-name="Slider" data-node-id="36:26347">
          <div className="slider-dot" data-node-id="36:26348"></div>
          <div className="slider-dot" data-node-id="36:26349"></div>
          <div className="slider-dot" data-node-id="36:26350"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-name="Footer" data-node-id="9:7513">
        <div className="footer-content" data-name="Content" data-node-id="9:7514">
          <div className="footer-info" data-name="Info" data-node-id="9:7515">
            <div className="footer-logo-description" data-name="Logo-description" data-node-id="9:7516">
              <div className="footer-logo" data-name="Logo" data-node-id="9:7517">
                <div className="footer-logo-icon" data-name="Logo Icon" data-node-id="9:7518">
                  <img alt="Logo" src={imgGroup} />
                </div>
                <span className="footer-logo-text">whitepace</span>
              </div>
              <p className="footer-description" data-node-id="9:7525">
                whitepace was created for the new ways we live and work. We make a better workspace around the world
              </p>
            </div>
            <div className="footer-links" data-name="Info" data-node-id="9:7526">
              <h3 className="footer-link-title" data-node-id="9:7527">Product</h3>
              <a href="#" data-node-id="9:7528">Overview</a>
              <a href="#" data-node-id="9:7529">Pricing</a>
              <a href="#" data-node-id="9:7530">Customer stories</a>
            </div>
            <div className="footer-links" data-name="Info" data-node-id="9:7531">
              <h3 className="footer-link-title" data-node-id="9:7532">Resources</h3>
              <a href="#" data-node-id="9:7533">Blog</a>
              <a href="#" data-node-id="9:7534">Guides & tutorials</a>
              <a href="#" data-node-id="9:7535">Help center</a>
            </div>
            <div className="footer-links" data-name="Info" data-node-id="9:7536">
              <h3 className="footer-link-title" data-node-id="9:7537">Company</h3>
              <a href="#" data-node-id="9:7538">About us</a>
              <a href="#" data-node-id="9:7539">Careers</a>
              <a href="#" data-node-id="9:7540">Media kit</a>
            </div>
            <div className="footer-try-btn" data-name="Try-btn" data-node-id="9:7541">
              <h3 className="footer-try-title" data-node-id="9:7542">Try It Today</h3>
              <p className="footer-try-description" data-node-id="9:7543">
                Get started for free. Add your whole team as your needs grow.
              </p>
              <button className="btn-start-today" data-name="Btn-try" data-node-id="9:7544">
                Start today
                <div className="btn-icon-small">
                  <img alt="" src={imgGroup212Hero} />
                </div>
              </button>
            </div>
          </div>
          <div className="footer-bottom" data-name="Btm" data-node-id="9:7550">
            <div className="footer-terms" data-name="Tems and condition" data-node-id="9:7551">
              <div className="footer-language" data-name="Language" data-node-id="9:7552">
                <div className="language-icon" data-name="Icon" data-node-id="9:7553">
                  <img alt="" src={imgGroup} />
                </div>
                <span className="language-text" data-node-id="9:7557">English</span>
                <div className="language-arrow" data-name="Arrow" data-node-id="9:7558"></div>
              </div>
              <a href="#" data-node-id="9:7560">Terms & privacy</a>
              <a href="#" data-node-id="9:7561">Security</a>
              <a href="#" data-node-id="9:7562">Status</a>
              <span className="footer-copyright" data-node-id="9:7563">©2021 Whitepace LLC.</span>
            </div>
            <div className="footer-social" data-name="Social Icon" data-node-id="9:7564">
              <div className="social-icon" data-name="_x30_1._Facebook" data-node-id="9:7565"></div>
              <div className="social-icon" data-name="Twitter" data-node-id="9:7567"></div>
              <div className="social-icon" data-name="Linkedin" data-node-id="9:7570"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;

