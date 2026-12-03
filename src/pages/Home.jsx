import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Layout } from "../Components/Layout/Layout";
import { Hero } from "../Components/Sections/Hero.jsx";
import { CaseStudies } from "../Components/Sections/CaseStudies.jsx";
import { Stack } from "../Components/Sections/Stack.jsx";
import { Projects } from "../Components/Sections/Projects.jsx";
import { About } from "../Components/Sections/About.jsx";
import { Contact } from "../Components/Sections/Contact.jsx";

export default function Home() {
  const { hash } = useLocation();

  // Al volver desde un caso de estudio con /#projects, baja hasta esa sección.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [hash]);

  return (
    <Layout>
      <Hero />
      <CaseStudies />
      <Stack />
      <Projects />
      <About />
      <Contact />
    </Layout>
  );
}
