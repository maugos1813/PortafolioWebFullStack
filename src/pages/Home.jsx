import { Layout } from "../Components/Layout/Layout";
import { About } from "../Components/Sections/About.jsx";
import { AI } from "../Components/Sections/AI.jsx";
import { Contact } from "../Components/Sections/Contact.jsx";
import { Hero } from "../Components/Sections/Hero.jsx";
import { Process } from "../Components/Sections/Process.jsx";
import { Projects } from "../Components/Sections/Projects.jsx";
import { Stack } from "../Components/Sections/Stack.jsx";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <About />
      <Stack />
      <Projects />
      <AI />
      <Process />
      <Contact />
    </Layout>
  );
}
