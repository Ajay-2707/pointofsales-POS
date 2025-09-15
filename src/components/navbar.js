import React, {useState} from "react";
import "../styles/navbar.css";
import { NavLink } from "react-router-dom";
import { FaBars, FaSearch, FaBell, FaUser, FaCog, FaFileInvoice, 
  FaStore, 
  FaThLarge, 
  FaDesktop, 
  FaReceipt, 
  FaStopwatch, 
  FaQuestionCircle, 
  FaHeadset, 
  FaSignOutAlt  } from "react-icons/fa";
import SidebarMenu from "./SidebarMenu";

const Navbar = () => {
   const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
    <nav className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <button className="menu-btn" onClick={toggleMenu}>
          <FaBars />
        </button>
        <div className="logo">SynoPOS</div>
        <button className="new-order-btn">New Order</button>
         <input type="text" placeholder="Bill no." className="Bill-input"/>
        {/* <FaSearch className="search-icon" /> */}
        
         <input type="text" placeholder="KOT no." className="KOT-input" />
        
      </div>

      {/* Center Section */}
      <div className="navbar-center">
        {/* <FaSearch className="search-icon" /> */}
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        <NavLink to="/notifications" className="nav-icon-link">
        <FaBell size={30} />
      </NavLink>

      <NavLink to="/profile" className="nav-icon-link">
        <FaUser size={30} />
      </NavLink>

      <NavLink to="/settings" className="nav-icon-link">
        <FaCog size={30} />
      </NavLink>

      <NavLink to="/store" className="nav-icon-link">
        <FaStore size={30} />
      </NavLink>

      <NavLink to="/dashboard" className="nav-icon-link">
        <FaThLarge size={30} />
      </NavLink>

      <NavLink to="/devices" className="nav-icon-link">
        <FaDesktop size={30} />
      </NavLink>

      <NavLink to="/billing" className="nav-icon-link">
        <FaReceipt size={30} />
      </NavLink>

      <NavLink to="/timer" className="nav-icon-link">
        <FaStopwatch size={30} />
      </NavLink>

      <NavLink to="/help" className="nav-icon-link">
        <FaQuestionCircle size={30} />
      </NavLink>

      <NavLink to="/logout" className="nav-icon-link">
        <FaSignOutAlt size={30} />
      </NavLink>
        <div className="support">
          <span>Call For Support</span>
          <strong>1231231235</strong>
        </div>
      </div>
    </nav>

    
     <SidebarMenu isOpen={menuOpen} toggleMenu={toggleMenu} />    </>
  );
};

export default Navbar;
