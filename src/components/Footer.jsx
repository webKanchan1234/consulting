import React from "react";
import { motion } from "framer-motion";
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1C] text-white pt-20 pb-10 relative overflow-hidden">
      {/* Accent Line Top */}
      {/* <div className="w-full h-1 bg-blue-500/60 mb-14" /> */}

      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz6M6wN2kAO5fUhnciw9yE4ylJEmeJUt0cPg&s"
              alt="Logo"
              className="w-10 h-10"
            />
            <h2 className="text-2xl font-bold">NexiSoft</h2>
          </div>
          <p className="text-white/70 leading-relaxed text-sm mb-4">
            We help businesses innovate with modern digital solutions, strategic consulting,
            and professional development services.
          </p>
          <a
            href="#about"
            className="text-blue-400 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
          >
            MORE ABOUT US <span>›</span>
          </a>
        </div>

        {/* What We Do */}
        <div>
          <h3 className="text-xl font-semibold mb-4">What We Do</h3>
          <div className="w-12 h-1 bg-blue-500 mb-5" />
          <ul className="space-y-3 text-white/70 text-sm">
            <li>• Business Growth</li>
            <li>• Sustainability</li>
            <li>• Performance</li>
            <li>• Advanced Analytics</li>
            <li>• Organization</li>
            <li>• Customer Insights</li>
          </ul>
        </div>

        {/* Latest News */}
        {/* <div>
          <h3 className="text-xl font-semibold mb-4">Latest News</h3>
          <div className="w-12 h-1 bg-blue-500 mb-5" />
          <ul className="space-y-3 text-white/70 text-sm">
            <li>
              How to improve employee skills
              <p className="text-blue-400 text-xs mt-1">May 24, 2022</p>
            </li>
            <li className="pt-3 border-t border-white/10">
              Create great WordPress theme
              <p className="text-blue-400 text-xs mt-1">May 24, 2022</p>
            </li>
          </ul>
        </div> */}

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <div className="w-12 h-1 bg-blue-500 mb-5" />

          <div className="space-y-4 text-white/70 text-sm">
            <p className="flex items-start gap-2">
              <span>📍</span> Electronic City, Bangalore 560100
            </p>
            <p className="flex items-center gap-2">
              <span>📞</span> +91 8800897346
            </p>
            <p className="flex items-center gap-2">
              <span>✉️</span> contact@nexisoft.com
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 text-xl mt-6">
            <a href="#" className="hover:text-blue-400 transition">🌐</a>
            <a href="#" className="hover:text-blue-400 transition"><FacebookIcon/></a>
            <a href="#" className="hover:text-blue-400 transition"><LinkedInIcon/></a>
            <a href="#" className="hover:text-blue-400 transition"><InstagramIcon/></a>
            <a href="#" className="hover:text-blue-400 transition"><TwitterIcon/></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-16 border-t border-white/10 pt-6 text-center text-white/60 text-sm">
        <p>
          Copyright © {new Date().getFullYear()} All Rights Reserved |
          <span className="text-blue-400"> NexiSoft</span>
        </p>

        <div className="flex justify-center gap-6 mt-4 text-white/60 text-sm">
          <a href="#" className="hover:text-white">Legal</a>
          <a href="/sitemap" className="hover:text-white">Sitemap</a>
          <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}