import React, { useState } from "react";
// import "../styles/Sidebar.css";


function Sidebar({ categories, onSelectCategory }) {
  const [active, setActive] = useState(categories[0]); // first one active by default

  const handleClick = (cat) => {
    setActive(cat);
    onSelectCategory(cat);
  };

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Categories</h3>
      <ul className="sidebar-list">
        {categories.map((cat, i) => (
          <li
            key={i}
            className={`sidebar-item ${active === cat ? "active" : ""}`}
            onClick={() => handleClick(cat)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
