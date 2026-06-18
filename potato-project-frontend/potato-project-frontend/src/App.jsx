import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import DetectDisease from "./pages/DetectDisease";
import DiseaseInfo from "./pages/DiseaseInfo";
import About from "./pages/About";
import Footer from "./components/Footer";



function App() {
  return (
    <Router>
      <Navbar />
      <div >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect" element={<DetectDisease />} />
          <Route path="/diseases" element={<DiseaseInfo />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      <Footer/>
    </Router>
  );
}

export default App;