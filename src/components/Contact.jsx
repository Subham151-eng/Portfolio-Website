import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-zinc-950 text-center"
    >
      <h2 className="text-5xl font-bold text-red-500 mb-6">
        Contact Me
      </h2>

      <p className="text-lg text-gray-300 mb-12">
        Let's work together on your next project.
      </p>

      <div className="flex justify-center gap-8 text-4xl">
        <a
          href="mailto:subhamanubhabdhal@gmail.com"
          className="hover:text-red-500 transition"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://github.com/YOUR_GITHUB_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="hover:text-red-500 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME"
          target="_blank"
          rel="noreferrer"
          className="hover:text-red-500 transition"
        >
          <FaLinkedin />
        </a>
      </div>

      <div className="mt-10 text-gray-400">
        <p>Email: subhamanubhabdhal@gmail.com</p>
      </div>
    </section>
  );
}