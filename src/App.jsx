import Hero from "./assets/components/Hero";
import About from "./assets/components/About";
import Features from "./assets/components/Features";
import Testimonal from "./assets/components/Testimonal"
import Security from "./assets/components/Security";
import Footer from "./assets/components/Footer";


function App() {
  return (
    <div className="bg-black text-white">
      <Hero />
      <About />
      <Features />
     <Testimonal></Testimonal>
      <Security />
      <Footer />
    </div>
  );
}

export default App;