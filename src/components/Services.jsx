import React from 'react'

// src/components/Services.jsx
import { FaLaptopCode, FaMobileAlt, FaPalette } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      icon: <FaLaptopCode className="text-4xl text-blue-600 mb-4" />,
      desc: "Responsive, modern websites with React, Node.js, and more.",
    },
    {
      title: "Android Apps",
      icon: <FaMobileAlt className="text-4xl text-green-600 mb-4" />,
      desc: "Custom Android apps using Kotlin, Java, and React Native.",
    },
    {
      title: "UI/UX Design",
      icon: <FaPalette className="text-4xl text-pink-600 mb-4" />,
      desc: "Beautiful, user-friendly designs for web and mobile.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 text-center">
      <h2 className="text-4xl font-bold mb-12">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-10 px-6 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
          >
            {s.icon}
            <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
