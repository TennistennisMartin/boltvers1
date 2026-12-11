import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Achievements from '@/components/Achievements';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  useEffect(() => {
    document.documentElement.classList.add('scroll-smooth');
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Achievements />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
