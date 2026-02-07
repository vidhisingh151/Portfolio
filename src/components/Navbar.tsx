import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {

    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");
    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setActive(id);
        setOpen(false);
    };
    useEffect(() => {
        const sections = ["home", "about", "skills", "projects", "education", "contact"];

        const onScroll = () => {
            sections.forEach((id) => {
                const el = document.getElementById(id);
                if (!el) return;

                const rect = el.getBoundingClientRect();
                if (rect.top <= 140 && rect.bottom >= 140) {
                    setActive(id);
                }
            });
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        // <nav className="fixed top-0 w-full z-50 backdrop-blur bg-white/80 dark:bg-gray-900/80">
        <nav className="fixed top-0 w-full z-50 backdrop-blur bg-gray-900/80">
            <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                <h1 className="font-bold text-2xl bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                     &lt;VSR/&gt;
                </h1>

                <div className="hidden md:flex items-center gap-6 font-bold">
                    {["home", "about", "skills", "projects", "education", "contact"].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollTo(item)}
                            className={`transition ${active === item
                                ? "text-pink-500"
                                : "text-white hover:text-indigo-400"
                                }`}
                        >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Mobile */}
                <div className="md:hidden text-white flex items-center gap-2">
                    <button onClick={() => setOpen(!open)}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden flex flex-col items-center gap-4 py-6 bg-gray-900">
                    {["home", "about", "skills", "projects", "education", "contact"].map((item) => (

                        <button
                            key={item}
                            onClick={() => scrollTo(item)}
                            className={`text-lg transition ${active === item
                                ? "text-pink-500"
                                : "text-white hover:text-indigo-400"
                                }`}
                        >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </button>

                    ))}
                </div>
            )}
        </nav>
    );
}

