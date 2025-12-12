import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ImageProvider } from "./utils/ImageContext.tsx";
import { loadAllImages } from "./utils/imageLoader.ts";

// Load all images from /fotos directory
// Using import.meta.glob for best performance
const images = import.meta.glob('./fotos/*.{jpg,jpeg,png,gif,webp}', { 
  eager: true, 
  query: '?url',
  import: 'default'
});

// Initialize image loader
loadAllImages(images).then((result) => {
  console.log(`📸 Catechism App: ${result.total} photos loaded`);
});

createRoot(document.getElementById("root")!).render(
  <ImageProvider>
    <App />
  </ImageProvider>
);