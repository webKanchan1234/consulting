import React from 'react'

import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white px-10 py-3 flex justify-between items-center sticky top-0 z-50">
            <Link to="/" className="text-2xl font-bold">NexiSoft</Link>
            <div className="space-x-6">
                <Link to="/">Home</Link>
                <a href="#services">Services</a>
                <a href="#about">About Us</a>
                <a href="#contact">Contact Us</a>
                <a href="#contact">Blog</a>
            </div>
        </nav>
    );
}
