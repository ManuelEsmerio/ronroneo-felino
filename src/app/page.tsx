import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from './(sections)/hero';
import AdoptableCats from './(sections)/adoptable-cats';
import AdoptionProcess from './(sections)/adoption-process';
import HowToSupport from './(sections)/how-to-support';
import Donations from './(sections)/donations';
import Blog from './(sections)/blog';
import Contact from './(sections)/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <AdoptableCats />
        <AdoptionProcess />
        <HowToSupport />
        <Donations />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
