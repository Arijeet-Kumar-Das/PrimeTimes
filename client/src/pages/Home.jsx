import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import CoreFeatures from '../components/sections/CoreFeatures';
import Clients from '../components/sections/Clients';

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <CoreFeatures />
      <Clients />
    </div>
  );
};

export default Home;
