import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 bg-darkBg scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-3xl text-center p-8 bg-cardBg rounded-3xl border border-borderPurple shadow-neon"
      >
        {/* Fixed color heading */}
        <h2 className="text-4xl font-semibold mb-6 text-neonPurple text-center">
          About Us
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed">
          Everything started at the Smart India Hackathon, where friends united
          to solve Indian Railways’ challenge of tracking millions of tiny
          parts. What seemed like logistics turned into a mission about people,
          safety, and impact. With coffee and purpose driving us, the idea of
          picoEtcher was born, not just to win but to make a difference.
        </p>
      </motion.div>
    </section>
  );
}
