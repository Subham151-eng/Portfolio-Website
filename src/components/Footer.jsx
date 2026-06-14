import { FaGithub, FaLinkedin, FaInstagram, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-red-500 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-bold text-red-500">
              Subham Anubhab Dhal
            </h2>

            <p className="text-gray-400 mt-2">
              Java Full Stack Developer | Spring Boot | Web Development
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-5 text-2xl">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition"
            >
              <FaInstagram />
            </a>
          </div>

          {/* Back To Top */}
          <a
            href="#home"
            className="bg-red-600 p-3 rounded-full hover:scale-110 transition"
          >
            <FaArrowUp />
          </a>

        </div>

        <hr className="my-6 border-zinc-800" />

        <div className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Subham Anubhab Dhal.
          All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}