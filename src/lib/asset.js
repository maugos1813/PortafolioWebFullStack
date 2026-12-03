// Rutas de archivos de /public que funcionan tanto en la raíz (Netlify) como en un subdirectorio
// (GitHub Pages: /PortafolioWebFullStack/). Vite pone el subdirectorio en import.meta.env.BASE_URL.
export const asset = (path) => (path && path.startsWith("/") ? import.meta.env.BASE_URL + path.slice(1) : path);
