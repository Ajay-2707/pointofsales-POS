import React from "react";
import "../styles/SidebarMenu.css";
import {
  FaTimes,
  FaFileInvoice,
  FaCogs,
  FaChartBar,
  FaEye,
  FaSync,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const SidebarMenu = ({ isOpen, toggleMenu }) => {
  return (
    <div
      className={`menu-overlay ${isOpen ? "open" : ""}`}
      onClick={toggleMenu}
    >
      <div
        className="menu-drawer"
        onClick={(e) => e.stopPropagation()} // stops closing when clicking inside
      >
        <button className="close-btn" onClick={toggleMenu}>
          <FaTimes />
        </button>

        <ul>
          <li>
            <Link to="/" onClick={toggleMenu}>
              <FaFileInvoice /> Billing
            </Link>
            
          </li>
          {/* <li>
            <Link to="/operations" onClick={toggleMenu}>
              <FaCogs /> Operations
            </Link>
          </li> */}
          <li>
            <Link to="/reports" onClick={toggleMenu}>
              <FaChartBar /> Reports
            </Link>
          </li>
          {/* <li>
            <Link to="/" onClick={toggleMenu}>
              <FaEye /> Live View
            </Link>
          </li> */}
          <li>
            <Link to="/settings" onClick={toggleMenu}>
              <FaCogs /> Settings
            </Link>
          </li>
          <li>
            <Link to="/" onClick={toggleMenu}>
              <FaSync /> Check Updates
            </Link>
          </li>
          <li>
            <Link to="/logout" onClick={toggleMenu}>
              <FaSignOutAlt /> Logout
            </Link>
          </li>
        </ul>

        <div className="menu-footer">
          <p>Ref ID: A953TR</p>
          <p>Version: 1.2.0.3</p>
          <p>
            Biller Name: <strong>biller</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SidebarMenu;
