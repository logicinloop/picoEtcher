import { motion } from "framer-motion";
import demoVideo from "../assets/demo.mp4"; // <-- replace with your video file

export default function Demo() {
  return (
    <section
      id="demo"
      className="min-h-screen flex flex-col justify-center items-center px-6 bg-gradient-to-b from-black via-darkBg to-black scroll-mt-20"
    >
      <motion.h2
        className="text-5xl md:text-6xl font-bold text-neonPurple mb-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Project Demo
      </motion.h2>

      <motion.div
        className="w-full max-w-4xl bg-cardBg rounded-3xl border border-borderPurple p-6 shadow-neon text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-gray-300 text-lg mb-6">
          Watch our working prototype in action.
        </p>

        <video
          src={demoVideo}
          controls
          className="w-full rounded-xl border border-borderPurple shadow-lg"
        />
      </motion.div>
    </section>
  );
}
