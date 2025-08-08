import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Navbar.css";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Slack Connect</div>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </div>
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/schedule" className="nav-link" onClick={() => setMenuOpen(false)}>
            Schedule
          </NavLink>
        </li>
        <li>
          <NavLink to="/message" className="nav-link" onClick={() => setMenuOpen(false)}>
            Message
          </NavLink>
        </li>
        {/* <li>
          <NavLink to="/connect" className="nav-link" onClick={() => setMenuOpen(false)}>
            Connect
          </NavLink>
        </li> */}
        
        <li>
          <NavLink to="/settings" className="nav-link" onClick={() => setMenuOpen(false)}>
            Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
