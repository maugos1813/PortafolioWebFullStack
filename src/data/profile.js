import { asset } from "../lib/asset";

// Datos personales. Todo lo que cambia con frecuencia está aquí, en un solo sitio.
export const profile = {
  name: "Mauro Agostinelli",
  role: { es: "Desarrollador Full Stack", en: "Full Stack Developer", it: "Sviluppatore Full Stack" },
  location: { es: "Italia · abierto a remoto", en: "Italy · open to remote", it: "Italia · disponibile anche da remoto" },
  email: "maufabagosgam@gmail.com",
  github: "https://github.com/maugos1813",
  linkedin: "https://www.linkedin.com/in/mauro-agostinelli-40444920b/",
  whatsapp: "https://wa.me/393520308537",
  photo: asset("/maugosphoto1.jpg"),
  // Ruta del CV dentro de /public (por ejemplo "/cv-mauro-agostinelli.pdf"). Vacío = el botón no se muestra.
  cv: { es: "/cv/Mauro-Agostinelli-CV-ES.pdf", en: "/cv/Mauro-Agostinelli-CV-EN.pdf", it: "/cv/Mauro-Agostinelli-CV-IT.pdf" },
};
