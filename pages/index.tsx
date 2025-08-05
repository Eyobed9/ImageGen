import ImageCard from "@/components/common/ImageCard";
import useFetchData from "@/hooks/useFetchData";
import { FetchResponse, ImageProps } from "@/interfaces";
import { useEffect, useState } from "react";

const Home: React.FC = () => {
	const [prompt, setPrompt] = useState<string>("");
	const [imageUrl, setImageUrl] = useState<string>("");
	const { isLoading, responseData, generatedImages, fetchData } =
		useFetchData<FetchResponse, { prompt: string }>();

	const handleGenerateImage = () => {
		fetchData("/api/generate-image", { prompt });
	};

	useEffect(() => {
		if (!isLoading) {
			setImageUrl(responseData?.message ?? "");
		}
	}, [isLoading]);

	// Utility to download image
	const handleDownloadImage = (imageUrl: string, prompt: string) => {
		const link = document.createElement("a");
		link.href = imageUrl;
		link.download = `${prompt.replace(/\s+/g, "_").slice(0, 30) || "image"}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return (
		<div className="flex flex-col items-center min-h-screen p-2 sm:p-4">
			<div className="flex flex-col items-center w-full max-w-2xl">
				<h1 className="text-2xl sm:text-4xl text-gray-700 font-bold mb-2 text-center">
					Image Generation App
				</h1>
				<p className="text-base sm:text-lg text-gray-700 mb-4 text-center">
					Generate stunning images based on your prompts!
				</p>

				<div className="w-full max-w-xs sm:max-w-md">
					<input
						type="text"
						value={prompt}
						onChange={(e) => setPrompt(e.target.value)}
						placeholder="Enter your prompt here..."
						className="w-full text-gray-700 p-2 sm:p-3 border border-gray-300 rounded-lg mb-4 text-sm sm:text-base"
					/>
					<button
						onClick={handleGenerateImage}
						className="w-full p-2 sm:p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 cursor-pointer text-sm sm:text-base"
					>
						<div className="flex justify-center items-center">
							{isLoading && (
								<div className="mr-3 w-4 h-4 sm:w-5 sm:h-5 border-2 sm:border-3 border-white border-t-transparent rounded-full animate-spin"></div>
							)}
							{isLoading ? "Loading..." : "Generate Image"}
						</div>
					</button>
				</div>

				{imageUrl && (
					<ImageCard
						action={() => setImageUrl(imageUrl)}
						imageUrl={imageUrl}
						prompt={prompt}
					/>
				)}
			</div>
			{generatedImages.length ? (
				<div className="text-gray-700 w-full">
					<h3 className="text-lg sm:text-2xl mt-4 font-bold text-center mb-4">
						Generated Images
					</h3>
					<div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 max-w-full md:max-w-[1100px] p-1 sm:p-2 overflow-y-auto h-80 sm:h-96">
						{generatedImages?.map(
							({ imageUrl, prompt }: ImageProps, index) => (
								<div key={index} className="flex flex-col items-center">
									<ImageCard
										action={() => setImageUrl(imageUrl)}
										imageUrl={imageUrl}
										prompt={prompt}
										width="w-full"
										height="h-40"
									/>
									<div className="flex gap-2 mt-1">
										<button
											onClick={() => handleDownloadImage(imageUrl, prompt)}
											className="px-2 cursor-pointer py-1 bg-green-500 text-white rounded text-xs sm:text-sm hover:bg-green-600 transition"
										>
											Download
										</button>
									</div>
								</div>
							)
						)}
					</div>
				</div>
			) : (
				""
			)}
		</div>
	);
};

export default Home;
