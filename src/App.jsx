import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleEnquire = (productTitle) => {
    setSelectedProduct(productTitle);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-700">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Products onEnquire={handleEnquire} />
        <About />
        <Contact key={selectedProduct} selectedProduct={selectedProduct} />
      </main>
      <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
        <p>
          © {new Date().getFullYear()} Tinkro Labs. Empowering Practical STEM
          Education.
        </p>
      </footer>
    </div>
  );
}
