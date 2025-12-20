export function Button({
    children,
    variant = "primary",
    type = "button",
    onClick,
  }) {
    const base = "px-6 py-3 rounded-2xl text-sm font-medium transition-all";
  
    const styles = {
      primary:
        "bg-black text-white hover:opacity-80 dark:bg-white dark:text-black dark:hover:opacity-80",
      secondary:
        "border border-neutral-300 text-black hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800",
    };
  
    return (
      <button
        type={type}
        onClick={onClick}
        className={`${base} ${styles[variant]}`}
      >
        {children}
      </button>
    );
  }
  