import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 pt-32 bg-darkBg scroll-mt-20"
    >
      <h2 className="text-5xl font-bold mb-12 text-neonPurple text-center">
        Get in Touch
      </h2>

      <motion.div
        className="w-full max-w-xl p-8 bg-cardBg rounded-3xl border border-borderPurple shadow-neon transition-shadow duration-300"
        whileHover={{ boxShadow: "0 0 20px #b72aff, 0 0 40px #b72aff" }} // only glow on hover
      >
        <form className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-lg border border-borderPurple bg-darkBg text-white focus:outline-none focus:ring-2 focus:ring-neonPurple transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-lg border border-borderPurple bg-darkBg text-white focus:outline-none focus:ring-2 focus:ring-neonPurple transition"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-4 rounded-lg border border-borderPurple bg-darkBg text-white focus:outline-none focus:ring-2 focus:ring-neonPurple transition"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-neonPurple text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300"
          >
            Send Message
          </button>
        </form>
      </motion.div>
    </section>
  );
}
