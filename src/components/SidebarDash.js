import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaShoppingCart,
  FaUtensils,
  FaBoxes,
  FaChartBar,
  FaUsers,
  FaCogs,
} from "react-icons/fa";

export default function SidebarDash() {
  const [open, setOpen] = useState(null);
  const location = useLocation(); // get current URL path

  // function to check if a link is active
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar-Dash">
      <nav>
        {/* Dashboard */}
        <Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>
          <FaTachometerAlt /> Dashboard
        </Link>

        {/* Orders dropdown */}
        <div className="dropdown">
          <a
            href="/Opreations"
            className={
              location.pathname.includes("Running-orders") ||
              location.pathname.includes("Online-orders") ||
              location.pathname.includes("Menu&Store-Actions")
                ? "active"
                : ""
            }
            onClick={(e) => {
              e.preventDefault();
              setOpen(open === "orders" ? null : "orders");
            }}
          >
            <FaShoppingCart /> Opreations
          </a>
          {open === "orders" && (
            <div className="dropdown-content">
              <Link
                to="/Running-orders"
                className={isActive("/Running-orders") ? "active" : ""}
              >
                Running Orders
              </Link>
              <Link
                to="/Online-orders"
                className={isActive("/Online-orders") ? "active" : ""}
              >
                Online Orders
              </Link>
              <Link
                to="/Menu&Store-Actions"
                className={isActive("/Menu&Store-Actions") ? "active" : ""}
              >
                Menu & Store Actions
              </Link>
            </div>
          )}
        </div>

        {/* Menu dropdown */}
        <div className="dropdown">
          <a
            href="/menu"
            className={
              location.pathname.includes("Add-menu") ||
              location.pathname.includes("Menu-list") ||
              location.pathname.includes("Online_Orders") ||
              location.pathname.includes("Third-Party-Configurations")
                ? "active"
                : ""
            }
            onClick={(e) => {
              e.preventDefault();
              setOpen(open === "menu" ? null : "menu");
            }}
          >
            <FaUtensils /> Menu
          </a>
          {open === "menu" && (
            <div className="dropdown-content">
              <Link
                to="/Add-menu"
                className={isActive("/Add-menu") ? "active" : ""}
              >
                Store Status Tracking
              </Link>
              <Link
                to="/Menu-list"
                className={isActive("/Menu-list") ? "active" : ""}
              >
                Item Out of Stock Tracking
              </Link>
              <Link
                to="/Online_Orders"
                className={isActive("/Online_Orders") ? "active" : ""}
              >
                Online Orders Tracking
              </Link>
              <Link
                to="/Third-Party-Configurations"
                className={isActive("/Third-Party-Configurations") ? "active" : ""}
              >
                Third Party Configurations
              </Link>
            </div>
          )}
        </div>

        <div className="dropdown">
          <a
            href="/Inventory"
            className={
              location.pathname.includes("Outlet-type") ||
              location.pathname.includes("Pending-purchases")
                ? "active"
                : ""
            }
            onClick={(e) => {
              e.preventDefault();
              setOpen(open === "Inventory" ? null : "Inventory");
            }}
          >
            <FaBoxes /> Inventory
          </a>
          {open === "Inventory" && (
            <div className="dropdown-content">
              <Link
                to="/Outlet-type"
                className={isActive("/Outlet-type") ? "active" : ""}
              >
                Outlet Type
              </Link>
              <Link
                to="/Pending-purchases"
                className={isActive("/Pending-purchases") ? "active" : ""}
              >
                Pending-purchases
              </Link>
            </div>
          )}
        </div>
        <Link to="/Reports" className={isActive("/Reports") ? "active" : ""}>
          <FaChartBar /> Reports
        </Link>

         <div className="dropdown">
          <a
            href="/management"
            className={
              location.pathname.includes("User-management") ||
              location.pathname.includes("User-logs") ||
              location.pathname.includes("Franchisee-management") ||
              location.pathname.includes("create-zone") ||
              location.pathname.includes("Delete-outlet") ||
              location.pathname.includes("Add-new-HO")
                ? "active"
                : ""
            }
            onClick={(e) => {
              e.preventDefault();
              setOpen(open === "management" ? null : "management");
            }}
          >
            <FaUsers /> management
          </a>
          {open === "management" && (
            <div className="dropdown-content">
              <Link
                to="/User-management"
                className={isActive("/User-management") ? "active" : ""}
              >
                User Management
              </Link>
              <Link
                to="/User-logs"
                className={isActive("/User-logs") ? "active" : ""}
              >
                User Logs
              </Link>
              <Link
                to="/Franchisee-management"
                className={isActive("/Franchisee-management") ? "active" : ""}
              >
                Franchisee Management
              </Link>
              <Link
                to="/create-zone"
                className={isActive("/create-zone") ? "active" : ""}
              >
                Create Zone
              </Link>
              <Link
                to="/Delete-outlet"
                className={isActive("/Delete-outlet") ? "active" : ""}
              >
                Delete Outlet
              </Link>
              <Link
                to="/Add-new-HO"
                className={isActive("/Add-new-HO") ? "active" : ""}
              >
                Add New HO
              </Link>
            </div>
          )}
        </div>
        {/* <Link
          to="/Management"
          className={isActive("/Management") ? "active" : ""}
        >
           Management
        </Link> */}
        <Link to="/CRM" className={isActive("/CRM") ? "active" : ""}>
          <FaCogs /> CRM
        </Link>
      </nav>
    </aside>
  );
}
