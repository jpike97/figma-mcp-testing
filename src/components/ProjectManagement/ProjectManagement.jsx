import { Button } from '../Button/Button';
import './ProjectManagement.scss';

export const ProjectManagement = () => {
  return (
    <section className="project-management">
      <div className="project-management__container">
        <div className="project-management__content">
          <h2 className="project-management__title">
            Project<br />Management
          </h2>
          <p className="project-management__description">
            Images, videos, PDFs and audio files are supported. Create math expressions and
            diagrams directly from the app. Take photos with the mobile app and save them
            to a note.
          </p>
          <Button variant="primary" icon="→">
            Get Started
          </Button>
        </div>
        <div className="project-management__image">
          <div className="project-management__placeholder"></div>
        </div>
      </div>
    </section>
  );
};
