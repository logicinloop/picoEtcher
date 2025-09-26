import { motion } from "framer-motion";

// ✅ Import images from src/assets
import team1 from "../assets/team1.jpeg";
import team2 from "../assets/team2.jpeg";
import team3 from "../assets/team3.jpeg";
import team4 from "../assets/team4.jpeg";
import team5 from "../assets/team5.jpeg";
import team6 from "../assets/team6.jpeg";

export default function Team() {
  const members = [
    { name: "Karthik", role: "Hardware Lead", img: team1 },
    { name: "Gargi", role: "Frontend", img: team2 },
    { name: "Shubham", role: "Backend", img: team3 },
    { name: "Prapann", role: "Backend", img: team4 },
    { name: "Yash", role: "Design", img: team5 },
    { name: "Dhruba", role: "UI/UX", img: team6 },
  ];

  return (
    <section
      id="team"
      className="min-h-screen flex flex-col justify-center items-center px-6"
    >
      {/* Removed glow / neon */}
      <h2 className="text-4xl font-semibold mb-12 text-white">
        Our Team
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl">
        {members.map((m, idx) => (
          <motion.div
            key={idx}
            className="p-6 bg-cardBg rounded-3xl border border-gray-700 text-center
                       transition-transform duration-300 hover:scale-105"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={m.img}
              alt={m.name}
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover border-2 border-purple-500"
            />
            <h3 className="text-2xl font-semibold text-purple-400">
              {m.name}
            </h3>
            <p className="text-gray-400">{m.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
