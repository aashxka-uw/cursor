import { HelmetProvider } from 'react-helmet-async';
import { Meta } from './components/layout/Meta';
import { Navigation } from './components/layout/Navigation';
import { Hero } from './components/layout/Hero';
import { Projects } from './components/layout/Projects';
import { About } from './components/layout/About';
import { Contact } from './components/layout/Contact';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <HelmetProvider>
      <Meta />
      <a
        href="#main-content"
        className="
          fixed top-[-100px] left-[15px] z-[200]
          h-[40px] px-[16px] bg-[#FF3B00] text-[#111110]
          font-mono font-[600] text-[13px] flex items-center
          focus:top-[10px] transition-all duration-[60ms]
        "
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer />
    </HelmetProvider>
  );
}

export default App;
