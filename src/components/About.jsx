import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 bg-gradient-to-br from-[#0A1A2F] via-[#0E2240] to-[#111827] text-white overflow-hidden"
    >
      {/* Accent Blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="relative container mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center gap-16">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            About Our NexiSoft Consulting Team
          </h2>
          <p className="text-white/80 leading-relaxed mb-5 text-lg">
            We are a team of experienced consultants, developers, and designers who help
            businesses build modern digital ecosystems. From strategy to execution, we focus
            on creating scalable, high-impact solutions.
          </p>
          <p className="text-white/80 leading-relaxed text-lg">
            Whether you're a startup or an enterprise, we combine technology, design, and
            business insights to turn your vision into powerful digital products.
          </p>

          {/* Highlight Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-3xl font-bold mb-1">10+</h3>
              <p className="uppercase tracking-wide text-sm">Years of Expertise</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-5 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-3xl font-bold mb-1">200+</h3>
              <p className="uppercase tracking-wide text-sm">Projects Delivered</p>
            </div>
          </div>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <img
            src="https://i0.wp.com/financialhotspot.com/wp-content/uploads/2022/02/shutterstock_1503919118.jpg?fit=640%2C427&ssl=1"
            alt="Consulting Illustration"
            className="w-full rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}