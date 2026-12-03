import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6">{children}</main>
      <Footer />
    </>
  );
}
