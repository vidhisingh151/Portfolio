import {
    MapPin,
    GraduationCap,
    Code2,
    Briefcase,
    Users,
    Music,
} from "lucide-react";
export default function About() {
    return (
        <section id="about" className="pt-20 pb-8">
            {/* Title */}
            <div className="max-w-6xl mx-auto px-6 ">
                <span className="text-3xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    About Me
                </span>
            </div>

            {/* Content */}
            <div className="max-w-6xl mx-auto px-2">
                {/* Gradient Border */}
                <div className="rounded-2xl bg-gray-900 px-5 py-8 md:px-8 md:py-10">
                    {/* Paragraph */}
                    <p className="text-gray-300 leading-relaxed text-md  mb-8">
                        I’m <span className="font-semibold text-white">Vidhi Singh</span>, a
                        passionate Full Stack Developer with a strong interest in building
                        modern, scalable, and visually polished web applications. I enjoy
                        working across the stack using React, Tailwind CSS, Node.js,
                        Express, and MongoDB. I’m driven by clean code, problem-solving,
                        and continuous learning.
                    </p> 

                    {/* Info List */}
                    <ul className="space-y-4 text-gray-300 text-sm md:text-base">
                        <li className="flex items-start gap-3">
                            <MapPin
                                size={18}
                                className="text-pink-400 mt-1 flex-shrink-0"
                            />
                            <span>
                                Lives in{" "}
                                <span className="text-white">
                                    Gurugram, Haryana, India
                                </span>
                            </span>
                        </li>

                        <li className="flex items-start gap-3">
                            <GraduationCap
                                size={18}
                                className="text-indigo-400 mt-1 flex-shrink-0"
                            />
                            <span>
                                Pursuing B.Tech in{" "}
                                <span className="text-indigo-400">
                                    Computer Science and Engineering
                                </span>{" "}
                                from GD Goenka University
                            </span>
                        </li>

                        <li className="flex items-start gap-3">
                            <Code2
                                size={18}
                                className="text-purple-400 mt-1 flex-shrink-0"
                            />
                            <span>
                                Works with React, Tailwind CSS, Node.js, Express,
                                MongoDB, JavaScript, Python, and TypeScript
                            </span>
                        </li>

                        <li className="flex items-start gap-3">
                            <Briefcase
                                size={18}
                                className="text-pink-400 mt-1 flex-shrink-0"
                            />
                            <span>
                                Open to internships, freelance work, and new opportunities
                            </span>
                        </li>

                        <li className="flex items-start gap-3">
                            <Users
                                size={18}
                                className="text-indigo-400 mt-1 flex-shrink-0"
                            />
                            <span>
                                Always open to collaboration on projects and learning together
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Music
                                size={18}
                                className="text-purple-400 mt-1 flex-shrink-0"
                            />
                            <span>Code + music = my productivity combo 🎧</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
