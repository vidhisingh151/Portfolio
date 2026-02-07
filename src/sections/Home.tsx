import coder from "../assets/coder1.jpeg";
import { Linkedin, } from "lucide-react";
import { useTypingEffect } from "../hooks/useTypingEffects";

const roles = [
    "Web Developer",
    "Full Stack Developer",
    "Software Engineer",
    "Tech Enthusiast",
];

export default function Home() {
    const typed = useTypingEffect(roles);

    return (
        <section
            id="home"
            className="flex flex-col lg:flex-row-reverse items-start lg:items-center
                 justify-center text-left px-6 lg:px-20 py-10 lg:py-20 gap-10 lg:gap-20"
        >
            <div className="w-full flex justify-center lg:w-auto lg:justify-end">
                <img
                    src={coder}
                    className="w-56 h-56 lg:w-80 lg:h-80 rounded-full object-cover"
                />
            </div>

            <div className="max-w-xl">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold">
                    Hi, I'm{" "}
                    <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                        Vidhi Singh
                    </span>
                </h2>

                <p className="text-2xl md:text-3xl font-bold mt-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    {typed}|
                </p>

                <p className="mt-6 text-gray-300">
                    I build modern, scalable, and visually polished web applications.
                </p>

                {/* Resume Button */}
                <div className="mt-2 flex flex-wrap ">
                    <div className="mt-8 inline-block rounded-lg p-[1px]
                 bg-gradient-to-r from-pink-500 to-indigo-500 animate-gradient-x"
                    >
                        <a
                            href="https://drive.google.com/file/d/1QWGWDyCBYtIXMTq6s6Sy2dHAjNhjIhyI/view?usp=sharing"
                            download
                            className="
                            group relative inline-flex items-center gap-3
                            px-6 py-3 rounded-lg bg-[#0b1220] text-pink-400 text-md font-medium transition-all duration-300"
                        >
                            {/* <span className="absolute inset-0 rounded-lg bg-pink-500/20 blur-xl opacity-0 group-hover:opacity-100 transition"></span> */}
                            <span className="relative z-10">Resume</span>

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="relative z-10 w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
                                />
                            </svg>
                        </a>
                    </div>

                    <div
                        className=" mt-8 inline-block rounded-lg p-[1px]
                        bg-gradient-to-r from-pink-500 to-indigo-500
                        ml-2 lg:ml-5 animate-gradient-x">
                        <a
                            href="https://www.linkedin.com/in/vidhisingh1/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            group relative inline-flex items-center gap-3
                            px-6 py-3 rounded-lg bg-[#0b1220] text-md font-medium
                           text-white transition-all duration-300"
                        >
                            <span className="relative z-10">LinkedIn</span>

                            <Linkedin size={16} className="relative z-10" />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
