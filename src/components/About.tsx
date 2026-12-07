import { FiCode, FiLayers, FiSmartphone } from "react-icons/fi";
import {
  SiGit,
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiBootstrap,
  SiMysql,
  SiExpress,
} from "react-icons/si";

const skills = [
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Bootstrap", icon: SiBootstrap },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "MySQL", icon: SiMysql },
  { name: "Git", icon: SiGit },
];

const highlights = [
  {
    icon: FiCode,
    title: "Clean Code",
    description:
      "Menulis komponen yang mudah dirawat, aman, dan berbasis tipe dengan React dan TypeScript modern.",
  },
  {
    icon: FiSmartphone,
    title: "Responsive Design",
    description:
      "Membangun layout yang responsive di berbagai perangkat.",
  },
  {
    icon: FiLayers,
    title: "UI/UX Focus",
    description:
      "Membuat antarmuka yang intuitif dengan interaksi yang mudah dipahami.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mt-2">Tentang saya</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-[#ff8181]/20 p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-semibold text-rose-200">
            Saya adalah
          </h3>
          <p className="text-white/80 leading-relaxed">
            Saya Dwi Wahyudi, seorang pengembang web yang berfokus pada pembuatan aplikasi web yang modern, mudah diakses, dan memiliki performa tinggi. Saya senang mengubah masalah yang kompleks menjadi pengalaman digital yang sederhana dan intuitif.
          </p>
          <p className="text-white/80 leading-relaxed">
            Saat ini sedang mendalami ekosistem JavaScript full-stack, arsitektur komponen, serta desain UI interaktif. Selalu antusias untuk mempelajari hal baru dan berkolaborasi dalam proyek-proyek yang bermanfaat.
          </p>
        </div>

        <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-[#ff8181]/20 p-6 sm:p-8 space-y-5">
          <h3 className="text-xl font-semibold text-rose-200">
            Tech Stack
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skills.map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center gap-2.5 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 hover:bg-white/15 hover:border-rose-300/30 transition-colors"
              >
                <Icon className="text-rose-300 shrink-0" size={18} />
                <span className="text-sm font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mt-8">
        {highlights.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-2 hover:bg-white/10 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-300/20 flex items-center justify-center text-rose-200">
              <Icon size={20} />
            </div>
            <h4 className="font-semibold text-lg pt-1">{title}</h4>
            <p className="text-sm text-white/75 leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
