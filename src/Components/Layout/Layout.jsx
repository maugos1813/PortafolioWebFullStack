import { Footer } from "./Footer";
import { Header } from "./Header";
import { FadeIn } from "../UI/FadeIn";

export function Layout({ children }) {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <FadeIn>
        <Header />
      </FadeIn>

      {children}

      <FadeIn delay={0.1}>
        <Footer />
      </FadeIn>
    </div>
  );
}
