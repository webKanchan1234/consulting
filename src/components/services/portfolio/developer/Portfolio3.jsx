// portfolio/developer/Portfolio3.jsx - Creative Developer Portfolio
import React from 'react';

export default function Portfolio3() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-900"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Hero */}
        <section className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            CREATIVE DEV
          </h1>
          <p className="text-xl text-gray-300 mb-8">Pushing boundaries with code and design</p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200">
              Explore Work
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black">
              View GitHub
            </button>
          </div>
        </section>

        {/* Projects Showcase */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-16">Digital Creations</h2>
          
          <div className="space-y-20">
            {/* Project 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-80 rounded-2xl"></div>
              <div>
                <h3 className="text-3xl font-bold mb-4">Interactive Web App</h3>
                <p className="text-gray-300 mb-6">A cutting-edge web application with real-time features and stunning animations.</p>
                <div className="flex space-x-3">
                  <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">Three.js</span>
                  <span className="bg-green-600 px-3 py-1 rounded-full text-sm">WebGL</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h3 className="text-3xl font-bold mb-4">Mobile Experience</h3>
                <p className="text-gray-300 mb-6">Seamless mobile-first design with smooth interactions and native feel.</p>
                <div className="flex space-x-3">
                  <span className="bg-yellow-600 px-3 py-1 rounded-full text-sm">React Native</span>
                  <span className="bg-red-600 px-3 py-1 rounded-full text-sm">Firebase</span>
                  <span className="bg-indigo-600 px-3 py-1 rounded-full text-sm">TypeScript</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-pink-600 h-80 rounded-2xl order-1 lg:order-2"></div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-4xl font-bold text-center mb-12">Tech Arsenal</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {['React', 'Vue', 'Node', 'Python', 'MongoDB', 'AWS', 'Docker', 'GraphQL', 'TypeScript', 'NextJS', 'Tailwind', 'Figma'].map(tech => (
              <div key={tech} className="text-center p-4 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                <div className="text-2xl mb-2">⚡</div>
                <div className="font-semibold">{tech}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}