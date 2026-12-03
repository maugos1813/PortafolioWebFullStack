// Botón o enlace con el mismo estilo. Si recibe `href`, se renderiza como <a>.
export function Button({ children, variant = "primary", type = "button", onClick, href, download, external }) {
  const base =
    "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400";

  const styles = {
    primary:
      "bg-black text-white hover:opacity-80 dark:bg-white dark:text-black dark:hover:opacity-80",
    secondary:
      "border border-neutral-300 text-black hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800",
  };

  const className = `${base} ${styles[variant]}`;

  if (href) {
    return (
      <a
        href={href}
        className={className}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}
