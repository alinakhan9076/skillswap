import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
     
     <Navbar />

     <main>
      <Hero />
     </main>

    </div>
  );
}

export default App;