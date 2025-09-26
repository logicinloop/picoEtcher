import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function Hero() {
  const handleScroll = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="relative h-screen flex flex-col justify-center items-center text-center 
                 bg-black overflow-hidden"
    >
      {/* === 1. Animated Gradient Mesh === */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-pink-900 opacity-70"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundSize: "400% 400%",
        }}
      />

      {/* === 2. Drifting Neon Blobs === */}
      {["purple-600/30", "pink-500/25", "blue-500/20"].map((color, i) => (
        <motion.div
          key={i}
          className={`absolute w-[55vw] h-[55vw] bg-${color} rounded-full blur-3xl`}
          animate={{
            x: [i % 2 ? "20%" : "-20%", i % 2 ? "-20%" : "20%"],
            y: ["-15%", "25%", "-15%"],
          }}
          transition={{
            duration: 25 + i * 5,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}

      {/* === 3. Starfield (tiny flickering dots) === */}
      <div className="absolute inset-0 z-0">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.2 + Math.random() * 0.5,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* === Foreground Content === */}
      <motion.img
        src={logo}
        alt="picoEtcher logo"
        className="relative z-10 w-32 h-32 mb-6 object-contain"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        className="relative z-10 text-6xl md:text-8xl font-bold text-transparent bg-clip-text 
                   bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        picoEtcher
      </motion.h1>

      <motion.p
        className="relative z-10 mt-6 text-xl text-gray-300"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        {/* optional subtitle */}
      </motion.p>

      <motion.div className="relative z-10 mt-12">
        <button
          onClick={handleScroll}
          className="px-8 py-4 text-black font-semibold rounded-full bg-neonPurple 
                     hover:shadow-neonPink hover:scale-110 transition-all duration-300"
        >
          Learn More
        </button>
      </motion.div>
    </section>
  );
}
