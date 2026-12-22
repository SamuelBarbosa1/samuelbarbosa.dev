import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import CyberLab from "./components/CyberLab/CyberLab";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <LanguageProvider>
      <div className="App" id="scroll">
        <Navbar />
        <main>
          <Home />
          <About />
          <Projects />
          <CyberLab />
          <Experience />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
