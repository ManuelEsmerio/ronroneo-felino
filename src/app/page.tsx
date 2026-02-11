import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from './(sections)/hero';
import HowToSupport from './(sections)/how-to-support';
import Donations from './(sections)/donations';
import UrgentBanner from './(sections)/urgent-banner';
import AboutUs from './(sections)/about-us';
import AdoptableCats from './(sections)/adoptable-cats';
import AdoptionProcess from './(sections)/adoption-process';
import Blog from './(sections)/blog';
import Contact from './(sections)/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100">
      <Header />
      <main className="flex-1">
        <Hero />
        <UrgentBanner />
        <AboutUs />
        <AdoptableCats />
        <AdoptionProcess />
        <HowToSupport />
        <Blog />
        <Donations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
