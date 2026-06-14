import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Web Development Intern",
    company: "Internzvalley",
    duration: "May 2025 - July 2025",
    description:
      "Developed responsive web applications using Java, MySQL, REST APIs, HTML, CSS and JavaScript."
  },
  {
    role: "Java Full Stack Developer Intern",
    company: "Skilldzire",
    duration: "2026",
    description:
      "Worked on Java OOP concepts, Spring Boot, REST APIs, debugging and frontend development."
  },
  {
    role: "Campus Ambassador",
    company: "IIT Gandhinagar",
    duration: "2026",
    description:
      "Promoted technical events and coordinated student engagement activities."
  },
  {
    role: "Campus Ambassador",
    company: "Jyesta Corporation Limited",
    duration: "2026",
    description:
      "Supported student outreach programs and networking initiatives."
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-zinc-950 px-6 py-20"
    >
      <h2 className="text-5xl font-bold text-center text-red-500 mb-16">
        Experience
      </h2>

      <div className="max-w-5xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-zinc-900 border-l-4 border-red-500 p-6 mb-8 rounded-lg hover:shadow-lg hover:shadow-red-500/20"
          >
            <h3 className="text-2xl font-bold text-white">
              {exp.role}
            </h3>

            <h4 className="text-red-500 text-lg mt-1">
              {exp.company}
            </h4>

            <p className="text-gray-400 text-sm mt-2">
              {exp.duration}
            </p>

            <p className="text-gray-300 mt-4">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}