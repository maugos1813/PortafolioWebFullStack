import { useState } from "react";
import { DarkModeToggle } from "../UI/DarkModeToggle";
import { FiMenu, FiX } from "react-icons/fi";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="flex justify-between items-center px-6 md:px-20 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <img
            src="/maudevicon.webp"
            alt="MauDev logo"
            className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
          />
          <span className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            MauDev
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm text-neutral-600 dark:text-neutral-400 transition-colors">
          <a href="#projects" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Proyectos
          </a>
          <a href="#stack" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Stack
          </a>
          <a href="#contact" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
            Contacto
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <DarkModeToggle />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-700 dark:text-neutral-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden flex flex-col items-center gap-4 py-6 bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800">
          <a href="#projects" onClick={() => setIsOpen(false)}>Proyectos</a>
          <a href="#stack" onClick={() => setIsOpen(false)}>Stack</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contacto</a>
        </nav>
      )}
    </header>
  );
}
