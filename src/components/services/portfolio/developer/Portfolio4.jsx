// portfolio/developer/Portfolio4.jsx - Professional Developer Portfolio
import React from 'react';

export default function Portfolio4() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Professional Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full"></div>
              <span className="text-xl font-semibold">JohnDev</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#expertise" className="hover:text-blue-600">Expertise</a>
              <a href="#experience" className="hover:text-blue-600">Experience</a>
              <a href="#projects" className="hover:text-blue-600">Projects</a>
              <a href="#contact" className="hover:text-blue-600">Contact</a>
            </nav>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Let's Talk
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-4xl">
          <h1 className="text-5xl font-bold mb-6">Senior Full Stack Developer</h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            I build scalable web applications and digital solutions for startups and enterprises. 
            With 5+ years of experience in modern web technologies.
          </p>
          <div className="flex space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold">
              View My Work
            </button>
            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 font-semibold">
              Download Resume
            </button>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Areas of Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚛️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Frontend Development</h3>
              <p className="text-gray-600">React, Vue.js, TypeScript, modern CSS frameworks</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Backend Development</h3>
              <p className="text-gray-600">Node.js, Python, REST APIs, microservices</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">☁️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Cloud & DevOps</h3>
              <p className="text-gray-600">AWS, Docker, CI/CD, infrastructure as code</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="container mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Professional Experience</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="border-l-4 border-blue-600 pl-8 py-2">
            <h3 className="text-xl font-semibold">Senior Developer - TechCorp</h3>
            <p className="text-gray-600">2022 - Present</p>
            <p className="text-gray-700 mt-2">Leading frontend development for enterprise applications</p>
          </div>
          <div className="border-l-4 border-green-600 pl-8 py-2">
            <h3 className="text-xl font-semibold">Full Stack Developer - StartupXYZ</h3>
            <p className="text-gray-600">2020 - 2022</p>
            <p className="text-gray-700 mt-2">Built and scaled web applications from MVP to production</p>
          </div>
        </div>
      </section>
    </div>
  );
}