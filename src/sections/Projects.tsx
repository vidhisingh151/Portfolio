import { ExternalLink } from "lucide-react";
import itask from "../assets/itask.png"
import shortner from "../assets/shortner.png"
import foodie from "../assets/foodie.png"

export default function Projects() {
    const projects = [
        {
            title: "Foodie WebApp",
            description: "Built a fully responsive restaurant landing page using React.js, leveraging a modular architecture to create reusable UI components (Navbars, Menu Cards, Testimonials), improving code maintainability and scalability.A modern high-conversion UI focusing on visual hierarchy and custom asset integration",
            image: foodie,
            url: "https://foodie-fista-by-vidhi.netlify.app/",
        },
        {
            title: "iTask Manager",
            description: "A simple and responsive Task Planner (To-Do) web application built using React + Vite. This helps users manage daily tasks efficiently with features like adding, editing, deleting, and marking tasks as completed. Tasks are stored using Local Storage, so data persists even after page refresh. ",
            image: itask,
            url: "https://itask-task-planner-by-vidhi.netlify.app/",
        },
        {
            title: "Url-Shortner App",
            description: "A modern URL Shortener web application built with React (Vite) for the frontend and Node.js + Express + MongoDB for the backend. Users can shorten long URLs, track clicks, and manage their links in a simple and responsive interface. The app is fully deployed on Render (backend) and Netlify (frontend).",
            image: shortner,
            url: "https://loquacious-hummingbird-d344fe.netlify.app/",
        },
    ];

    return (
        <section id="projects" className="max-w-6xl mx-auto px-6 py-18">
            <h3 className="text-3xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
                Projects
            </h3>

            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <a
                        key={index}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-gray-100 dark:bg-gray-800 overflow-hidden shadow hover:-translate-y-1 transition"
                    >
                        <img
                            src={project.image}
                            className="h-40 w-full object-cover"
                            alt={project.title}
                        />

                        <div className="p-5">
                            <h4 className="font-semibold text-xl">
                                {project.title}
                            </h4>

                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                                {project.description}
                            </p>


                            <span className="flex items-center gap-2 text-indigo-500 mt-2">
                                Visit Website <ExternalLink size={16} />
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
