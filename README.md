# 🖼️ Image Generation App

A modern web application that allows users to generate stunning images from text prompts using AI. Users can enter a prompt, generate images, and browse a gallery of previously generated images. Built for creative exploration and learning.

---

## 🌐 Live Demo

-   🔗 [Frontend Demo](https://image-5r4llkke2-eyobed9s-projects.vercel.app) 

---

## 🧰 Tech Stack

### 🖥️ Frontend

-   Next.js (React)
-   TypeScript
-   Tailwind CSS

### 🗄️ Backend

-   OpenAI DALL·E

---

## 📂 Project Structure

### Frontend source code

```
/components      # Reusable UI components
/constants       # Constants and configuration
/interfaces      # TypeScript interfaces
/pages           # Next.js pages
/public  # Public assets (images, fonts, etc.)
/styles          # Global styles and Tailwind CSS configuration

README.md               # Project documentation
package.json            # Dependency management
next.config.js          # Next.js configuration
tailwind.config.js      # Tailwind CSS configuration
tsconfig.json           # TypeScript configuration
postcss.config.js       # PostCSS configuration
package-lock.json       # Dependency lock file
eslint.config.js        # ESLint configuration
.gitignore              # Git ignore file
next-env.d.ts           # Next.js environment types
```

---

## ⚙️ Installation & Setup

### 🔧 Prerequisites

-   Node.js version 16+ installed locally
-   (Optional) AI API key (e.g., OpenAI, Stability AI)
-   Text editor (e.g., VS Code)

### 📦 Backend Setup

```bash
cd server
npm install
# create a .env file with your API keys and config
npm run dev
```

### 💻 Frontend Setup

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

> Visit `http://localhost:3000` in your browser

---

## 🔐 Environment Variables

Add the following to your `.env` files:

**Frontend `.env`**

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api

```

---

## 🧪 Testing

```bash
# Run backend tests
cd server
npm test

# Run frontend tests
npm test
```

---

## 🚀 Features

-   📝 Enter a text prompt to generate images
-   🖼️ View generated images in a gallery
-   📋 Download generated images
-   📱 Mobile and tablet responsive design
-   ⚡ Fast and interactive UI

---

## 🔑 Core Functionalities

-   **Prompt Input:** Users enter a creative prompt to generate an image.
-   **Image Generation:** The app calls an AI API to generate an image from the prompt.
-   **Gallery:** View a scrollable gallery of all generated images.
-   **Image Actions:** Click to enlarge, copy, or download images.
-   **Responsive UI:** Works seamlessly on mobile, tablet, and desktop.

---

## 🧱 Technical Requirements

-   **Frontend:** Next.js, TypeScript, Tailwind CSS
-   **AI Integration:** Connects to   OpenAI DALL·E
-   **State Management:** React hooks
-   **API Handling:** Fetch

---

## 🚀 Non-Functional Requirements

-   **Performance:** Optimized image loading and caching
-   **Security:** API keys stored in environment variables
-   **Accessibility:** Keyboard and screen reader friendly
-   **Scalability:** Modular codebase for easy feature addition

---

## 📸 Screenshots

| Home Page                       | Gallery Page                          |
| ------------------------------- | ------------------------------------- |
| ![Home](./screenshots/Home.bmp) | ![Generated images](./screenshots/Generated_images.bmp) |

---

## 🛡️ License

This project is licensed under the [MIT License](./LICENSE).

---

## 👏 Contributing

Contributions are welcome! Please fork the repo and open a pull request.

```bash
git clone https://github.com/Eyobed9/ImageGen.git
git checkout -b feature/feature-name
```

---

## 📬 Contact

For questions, reach out at [eyobedteshome@gmail.com](mailto:eyobedteshome@gmail.com) or connect via [LinkedIn](https://www.linkedin.com/in/eyobed-d-249634230/).

---

## 🙏 Acknowledgments

-   [Next.js](https://nextjs.org/)
-   [Tailwind CSS](https://tailwindcss.com/)
-   [OpenAI](https://openai.com/) or [Stability AI](https://stability.ai/) (for image generation)
-   [Vercel](https://vercel.com/) (for deployment)
