import Navbar from "./components/Navbar";
import Image from "next/image";

export default function Home() {
  const skills = [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    },
    { category: "Frameworks", items: ["React.js", "Next.js"] },
    { category: "Styling", items: ["Tailwind CSS", "Material UI"] },
    { category: "State Management", items: ["Redux", "React Hooks"] },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Jira", "NPM", "YARN"],
    },
    { category: "APIs", items: ["RESTful API Integration"] },
  ];

  const projects = [
    {
      title: "Netviss",
      desc: "A network security platform to identify, allocate and manage IP addresses with real-time visibility.",
      tech: ["Next.js", "TypeScript", "Redux"],
      link: "https://github.com/madhu12malviya",
    },
    {
      title: "Good-Terms",
      desc: "Admin panel to manage user verification, contracts, contacts, templates and document bins.",
      tech: ["React.js", "REST API", "Material UI"],
      link: "https://github.com/madhu12malviya",
    },
    {
      title: "Drag & Drop App",
      desc: "Full app with login, settings dashboard, GST invoice calculation and dynamic API-driven forms.",
      tech: ["React.js", "Tailwind CSS", "REST API"],
      link: "https://github.com/madhu12malviya",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        {/* Photo */}
        <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-[#6C63FF] mb-8 shadow-lg shadow-[#6C63FF]/30">
          <Image
            src="/madhu.jpg"
            alt="Madhu Malviya"
            width={144}
            height={144}
            className="object-cover w-full h-full"
          />
        </div>

        <p className="text-[#6C63FF] font-semibold tracking-widest uppercase text-sm mb-4">
          Hello, I am
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Madhu Malviya</h1>
        <h2 className="text-2xl md:text-3xl text-gray-400 font-medium mb-6">
          Frontend Developer
        </h2>
        <p className="text-gray-400 max-w-xl text-lg mb-10">
          I build fast, responsive, and beautiful web apps using React.js,
          Next.js and TypeScript.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="bg-[#6C63FF] hover:bg-[#5a52e0] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            View My Work
          </a>
          <a
            href="https://github.com/madhu12malviya"
            target="_blank"
            className="border border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">
          About <span className="text-[#6C63FF]">Me</span>
        </h2>
        <div className="w-16 h-1 bg-[#6C63FF] mx-auto mb-12 rounded-full"></div>
        <div className="flex flex-col gap-12 md:grid md:grid-cols-2 md:items-center">
          <div className="text-gray-300 space-y-4 text-lg leading-relaxed">
            <p>
              Hi! I am{" "}
              <span className="text-white font-semibold">Madhu Malviya</span>, a
              passionate Frontend Developer based in Indore, India.
            </p>
            <p>
              I have{" "}
              <span className="text-[#6C63FF] font-semibold">
                3+ years of experience
              </span>{" "}
              building modern web applications using React.js, Next.js and
              TypeScript.
            </p>
            <p>
              I love turning complex problems into simple, beautiful and
              intuitive designs. I enjoy collaborating with teams and delivering
              high-quality products.
            </p>
            <div className="flex gap-4 pt-4 flex-wrap">
              <a
                href="mailto:madhumalviya2101@gmail.com"
                className="bg-[#6C63FF] hover:bg-[#5a52e0] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 text-sm break-all text-center w-full sm:w-auto"
              >
                madhumalviya2101@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/madhu-malviya-3713ab1b7/"
                target="_blank"
                className="border border-gray-600 text-gray-300 hover:border-[#6C63FF] hover:text-[#6C63FF] px-6 py-2 rounded-full font-semibold transition-all duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full">
            {[
              { number: "3+", label: "Years Experience" },
              { number: "10+", label: "Projects Completed" },
              { number: "5+", label: "Happy Clients" },
              { number: "100%", label: "Dedication" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-6 text-center hover:border-[#6C63FF] transition-all duration-300"
              >
                <h3 className="text-3xl font-bold text-[#6C63FF]">
                  {item.number}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">
            My <span className="text-[#6C63FF]">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-[#6C63FF] mx-auto mb-12 rounded-full"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-6 hover:border-[#6C63FF] transition-all duration-300"
              >
                <h3 className="text-[#6C63FF] font-bold text-lg mb-4">
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="bg-[#0f0f0f] text-gray-300 text-sm px-3 py-1 rounded-full border border-gray-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">
          My <span className="text-[#6C63FF]">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-[#6C63FF] mx-auto mb-12 rounded-full"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-6 flex flex-col gap-4 hover:border-[#6C63FF] transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="text-gray-400 text-sm flex-1">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-[#6C63FF]/10 text-[#6C63FF] text-xs px-3 py-1 rounded-full border border-[#6C63FF]/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                className="text-[#6C63FF] text-sm font-semibold hover:underline mt-auto"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 bg-[#111111]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-2">
            Get In <span className="text-[#6C63FF]">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-[#6C63FF] mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-400 text-lg mb-10">
            I am currently open to new opportunities. Feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:madhumalviya2101@gmail.com"
              className="bg-[#6C63FF] hover:bg-[#5a52e0] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              madhumalviya2101@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/madhu-malviya-3713ab1b7/"
              target="_blank"
              className="border border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-600 text-sm border-t border-gray-800">
        Built with Next.js by Madhu Malviya
      </footer>
    </main>
  );
}
