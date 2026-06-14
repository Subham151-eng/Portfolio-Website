import { projects } from "../data/projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-black">
      <h2 className="text-5xl font-bold text-center text-red-500 mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-zinc-900 rounded-xl p-6 border border-red-500 hover:scale-105 transition duration-300 hover:shadow-lg hover:shadow-red-500/30"
          >
            <h3 className="text-2xl font-bold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-300 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="bg-red-600 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-zinc-800 px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                <FaGithub />
                Code
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                <FaExternalLinkAlt />
                Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}