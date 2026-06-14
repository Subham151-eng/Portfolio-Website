import { motion } from "framer-motion";
import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 flex flex-col-reverse md:flex-row items-center justify-center gap-16 px-8 md:px-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-red-600 rounded-full blur-[180px] opacity-20"></div>
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-red-500 rounded-full blur-[150px] opacity-20"></div>

      {/* Left Content */}
      <div className="z-10 max-w-2xl">
        <h3 className="text-red-500 text-2xl mb-2">
          Hello, I'm
        </h3>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Subham
          <br />
          <span className="text-white">
            Anubhab Dhal
          </span>
        </h1>

        <h2 className="text-3xl md:text-4xl text-red-500 font-semibold mt-4">
          Java Full Stack Developer
        </h2>

        <p className="mt-6 text-gray-300 text-lg max-w-xl">
          Passionate about Java, Spring Boot, MySQL, React, DSA and building
          modern web applications.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#contact"
            className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full text-white font-medium transition"
          >
            Hire Me
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="border border-red-500 hover:bg-red-600 px-8 py-3 rounded-full transition"
          >
            View Resume
          </a>

          <a
            href="/resume.pdf"
            download
            className="border border-red-500 hover:bg-red-600 px-8 py-3 rounded-full transition"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Right Image */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="relative z-10"
      >
        <div className="absolute inset-0 bg-red-600 rounded-full blur-[100px] opacity-40"></div>

        <img
          src={profile}
          alt="Subham"
          className="relative w-[280px] md:w-[400px] rounded-full border-4 border-red-500 drop-shadow-[0_0_40px_red]"
        />
      </motion.div>
    </section>
  );
}