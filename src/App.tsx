
import Header from "./components/Header";
import Hero from "./components/Hero";
import Home from "./components/Home";
import Sections from "./components/Sections";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <Header />
      <Hero />

      {/* Sidebar + cards */}
      <Home />

      {/* 🔥 Dynamic Alibaba Sections */}
      <Sections />

      <Footer />

    </div>
  );
}