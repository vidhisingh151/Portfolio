export default function Footer() {
    return (
        <footer className="w-full border-t border-white/10 bg-[#0b1220] py-6">
            <p className="text-center text-sm text-gray-400">
                © {new Date().getFullYear()}{" "}
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    Vidhi Singh
                </span>
                . All rights reserved.
            </p>
        </footer>
    );
}
