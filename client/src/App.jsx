import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Translation from "./pages/Translation";
import About from "./pages/About";
import Localization from "./pages/Localization";
import Transcription from "./pages/Transcription";
import Subtitling from "./pages/Subtitling"; // optional

function App() {
  return (
    <Router>
      <Header /> {/* Navbar */}
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translation" element={<Translation />} />
          <Route path="/localization" element={<Localization />} />
          <Route path="/transcription" element={<Transcription />} />
          <Route path="/about" element={<About />} />
          <Route path="/subtitling" element={<Subtitling />} /> {/* optional */}
        </Routes>
      </main>
      <Footer /> {/* Footer */}
    </Router>
  );
}

export default App;
