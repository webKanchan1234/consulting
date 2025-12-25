import React from "react";
import { motion } from "framer-motion";

export default function Testimonial() {
  const testimonials = [
    {
      name: "Rahul Verma",
      role: "Founder, TechNova Pvt Ltd",
      review:
        "They transformed our digital presence completely. The team is highly professional, responsive, and incredibly skilled.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Ananya Singh",
      role: "CEO, BrightWave Solutions",
      review:
        "Our mobile app exceeded expectations! Smooth UI, amazing performance, and delivered before deadline.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Karan Mehta",
      role: "Director, Mehta & Co.",
      review:
        "Their consulting helped us improve workflow efficiency by 40%. Highly recommended for any business.",
      img: "https://randomuser.me/api/portraits/men/57.jpg",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-gradient-to-br from-[#0A1A2F] via-[#0E2240] to-[#111827] text-white overflow-hidden"
    >
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-blue-500/20 blur-3xl rounded-full" />

      <div className="relative text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          What Our Clients Say
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white/80 max-w-2xl mx-auto text-lg"
        >
          Trusted by startups, businesses, and enterprises across India.
        </motion.p>
      </div>

      <div className="relative container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-5">
              <img
                src={t.img}
                alt={t.name}
                className="w-14 h-14 rounded-full border-2 border-white/30"
              />
              <div>
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-white/70 text-sm">{t.role}</p>
              </div>
            </div>

            <p className="text-white/80 leading-relaxed">“{t.review}”</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}