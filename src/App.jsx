import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Hackathons from "./components/Hackathons";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MotionProvider } from "./components/MotionSystem";

function App() {
  return (
    <MotionProvider>
      <div className="min-h-screen w-full bg-[var(--portfolio-background)]">
        <Navbar />

        <main className="w-full">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Hackathons />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}

export default App;