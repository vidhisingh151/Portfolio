export default function Education() {
    const education = [
        {
            title: "Bachelor of Computer Science",
            place: "GD Goenka University",
            year: "2022 – 2026",
            desc: "Focused on software engineering, data structures, and web technologies.",
        },
    ];

    const experience = [
        {
            title: "Virtual Intern – Full Stack Web Development",
            place: "Infosys Spingboard",
            year: "2025 – Present",
            desc: "Building a smart waste pickup that helps users schedule waste pickups, manage recyclables, and support sustainable living.",
        },
        {
            title: "Intern - Frontend Developer",
            place: "CodSoft",
            year: "Jun 2024 – Jul 2024",
            desc: "Worked on UI components to improve UI consistency and speed up development.",
        },
    ];

    return (
        <section
            id="education"
            className="max-w-6xl mx-auto px-6 py-20"
        >
            <h3 className="text-3xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
                Education & Experience
            </h3>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Education */}
                <div>
                    <h4 className="text-xl font-semibold mb-6">🎓 Education</h4>
                    <div className="space-y-6 border-l-2 border-indigo-500/30 pl-6">
                        {education.map((e, i) => (
                            <div key={i}>
                                <h5 className="font-semibold text-lg">{e.title}</h5>
                                <p className="text-sm text-indigo-500">{e.place} · {e.year}</p>
                                <p className="text-gray-700 dark:text-gray-300 mt-2">
                                    {e.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Experience */}
                <div>
                    <h4 className="text-xl font-semibold mb-6">💼 Experience</h4>
                    <div className="space-y-6 border-l-2 border-pink-500/30 pl-6">
                        {experience.map((e, i) => (
                            <div key={i}>
                                <h5 className="font-semibold text-lg">{e.title}</h5>
                                <p className="text-sm text-pink-500">{e.place} · {e.year}</p>
                                <p className="text-gray-700 dark:text-gray-300 mt-2">
                                    {e.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
