// Components/Layout/Footer.jsx
import { DarkModeToggle } from "../UI/DarkModeToggle.jsx";

export function Footer() {
  return (
    <footer className="
      py-10
      px-6
      max-w-5xl mx-auto
      flex flex-col md:flex-row items-center justify-center
      text-center md:text-center
      text-sm text-neutral-500 dark:text-neutral-400
      border-t border-neutral-200 dark:border-neutral-800
      transition-colors
      gap-4
    ">
      <span>© {new Date().getFullYear()} MauDev. All rights reserved 😄.</span>
      {/* <div className="mt-4 md:mt-0">
        <DarkModeToggle /> 
      </div> */}
    </footer>
  );
}
