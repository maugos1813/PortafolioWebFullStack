import { Layout } from "../Components/Layout/Layout";
import { About } from "../Components/Sections/About";
import { AI } from "../Components/Sections/AI";
import { Contact } from "../Components/Sections/Contact";
import { Hero } from "../Components/Sections/Hero";
import { Process } from "../Components/Sections/Process";
import { Projects } from "../Components/Sections/Projects";
import { Stack } from "../Components/Sections/Stack";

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
