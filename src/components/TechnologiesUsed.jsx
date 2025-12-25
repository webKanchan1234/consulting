import React from "react"
import {
    SiAngular, SiBootstrap, SiVuedotjs, SiFlutter,
    SiPhp, SiKotlin, SiDjango, SiPython, SiLaravel,
    SiNodedotjs, SiReact, SiDotnet
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const techStack = [
    { name: "Angular", icon: <SiAngular className="text-red-600" /> },
    { name: "Bootstrap", icon: <SiBootstrap className="text-purple-600" /> },
    { name: "Vue.js", icon: <SiVuedotjs className="text-green-500" /> },
    { name: "Flutter", icon: <SiFlutter className="text-blue-600" /> },
      { name: "Java", icon: <FaJava className="text-red-500" /> },
    { name: "PHP", icon: <SiPhp className="text-indigo-600" /> },
    { name: "Kotlin", icon: <SiKotlin className="text-purple-500" /> },
    { name: "Django", icon: <SiDjango className="text-green-700" /> },
    { name: "Python", icon: <SiPython className="text-yellow-500" /> },
    { name: "Laravel", icon: <SiLaravel className="text-red-500" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-green-600" /> },
    { name: "React Native", icon: <SiReact className="text-blue-400" /> },
    { name: ".NET", icon: <SiDotnet className="text-blue-500" /> },
    { name: "Others", icon: <SiReact className="text-gray-500" /> },
];



const TechnologiesUsed = () => {
    return (
        <section className="py-14 bg-gray-50">
            <div className="container mx-auto px-6">

                <h2 className="text-center text-3xl md:text-4xl font-bold text-purple-800 mb-10">
                    TECHNOLOGIES WE USE
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
                        lg:grid-cols-4 gap-6">
                    {techStack.map((tech, index) => (
                        <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm
                  hover:shadow-lg hover:-translate-y-1 transition-all duration-300
                  cursor-pointer border border-gray-100"
                            key={index}>
                            <span className="text-4xl">{tech.icon}</span>
                            <h4 className="font-semibold text-gray-700">{tech.name}</h4>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TechnologiesUsed;
