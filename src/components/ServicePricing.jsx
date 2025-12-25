import React from "react";

export default function ServicePricing() {
  const pricing = [
    {
      service: "Landing Page Development",
      plans: [
        {
          name: "Basic",
          price: "₹3,999",
          features: ["1 Landing Page", "Responsive Design", "SEO Ready", "Contact Form"],
        },
        {
          name: "Standard",
          price: "₹7,999",
          features: ["2 Landing Variants", "Animations", "SEO + Speed Optimization", "Brand Colors Setup"],
        },
        {
          name: "Premium",
          price: "₹12,999",
          features: ["Advanced Animations", "Hero Slider", "3 Sections Custom", "High-end UI/UX"],
        },
      ],
    },
    {
      service: "Portfolio Websites",
      plans: [
        {
          name: "Basic",
          price: "₹4,999",
          features: ["Home + About + Projects", "Responsive", "Fast Loading"],
        },
        {
          name: "Standard",
          price: "₹8,999",
          features: ["4–6 Pages", "Blog Option", "Animations", "Contact Form"],
        },
        {
          name: "Premium",
          price: "₹15,999",
          features: ["Admin Panel", "Add/Edit Projects", "CMS Blogs", "Dashboard"],
        },
      ],
    },
    {
      service: "Company Static Websites",
      plans: [
        {
          name: "Basic",
          price: "₹5,999",
          features: ["3 Pages", "SEO Setup", "Mobile Friendly"],
        },
        {
          name: "Standard",
          price: "₹11,999",
          features: ["6 Pages", "Animations", "Custom Services Pages", "FAQ + Contact"],
        },
        {
          name: "Corporate",
          price: "₹19,999",
          features: ["10 Pages", "Case Studies Page", "Brand Guidelines UI", "High-end Design"],
        },
      ],
    },
    {
      service: "UI/UX Implementation",
      plans: [
        {
          name: "Basic",
          price: "₹3,999",
          features: ["Figma to HTML/React", "Responsive", "Pixel Perfect"],
        },
        {
          name: "Standard",
          price: "₹8,999",
          features: ["Design Improvements", "Animations", "Typography Fix", "Component Cleanup"],
        },
        {
          name: "Premium",
          price: "₹14,999",
          features: ["Complete UI Redesign", "Brand Colors", "Design System", "UX Flow Fix"],
        },
      ],
    },
    {
      service: "Static Business Websites",
      plans: [
        {
          name: "Starter",
          price: "₹4,999",
          features: ["3 Pages", "Basic UI", "SEO Ready"],
        },
        {
          name: "Advanced",
          price: "₹9,999",
          features: ["6 Pages", "Gallery", "Forms", "Brand Styling"],
        },
        {
          name: "Enterprise",
          price: "₹24,999",
          features: ["10+ Pages", "Multiple Templates", "Custom Layouts", "Premium Design"],
        },
      ],
    },
  ];

  return (
    <section className="py-20 bg-gray-50 text-gray-900" id="service-pricing">
      <div className="container mx-auto px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12">Pricing for Each Service</h2>

        {pricing.map((item, idx) => (
          <div key={idx} className="mb-20">
            <h3 className="text-3xl font-bold mb-6 text-center">{item.service}</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {item.plans.map((plan, i) => (
                <div
                  key={i}
                  className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 text-center hover:shadow-2xl transition"
                >
                  <h4 className="text-2xl font-semibold mb-2">{plan.name}</h4>
                  <p className="text-4xl font-bold text-blue-600 mb-4">{plan.price}</p>

                  <ul className="text-gray-600 space-y-2 mb-6 text-sm">
                    {plan.features.map((f, j) => (
                      <li key={j}>✔ {f}</li>
                    ))}
                  </ul>

                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Choose {plan.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
