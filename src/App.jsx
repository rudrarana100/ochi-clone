
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Marquee from './components/Marquee';
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Cards from './components/Cards';
import Footer from './components/Footer';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import FeaturedAdd from './components/FeaturedAdd';
import FeaturedAdd2 from './components/FeaturedAdd2';
import Ready from './components/Ready';

const App = () => {

  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className='w-full min-h-screen text-[#212121] bg-[#F1F1F1]'>
      <Navbar />
      <LandingPage />
      <Marquee />
      <About />
      <Eyes />
      <Featured />
      <FeaturedAdd />
      <FeaturedAdd2/>
      <Cards />
      <Ready />
      <Footer />
    </div>
  );
};

export default App;
