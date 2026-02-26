import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import CareerObjective from "./components/CareerObjective";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans text-slate-900 bg-white selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Experience />
        <CareerObjective />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
