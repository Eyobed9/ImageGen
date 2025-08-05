import Link from "next/link";
import { useState } from "react";

const Header: React.FC = () => {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="bg-gray-800 text-white py-4">
			<div className="container mx-auto flex justify-between items-center px-4">
				<div className="flex items-center">
					<h1 className="text-xl sm:text-2xl font-bold">ImageGen</h1>
				</div>
				{/* Hamburger menu for mobile */}
				<button
					className="sm:hidden flex flex-col justify-center items-center w-8 h-8 focus:outline-none"
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle menu"
				>
					<span
						className={`block w-6 h-0.5 bg-white mb-1 transition-all ${
							menuOpen ? "rotate-45 translate-y-1.5" : ""
						}`}
					></span>
					<span
						className={`block w-6 h-0.5 bg-white mb-1 transition-all ${
							menuOpen ? "opacity-0" : ""
						}`}
					></span>
					<span
						className={`block w-6 h-0.5 bg-white transition-all ${
							menuOpen ? "-rotate-45 -translate-y-1.5" : ""
						}`}
					></span>
				</button>
				{/* Desktop nav */}
				<nav className="hidden sm:flex space-x-4">
					<Link href="/" className="hover:text-gray-400">
						Home
					</Link>
					<Link href="/gallery" className="hover:text-gray-400">
						Gallery
					</Link>
					<Link href="/about" className="hover:text-gray-400">
						About
					</Link>
					<Link href="/contact" className="hover:text-gray-400">
						Contact
					</Link>
				</nav>
			</div>
			{/* Mobile nav */}
			{menuOpen && (
				<nav className="sm:hidden bg-gray-800 px-4 pb-4">
					<ul className="flex flex-col space-y-2">
						<li>
							<Link
								href="/"
								className="block py-2 px-2 rounded hover:bg-gray-700"
								onClick={() => setMenuOpen(false)}
							>
								Home
							</Link>
						</li>
						<li>
							<Link
								href="/gallery"
								className="block py-2 px-2 rounded hover:bg-gray-700"
								onClick={() => setMenuOpen(false)}
							>
								Gallery
							</Link>
						</li>
						<li>
							<Link
								href="/about"
								className="block py-2 px-2 rounded hover:bg-gray-700"
								onClick={() => setMenuOpen(false)}
							>
								About
							</Link>
						</li>
						<li>
							<Link
								href="/contact"
								className="block py-2 px-2 rounded hover:bg-gray-700"
								onClick={() => setMenuOpen(false)}
							>
								Contact
							</Link>
						</li>
					</ul>
				</nav>
			)}
		</header>
	);
};

export default Header;
