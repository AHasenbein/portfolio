import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Research from './components/Research';
import UpNext from './components/UpNext';
import Experience from './components/Experience';
import About from './components/About';
import Contact, { Footer } from './components/Contact';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[70] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <UpNext />
        <Experience />
        <Work />
        <Research />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
