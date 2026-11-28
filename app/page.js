import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Content } from "./components/Content";
import { Footer } from "./components/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Content />
      <Footer />
    </div>
  );
}
