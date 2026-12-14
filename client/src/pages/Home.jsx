import Hero from '../components/home/Hero';
import HowItWorks from '../components/home/HowItWorks';
import FeaturedWork from '../components/home/FeaturedWork';
import Workbench from '../components/home/Workbench';
import MakerStory from '../components/home/MakerStory';
import CallToAction from '../components/home/CallToAction';

function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedWork />
      <Workbench />
      <MakerStory />
      <CallToAction />
    </>
  );
}

export default Home;