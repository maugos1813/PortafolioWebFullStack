import { useState } from "react";
import { FadeIn } from "../UI/FadeIn";
import { FaEnvelope, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { Button } from "../UI/Button";

const contacts = [
  { title: "Email", icon: <FaEnvelope />, href: "mailto:maufabagosgam@gmail.com", iconColor: "text-red-500" },
  { title: "WhatsApp", icon: <FaWhatsapp />, href: "https://wa.me/393520308537", iconColor: "text-green-500" },
  { title: "LinkedIn", icon: <FaLinkedin />, href: "https://www.linkedin.com/in/mauro-agostinelli-40444920b/", iconColor: "text-blue-500" },
];

export function Contact() {
  const [showForm, setShowForm] = useState(false);

  // Estados para inputs del modal
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación: todos los campos obligatorios
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Por favor completa todos los campos");
      return;
    }

    setError("");

    // Aquí iría la lógica para enviar al backend
    console.log("Formulario enviado:", { name, email, message });

    // Limpiar campos y cerrar modal
    setName("");
    setEmail("");
    setMessage("");
    setShowForm(false);
  };

  return (
    <FadeIn delay={0.4}>
      <section
        id="contact"
        className="py-24 border-t border-neutral-200 dark:border-neutral-800 transition-colors"
      >
        {/* Título */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-neutral-900 dark:text-neutral-100 transition-colors text-center">
          Contacto
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-12 text-center transition-colors">
          ¿Hablamos de tu proyecto?
        </p>

        {/* Enlaces clave */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          {contacts.map((contact, index) => (
            <FadeIn key={contact.title} delay={0.1 * index}>
              <a
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 rounded-2xl bg-white/80 dark:bg-black/70 backdrop-blur-md shadow-md hover:scale-105 transition-transform duration-300 w-48 text-center"
              >
                <div className={`text-4xl mb-2 ${contact.iconColor}`}>{contact.icon}</div>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {contact.title}
                </span>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* CTA principal */}
        <div className="text-center">
          <Button onClick={() => setShowForm(true)}>Enviar mensaje directo</Button>
        </div>

        {/* Modal de formulario */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white dark:bg-black/90 rounded-2xl p-8 max-w-md w-full relative shadow-lg">
              <button
                type="button"
                className="absolute top-4 right-4 text-neutral-600 dark:text-neutral-300"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>

              <h3 className="text-2xl font-semibold mb-6 text-neutral-900 dark:text-neutral-100">
                Enviar mensaje
              </h3>

              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black/80 text-neutral-900 dark:text-neutral-100"
                />

                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black/80 text-neutral-900 dark:text-neutral-100"
                />

                <textarea
                  placeholder="Mensaje"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black/80 text-neutral-900 dark:text-neutral-100"
                />

                {error && (
                  <span className="text-red-500 text-sm">{error}</span>
                )}

                <Button type="submit">Enviar</Button>
              </form>
            </div>
          </div>
        )}
      </section>
    </FadeIn>
  );
}
