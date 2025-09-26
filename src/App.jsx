// pp.jsx
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Project from "./components/Project.jsx";
import Demo from "./components/Demo.jsx"; // New Demo section
import Team from "./components/Team.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Project />
      <Demo />  {/* Demo section added */}
      <Team />
      <Contact />
    </>
  );
}
