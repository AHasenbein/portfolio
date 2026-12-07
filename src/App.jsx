import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Research from './components/Research';
import UpNext from './components/UpNext';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import LightBulb from './components/LightBulb';

export default function App() {
  return (
    <>
      <Nav />
      <LightBulb />
      <main>
        <Hero />
        <Work />
        <Research />
        <UpNext />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  );
}
