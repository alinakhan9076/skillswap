import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsSection from "./components/SkillsSection";
import SkillForm from "./components/SkillForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <>
     <Navbar />

      <Hero />

      <SkillsSection />

      <SkillForm />
      
      <Footer />
      </>
     
    </div>
  );
}

export default App;