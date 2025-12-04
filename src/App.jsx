import './App.scss'
import { Hero } from './components/Hero/Hero';
import { ProjectManagement } from './components/ProjectManagement/ProjectManagement';
import { WorkTogether } from './components/WorkTogether/WorkTogether';
import { Extension } from './components/Extension/Extension';
import { Customise } from './components/Customise/Customise';
import { Pricing } from './components/Pricing/Pricing';
import { YourWork } from './components/YourWork/YourWork';
import { DataSecurity } from './components/DataSecurity/DataSecurity';
import { Sponsors } from './components/Sponsors/Sponsors';
import { FavoriteApps } from './components/FavoriteApps/FavoriteApps';
import { Testimonials } from './components/Testimonials/Testimonials';
import { TryWhitepace } from './components/TryWhitepace/TryWhitepace';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <>
      <Hero />
      <ProjectManagement />
      <WorkTogether />
      <Extension />
      <Customise />
      <Pricing />
      <YourWork />
      <DataSecurity />
      <Sponsors />
      <FavoriteApps />
      <Testimonials />
      <TryWhitepace />
      <Footer />
    </>
  )
}

export default App
