import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import { toast } from "react-toastify";

export default function Contact() {

    const form = useRef();
    const [loading, setLoading] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .sendForm('service_oewffrq', 'template_e7ao3j8', form.current, {
                publicKey: 'NVKRt_3hHMhPQ4_Dg',
            })
            .then(
                () => {
                    setLoading(false);
                    toast.success("✅ Message sent successfully!");
                    form.current.reset();   // ✅ Clears all fields
                },
                (error) => {
                    setLoading(false);
                    toast.error("❌ Failed to send message. Try again.");
                    console.log('FAILED...', error.text);
                },
            );
    };

    return (
        <section
            id="contact"
            className="relative py-24 bg-gradient-to-tr from-[#021526] via-[#032A4A] to-[#041C32]-[#0A1A2F] via-[#0E2240] to-[#111827] text-white overflow-hidden"
        >
            {/* Accent gradient blobs */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-500/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative text-center mb-14">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-extrabold mb-4"
                >
                    Get In Touch
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-white/80 text-lg max-w-2xl mx-auto"
                >
                    Ready to start your project? Send us a message and our consulting team will connect with you shortly.
                </motion.p>
            </div>

            {/* Form */}
            <motion.form
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative max-w-5xl mx-auto bg-white/10 backdrop-blur-xl p-10 rounded-2xl shadow-2xl border border-white/20 space-y-6"
                ref={form} onSubmit={sendEmail}
            >
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                        type="text"
                        placeholder="Your Name"
                        name="user_name"
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white rounded-lg placeholder-white/50
      focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        name="user_email"
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white rounded-lg placeholder-white/50
      focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                        type="text"
                        placeholder="Company Name, portfolio, blog, etc "
                        name="user_work"
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white rounded-lg placeholder-white/50
      focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                        name="user_number"
                        className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white rounded-lg placeholder-white/50
      focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Message Box */}
                <textarea
                    placeholder="Your Message"
                    name="user_message"
                    rows="5"
                    className="w-full px-4 py-3 bg-white/10 border border-white/30 text-white rounded-lg placeholder-white/50
    focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>

                {/* Button */}
                <button
                    disabled={loading}
                    className={`w-full py-3 text-lg font-semibold rounded-xl 
    ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-indigo-600 to-blue-600"}
    shadow-lg hover:shadow-blue-500/40 transition-transform`}
                >
                    {loading ? "Sending..." : "Send Message"}
                </button>

            </motion.form>


            {/* Contact Info Cards */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl text-center"
                >
                    <h3 className="text-xl font-bold mb-2">Email</h3>
                    <p className="text-white/80">contact@nexisoft.com</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl text-center"
                >
                    <h3 className="text-xl font-bold mb-2">Phone</h3>
                    <p className="text-white/80">+91 8800897346</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.0 }}
                    className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl text-center"
                >
                    <h3 className="text-xl font-bold mb-2">Location</h3>
                    <p className="text-white/80">Bangalore, India</p>
                </motion.div>
            </div>
        </section>
    );
}
