interface SkillProps {
    name: string;
    icon: string;
}


function Skill({ name, icon }: SkillProps) {
    return (
        <div className="flex items-center gap-3 text-lg whitespace-nowrap hover:scale-110 transition-transform">
            <img
                src={icon}
                alt={name}
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/32';
                }}
            />
            <span className="text-gray-800 dark:text-gray-200">{name}</span>
        </div>
    );
}

export default function Skills() {
    const skills = [
        { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
        { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'Netlify', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg' },
    ];

    const half = Math.ceil(skills.length / 2);
    const firstRow = skills.slice(0, half);
    const secondRow = skills.slice(half);

    return (
        <section id="skills" className=" py-20">
            {/* Title container */}
            <div className="max-w-6xl mx-auto px-6 mb-10">
                {/* <h3 className="relative inline-block text-3xl sm:text-4xl font-extrabold"> */}
                {/* <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(56,189,248,0.6)]"> */}
                <span className="text-3xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">

                    Skills
                </span>
                {/* </h3> */}
            </div>

            {/* FULL WIDTH gray box */}
            {/* <div className="relative rounded-4xl  from-pink-500 via-purple-500 to-indigo-500"> */}
            <div className="w-full rounded  bg-gray-900/80">
                <div className="max-w-6xl mx-auto px-6 py-16 rounded-2xl">
                    <div className="space-y-20">
                        {/* Row 1 */}
                        <div className="overflow-hidden">
                            <div className="flex gap-12 w-max animate-marqueeLeft">
                                {[...firstRow, ...firstRow].map((skill, index) => (
                                    <Skill key={`row1-${index}`} {...skill} />
                                ))}
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="overflow-hidden">
                            <div className="flex gap-12 w-max animate-marqueeRight">
                                {[...secondRow, ...secondRow].map((skill, index) => (
                                    <Skill key={`row2-${index}`} {...skill} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* </div> */}
        </section>


    );
}
