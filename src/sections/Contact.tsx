import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Contact() {
    const socials = [
        { icon: <Github />, link: "https://github.com/vidhisingh151" },
        { icon: <Linkedin />, link: "https://www.linkedin.com/in/vidhi-singh-12976a301/" },
        { icon: <Twitter />, link: "https://x.com/VidhiSinghRana1" },
        { icon: <Instagram />, link: "https://www.instagram.com/" },
    ];

    return (
        <section
            id="contact"
            className="flex flex-col items-center justify-center px-6 py-16"
        >
            <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Contact Me
            </h3>

            <div className="max-w-md w-full space-y-5 rounded-2xl border border-indigo-500/40 bg-gray-900/70 p-6 backdrop-blur">
                <input className="w-full p-3 rounded bg-gray-100 dark:bg-gray-800" placeholder="Name" />
                <input className="w-full p-3 rounded bg-gray-100 dark:bg-gray-800" placeholder="Email" />
                <textarea className="w-full p-3 rounded bg-gray-100 dark:bg-gray-800" placeholder="Message" />
                {/* <button className="w-full p-3 rounded bg-indigo-600 text-white hover:bg-indigo-700">
          Send Message
        </button> */}
                <button
                    className="w-full rounded-lg bg-gradient-to-r from-pink-500 to-indigo-500 px-4 py-3 font-semibold text-white
          hover:from-pink-600 hover:to-indigo-600 transition shadow-lg shadow-pink-500/20"
                >
                    Send Message
                </button>


            </div>
            <div className="flex justify-center gap-6 pt-6 ">
                {socials.map((s, i) => (
                    <a key={i} href={s.link} className="hover:text-indigo-500">
                        {s.icon}
                    </a>
                ))}
            </div>
        </section>

    );
}


