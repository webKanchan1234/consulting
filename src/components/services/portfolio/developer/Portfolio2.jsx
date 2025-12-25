// portfolio/developer/Portfolio2.jsx - Minimal Developer Portfolio
import React from 'react';

export default function Portfolio2() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Simple Header */}
      <header className="container mx-auto px-6 py-8">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">JD</h1>
          <nav className="space-x-6">
            <a href="#work" className="hover:text-blue-600">Work</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-6">I build digital experiences</h1>
          <p className="text-xl text-gray-600 mb-8">
            Full-stack developer specializing in React, Node.js, and modern web technologies.
          </p>
          <button className="bg-gray-900 text-white px-6 py-3 rounded hover:bg-gray-800">
            See my work →
          </button>
        </div>
      </section>

      {/* Work Grid */}
      <section id="work" className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12">Selected Work</h2>
        <div className="space-y-12">
          <div className="border-b border-gray-200 pb-12">
            <h3 className="text-2xl font-semibold mb-4">E-Commerce Platform</h3>
            <p className="text-gray-600 mb-4">Built with React, Node.js, and MongoDB</p>
            <div className="flex space-x-2">
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">React</span>
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">Node.js</span>
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">MongoDB</span>
            </div>
          </div>

          <div className="border-b border-gray-200 pb-12">
            <h3 className="text-2xl font-semibold mb-4">Task Management App</h3>
            <p className="text-gray-600 mb-4">Real-time collaboration tool</p>
            <div className="flex space-x-2">
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">Vue.js</span>
              <span className="bg-gray-100 px-3 py-1 rounded text-sm">Firebase</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="container mx-auto px-6 py-16 bg-gray-50">
        <h2 className="text-3xl font-bold mb-8">Skills & Technologies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['JavaScript', 'TypeScript', 'React', 'Vue.js', 'Node.js', 'Python', 'MongoDB', 'AWS'].map(skill => (
            <div key={skill} className="text-center p-4 bg-white rounded-lg shadow-sm">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Let's work together</h2>
        <p className="text-gray-600 mb-6">Get in touch for project inquiries</p>
        <button className="border border-gray-900 px-6 py-3 rounded hover:bg-gray-900 hover:text-white">
          Contact Me
        </button>
      </section>
    </div>
  );
}