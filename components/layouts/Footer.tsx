import Link from "next/link";

const Footer: React.FC = () => {
	return (
		<footer className="bg-gray-800 text-white py-4 sm:py-6">
			<div className="container mx-auto text-center px-2">
				<h1 className="text-base sm:text-lg font-semibold">
					Image Generation App
				</h1>
				<p className="mt-1 sm:mt-2 text-xs sm:text-sm">
					© {new Date().getFullYear()}. All rights reserved.
				</p>
				<div className="mt-3 sm:mt-4 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-0">
					<Link
						href="#"
						className="text-gray-400 hover:text-white mx-0 sm:mx-2 text-xs sm:text-base"
					>
						Privacy Policy
					</Link>
					<Link
						href="#"
						className="text-gray-400 hover:text-white mx-0 sm:mx-2 text-xs sm:text-base"
					>
						Terms of Service
					</Link>
					<Link
						href="#"
						className="text-gray-400 hover:text-white mx-0 sm:mx-2 text-xs sm:text-base"
					>
						Contact Us
					</Link>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
