import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import BackgroundBlobs from "./components/BackgroundBlobs";

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white">
      <BackgroundBlobs />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Pricing />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
