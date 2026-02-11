import Hero from './(sections)/hero';
import UrgentBanner from './(sections)/urgent-banner';
import HowToSupport from './(sections)/how-to-support';
import AboutUs from './(sections)/about-us';

export default function Home() {
  return (
    <>
      <Hero />
      <UrgentBanner />
      <AboutUs />
      <HowToSupport />
    </>
  );
}
