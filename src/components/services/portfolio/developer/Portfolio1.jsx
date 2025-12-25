import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Portfolio1() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">

      {/* NAVBAR */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">John.dev</h1>
        <div className="space-x-6 text-gray-300">
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#experience" className="hover:text-white transition">Experience</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="container mx-auto px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl font-extrabold leading-[1.1]">
            Hello, I’m <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">John Developer</span>
          </h1>
          <p className="text-xl text-gray-300 mt-6">
            I build performant web applications and elevate digital experiences.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="px-7 py-3 bg-purple-600 rounded-lg hover:bg-purple-700 transition font-semibold">
              View Work
            </button>
            <button className="px-7 py-3 border border-gray-500 rounded-lg hover:border-white transition font-semibold">
              Download CV
            </button>
          </div>

          <div className="flex gap-5 mt-10 text-xl text-gray-400">
            <FaGithub className="hover:text-white cursor-pointer transition" />
            <FaLinkedin className="hover:text-white cursor-pointer transition" />
            <FaTwitter className="hover:text-white cursor-pointer transition" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-purple-600 blur-3xl opacity-40"></div>
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            className="relative rounded-3xl shadow-2xl object-cover w-full h-[420px]"
            alt="hero"
          />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">Technical Expertise</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {['React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'AWS', 'Docker', 'GraphQL'].map(skill => (
            <div key={skill} className="bg-[#13131A] p-6 rounded-xl text-center border border-transparent hover:border-purple-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition">
              <h3 className="font-semibold text-lg">{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">Featured Work</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "E-Commerce Platform", stack: ["React", "Node", "MongoDB"] },
            { title: "Team Collaboration App", stack: ["Vue", "Firebase", "Tailwind"] },
            { title: "Weather Visualizer", stack: ["React", "API", "Chart.js"] }
          ].map((p, i) => (
            <div key={i} className="group bg-[#13131A] rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition shadow hover:shadow-2xl">
              <div className="h-48 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:scale-105 transition-transform"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <div className="flex gap-2 flex-wrap mt-3">
                  {p.stack.map(t => (
                    <span key={t} className="text-xs bg-purple-700 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">Experience</h2>

        <div className="border-l border-gray-700 pl-8 space-y-12">
          {[
            { role: "Senior Full Stack Developer", company: "TechCorp", year: "2022 - Present" },
            { role: "Frontend Developer", company: "WebWorks", year: "2020 - 2022" },
            { role: "Junior Developer", company: "CodeFactory", year: "2018 - 2020" }
          ].map((exp, i) => (
            <div key={i}>
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <p className="text-gray-400">{exp.company}</p>
              <span className="text-purple-400 text-sm">{exp.year}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container mx-auto px-6 py-28">
        <h2 className="text-4xl font-extrabold text-center mb-6">
          Let's Work Together
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-center mb-12">
          Interested in collaborating or hiring me? Fill out the form and I’ll respond as soon as possible.
        </p>

        <div className="max-w-5xl mx-auto bg-[#13131A]/60 backdrop-blur-xl border border-gray-700 rounded-2xl p-10 shadow-xl">
          <form className="grid grid-cols-1 gap-6">

            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-[#1a1b22] border border-gray-600 focus:border-purple-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg bg-[#1a1b22] border border-gray-600 focus:border-purple-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-lg bg-[#1a1b22] border border-gray-600 focus:border-purple-500 focus:outline-none transition"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-lg text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 transition shadow-lg hover:shadow-purple-800/50"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#0b0b10] pt-16 pb-10 border-t border-gray-800 mt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold tracking-wide">John.dev</h3>
            <p className="text-gray-400 mt-3 leading-relaxed text-sm">
              Full Stack Developer focused on crafting clean and enjoyable digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
              <li><a href="#skills" className="hover:text-white transition">Skills</a></li>
              <li><a href="#experience" className="hover:text-white transition">Experience</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: <span className="text-white">john@example.com</span></li>
              <li>Location: San Francisco, CA</li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Social</h4>
            <div className="flex gap-5 text-xl text-gray-400">
              <a href="#" className="hover:text-white transition">GitHub</a>
              <a href="#" className="hover:text-white transition">LinkedIn</a>
              <a href="#" className="hover:text-white transition">Twitter</a>
            </div>
          </div>

        </div>

        <div className="text-center text-gray-500 text-sm mt-14">
          © {new Date().getFullYear()} John Developer. Crafted with care.
        </div>
      </footer>


    </div>
  );
}
