import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsSection from "./components/SkillsSection";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <>
     <Navbar />
      <Hero />
      <SkillsSection />
      </>
     
    </div>
  );
}

export default App;