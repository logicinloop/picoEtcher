import { motion } from "framer-motion";
import logo from "../assets/logo.png"; // adjust path if needed

export default function Navbar() {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed w-full z-20 backdrop-blur-md bg-black/30 flex justify-between items-center px-4 py-2 border-b border-borderPurple"
    >
      {/* Brand section with logo beside text */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => handleScroll("hero")}
      >
        <img
          src={logo}
          alt="picoEtcher logo"
          className="w-[60px] h-[60px] object-contain"
        />
        <h1 className="text-neonPurple text-4xl font-bold tracking-wide">
          picoEtcher
        </h1>
      </div>

      {/* Navigation links */}
      <ul className="flex gap-5 text-gray-300 text-sm">
        <li>
          <button
            onClick={() => handleScroll("about")}
            className="hover:text-neonPurple"
          >
            About
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("project")}
            className="hover:text-neonPurple"
          >
            Project
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("demo")}
            className="hover:text-neonPurple"
          >
            Demo
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("team")}
            className="hover:text-neonPurple"
          >
            Team
          </button>
        </li>
        <li>
          <button
            onClick={() => handleScroll("contact")}
            className="hover:text-neonPurple"
          >
            Contact
          </button>
        </li>
      </ul>
    </motion.nav>
  );
}
