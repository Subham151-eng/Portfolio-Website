export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-red-500/20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-red-500 cursor-pointer">
          Subham<span className="text-white">.</span>
        </h1>

<div className="hidden md:flex items-center gap-8 text-lg">
    <a
            href="#home"
            className="hover:text-red-500 transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-red-500 transition duration-300"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-red-500 transition duration-300"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-red-500 transition duration-300"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-red-500 transition duration-300"
          >
            Contact
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="bg-red-600 px-5 py-2 rounded-full hover:bg-red-700 transition"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}