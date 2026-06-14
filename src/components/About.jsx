import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20 bg-black"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center"
      >
        <h2 className="text-5xl font-bold text-red-500 mb-8">
          About Me
        </h2>

        <p className="text-gray-300 text-lg leading-8">
          Hello! I'm <span className="text-red-500 font-semibold">
          Subham Anubhab Dhal</span>, a passionate Java Full Stack Developer
          and B.Tech Computer Science Engineering student.

          I have hands-on experience in Java, Spring Boot, MySQL,
          HTML, CSS, JavaScript and REST APIs. I enjoy building
          scalable web applications and solving real-world problems
          using technology.

          Currently, I am improving my skills in Full Stack
          Development, Data Structures & Algorithms, and
          Software Engineering while working on practical projects.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-zinc-900 p-6 rounded-xl border border-red-500">
            <h3 className="text-3xl font-bold text-red-500">
              8.7
            </h3>
            <p>Current SGPA</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-red-500">
            <h3 className="text-3xl font-bold text-red-500">
              5+
            </h3>
            <p>Projects Completed</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-red-500">
            <h3 className="text-3xl font-bold text-red-500">
              2+
            </h3>
            <p>Internships</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}