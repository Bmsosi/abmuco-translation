import { Link } from "react-router-dom";
import { Globe } from "lucide-react";
 

function Header() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Left side: logo + brand name */}
        <div className="navbar-logo">
          <Globe className="globe-icon" size={30} />
          <span className="brand-name">ABM Translation Service</span>
        </div>

        {/* Right side: navigation links */}
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/translation">Translation</Link>
          <Link to="/localization">Localization</Link>
          <Link to="/transcription">Transcription</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
