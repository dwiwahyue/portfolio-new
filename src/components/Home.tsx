import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-16"
    >
      <div className="max-w-5xl w-full mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase bg-white/10 border border-[#ff8181]/20 text-rose-200">
            Web Developer
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            Hi, Saya {" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-200 to-pink-300">
              Dwi Wahyudi
            </span>
          </h1>

          <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto md:mx-0 leading-relaxed">
            Memiliki semangat dalam membangun aplikasi web yang bersih, responsif, dan interaktif dengan menggunakan React, TypeScript, serta berbagai teknologi web modern.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="#project"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-400 text-white font-medium transition-colors shadow-lg shadow-rose-950/40"
            >
              Lihat Proyek
              <FiArrowRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-[#ff8181]/20 text-white font-medium transition-colors"
            >
              Hubungi Saya
            </a>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-2 text-white/75">
            <a
              href="https://github.com/dwiwahyue"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 hover:text-rose-200 border border-white/10 transition-colors"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/dwiwahyue4/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 hover:text-rose-200 border border-white/10 transition-colors"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href="#contact"
              aria-label="Email"
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 hover:text-rose-200 border border-white/10 transition-colors"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-1.5 bg-linear-to-tr from-rose-400/50 to-white/20 shadow-2xl">
            <img
              src="/profile.png"
              alt="Dwi Wahyudi"
              className="w-full h-full object-cover rounded-full bg-[#2B0F14]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
