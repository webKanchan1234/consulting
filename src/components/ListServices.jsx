// components/ListServices.jsx
import React, { useState } from "react";
import TemplateGalleryModal from "../components/common/TemplateGalleryModal"
import { templateDatabase } from "./common/templateDatabase";


const services = [
  {
    title: "Portfolio Websites",
    icon: "🎨",
    categories: [
      { name: "Developer Portfolio Templates", demo: "dev-portfolio", hasMultiple: true },
      { name: "Designer Portfolio Templates", demo: "designer", hasMultiple: true },
      { name: "Real estate Portfolio Templates", demo: "estate", hasMultiple: true },
    ]
  },
  {
    title: "UI/UX Design Implementation",
    icon: "💡",
    categories: [
      { name: "Figma to React Conversion", demo: "figma-react", hasMultiple: true },
    ]
  }
];


export default function ListServices() {
  const [openIndex, setOpenIndex] = useState(null);
  const [templates, setTemplates] = useState(null);
  const [categoryName, setCategoryName] = useState("");

  const handleView = (demoKey, label) => {
    setTemplates(templateDatabase[demoKey] || templateDatabase.default);
    setCategoryName(label);
  };

  return (
    <>
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-10">Our Services</h2>

          {services.map((service, index) => (
            <div key={index} className="bg-white border rounded-xl shadow-sm mb-5">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between p-5 text-lg font-semibold"
              >
                <span>{service.icon} {service.title}</span>
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  {service.categories.map((c, i) => (
                    <div key={i} className="flex justify-between border-b py-3">
                      <span>{c.name}</span>
                      <button
                        className="text-sm bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                        onClick={() => handleView(c.demo, c.name)}
                      >
                        🎬 View Templates
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

        </div>
      </section>

      <TemplateGalleryModal
        isOpen={!!templates}
        onClose={() => setTemplates(null)}
        templates={templates}
        categoryName={categoryName}
      />
    </>
  );
}
