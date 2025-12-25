import React from "react"
import { FaLinkedin, FaGithub } from "react-icons/fa";

const developers = [
    {
        name: "Pratyush Kumar",
        role: "Backend Developer",
        skills: ["Java Backend", "Spring Boot"],
        image: "https://avatars.githubusercontent.com/u/56322833?v=4",
        linkedin: "https://www.linkedin.com/in/mighty-thinker/",
        github: "https://github.com/MightyThinker",
    },
    {
        name: "Ayushi Jain",
        role: "Frontend Developer",
        skills: ["ReactJS", "Tailwind CSS", "JWT"],
        image: "https://avatars.githubusercontent.com/u/126448247?v=4",
        linkedin: "https://www.linkedin.com/in/aayushi-jain-profile/",
        github: "https://github.com/aayushi011",
    },
    {
        name: "Kanchan Kumar",
        role: "Full Stack Developer",
        skills: ["ReactJS", "Spring Boot","NodeJS"],
        image: "https://avatars.githubusercontent.com/u/47687839?v=4",
        linkedin: "https://www.linkedin.com/in/kanchan1551/",
        github: "https://github.com/webKanchan1234",
    },
    {
        name: "Shobhit Raj",
        role: "Full Stack Developer",
        skills: ["Spring Boot","Node.js", "React", "MongoDB"],
        image: "https://avatars.githubusercontent.com/u/61238236?v=4",
        linkedin: "https://www.linkedin.com/in/shobhit-raj-63156217b/",
        github: "https://github.com/Shobhit-geek",
    }
];

const DeveloperCard = ({ dev }) => (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl 
                  hover:-translate-y-2 transition-all duration-300 p-6
                  border border-gray-200 flex flex-col items-center">

        <img
            src={dev.image}
            alt={dev.name}
            className="w-28 h-28 rounded-full object-cover border-4 border-purple-200 
                 group-hover:border-purple-400 transition-all duration-300"
        />

        <h3 className="mt-4 text-lg font-bold text-gray-800">{dev.name}</h3>
        <p className="text-purple-700 font-medium text-sm">{dev.role}</p>

        <div className="flex flex-wrap justify-center gap-2 mt-3">
            {dev.skills.map((skill, i) => (
                <span key={i}
                    className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                    {skill}
                </span>
            ))}
        </div>

        <div className="flex gap-5 mt-4 text-xl text-gray-600">
            <a href={dev.linkedin} target="_blank" rel="noreferrer"
                className="hover:text-purple-600 transition">
                <FaLinkedin />
            </a>
            <a href={dev.github} target="_blank" rel="noreferrer"
                className="hover:text-purple-600 transition">
                <FaGithub />
            </a>
        </div>
    </div>
);

const Developers = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <h2 className="text-center text-3xl md:text-4xl font-bold text-purple-800 mb-12">
                    OUR DEVELOPERS
                </h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {developers.map((dev, index) => (
                        <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl 
                  hover:-translate-y-2 transition-all duration-300 p-6
                  border border-gray-200 flex flex-col items-center">

                            <img
                                src={dev.image}
                                alt={dev.name}
                                className="w-28 h-28 rounded-full object-cover border-4 border-purple-200 
                 group-hover:border-purple-400 transition-all duration-300"
                            />

                            <h3 className="mt-4 text-lg font-bold text-gray-800">{dev.name}</h3>
                            <p className="text-purple-700 font-medium text-sm">{dev.role}</p>

                            <div className="flex flex-wrap justify-center gap-2 mt-3">
                                {dev.skills.map((skill, i) => (
                                    <span key={i}
                                        className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-5 mt-4 text-xl text-gray-600">
                                <a href={dev.linkedin} target="_blank" rel="noreferrer"
                                    className="hover:text-purple-600 transition">
                                    <FaLinkedin />
                                </a>
                                <a href={dev.github} target="_blank" rel="noreferrer"
                                    className="hover:text-purple-600 transition">
                                    <FaGithub />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Developers;
