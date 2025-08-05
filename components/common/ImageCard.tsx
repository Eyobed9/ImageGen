import { GeneratedImageProps } from "@/interfaces";

const ImageCard: React.FC<GeneratedImageProps> = ({
	imageUrl,
	prompt,
	width,
	action,
}) => {
	return (
		<div
			onClick={() => action(imageUrl)}
			className="mt-4 sm:mt-6 hover:cursor-pointer mb-2 sm:mb-4"
		>
			<img
				src={imageUrl}
				alt={prompt}
				className={`w-full max-w-xs sm:max-w-md rounded-lg shadow-lg object-cover ${
					width ? width : ""
				}`}
			/>
			<h2
				className={`${
					width ? "text-xs sm:text-sm" : "text-lg sm:text-xl"
				} font-semibold mt-2 text-gray-700 inline mr-2`}
			>
				Your Prompt:
			</h2>
			<p
				className={`${
					width ? "text-xs" : "text-base sm:text-lg"
				} text-gray-700 mb-2 sm:mb-4 inline break-words`}
			>
				{prompt}
			</p>
		</div>
	);
};

export default ImageCard;
