import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function RealEstatePortfolio() {
  const properties = [
    {
      title: "Palm Heights Luxury Villa",
      location: "Miami, FL",
      price: "$1,250,000",
      img: "https://images.unsplash.com/photo-1600607687486-6cc3aaf6fb97"
    },
    {
      title: "Contemporary Family Home",
      location: "Austin, TX",
      price: "$680,000",
      img: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c"
    },
    {
      title: "Skyline City Apartment",
      location: "New York, NY",
      price: "$850,000",
      img: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1"
    }
  ];

  const testimonials = [
    {
      name: "Emily Johnson",
      role: "Home Buyer",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
      text: "Sarah made the entire home buying experience smooth and enjoyable. Her expertise is unmatched."
    },
    {
      name: "Michael Harris",
      role: "Investor",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "Her negotiation skills and market insight helped me close on a high-value investment."
    },
    {
      name: "Sophia Martinez",
      role: "Seller",
      img: "https://randomuser.me/api/portraits/women/45.jpg",
      text: "Professional, warm and strategic. She truly cares about her clients and their goals."
    }
  ];

  return (
    <div className="font-sans text-gray-900">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left */}
        <div>
          <h1 className="text-6xl font-extrabold leading-tight">
            Find Real Estate That Matches <span className="text-green-700">Your Lifestyle</span>
          </h1>
          <p className="text-lg text-gray-600 mt-4 max-w-lg">
            I help you find luxury properties, sound investments, and meaningful spaces for your life’s next chapter.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="px-7 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition">
              Schedule Consultation
            </button>
            <button className="px-7 py-3 border border-gray-500 rounded-lg hover:border-gray-900 transition">
              Browse Listings
            </button>
          </div>
        </div>

        {/* Right */}
        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
          alt="Agent"
          className="w-full h-96 object-cover rounded-3xl shadow-xl"
        />
      </section>

      {/* PROPERTIES */}
      <section id="properties" className="py-24 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-14">Featured Properties</h2>

        <div className="flex flex-wrap justify-center gap-10 px-6">
          {properties.map((p, i) => (
            <div key={i} className="w-80 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition">
              <img src={p.img} className="h-56 w-full object-cover" alt={p.title} />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-gray-500">{p.location}</p>
                <p className="text-2xl font-bold mt-2 text-green-700">{p.price}</p>
                <button className="mt-5 w-full py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Client Testimonials</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition text-center">
              <img src={t.img} className="w-20 h-20 rounded-full mx-auto object-cover" alt="" />
              <p className="text-gray-700 mt-4 italic">“{t.text}”</p>
              <h4 className="mt-5 font-semibold">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-r from-green-700 to-green-800 text-white text-center">
        <h2 className="text-4xl font-bold">Let’s Connect</h2>
        <p className="mt-3 opacity-90 max-w-lg mx-auto">
          Ready to schedule a showing or investment consultation?
        </p>

        <form className="max-w-3xl mx-auto mt-10 space-y-4">
          <input type="text" placeholder="Name" className="w-full p-3 rounded-lg text-gray-900" />
          <input type="email" placeholder="Email" className="w-full p-3 rounded-lg text-gray-900" />
          <textarea rows="5" placeholder="Message" className="w-full p-3 rounded-lg text-gray-900" />
          <button className="px-6 py-3 bg-white text-green-800 font-semibold rounded-lg hover:bg-gray-100 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

          <div>
            <h3 className="text-xl font-semibold">Sarah Carter</h3>
            <p className="mt-3 text-sm text-gray-400">Luxury Real Estate Advisor</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>Browse Listings</li>
              <li>Meet Sarah</li>
              <li>Testimonials</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="flex items-center gap-2"><FaPhoneAlt size={14}/> +1 555 890 2234</p>
            <p className="flex items-center gap-2 mt-1"><FaEnvelope size={14}/> sarah@realestate.com</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow</h4>
            <div className="flex gap-4 text-lg">
              <FaFacebookF className="hover:text-white cursor-pointer" />
              <FaInstagram className="hover:text-white cursor-pointer" />
              <FaLinkedinIn className="hover:text-white cursor-pointer" />
            </div>
          </div>

        </div>

        <p className="text-center text-gray-500 text-sm mt-14">
          © {new Date().getFullYear()} Sarah Carter Real Estate Portfolio.
        </p>
      </footer>
    </div>
  );
}
