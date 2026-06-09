import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import SkillsValue from "./components/SkillsValue";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-purple-700">

      <Navbar />

      <main className="flex-1 animate-fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<SkillsValue />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;