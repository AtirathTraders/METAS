import React, { useState } from "react";

const Sidebar = ({ filteredCategory, setFilteredCategory, isSidebarOpen }) => {
  const [showRiceSubmenu, setShowRiceSubmenu] = useState(false);

  const handleCategoryClick = (category) => {
    setFilteredCategory(category);
  };

  return (
    <aside
      className={`fixed md:static top-0 left-0 h-full w-56 bg-gradient-to-b from-[#2C002C] to-[#1a001d] text-gold flex-shrink-0 flex flex-col transform transition-transform duration-300 z-40
      ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
    >
      <h2 className="px-6 mt-6 mb-4 text-lg font-semibold text-gold">Categories</h2>
      <nav className="px-6">
        <button
          className={`block w-full mb-2 py-2 px-3 rounded text-left border border-gold/40 hover:bg-gold/10 ${
            showRiceSubmenu ? "bg-gold/10" : ""
          }`}
          onClick={() => setShowRiceSubmenu(!showRiceSubmenu)}
        >
          Rice {showRiceSubmenu ? "▲" : "▼"}
        </button>
        {showRiceSubmenu && (
          <div className="ml-2">
            {["Basmati Rice", "Non Basmati Rice"].map((cat) => (
              <button
                key={cat}
                className={`block w-full mb-2 py-2 px-3 rounded text-left border border-gold/40 hover:bg-gold/10 ${
                  filteredCategory === cat ? "bg-gold/10" : ""
                }`}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
        {["Pulses", "Spices", "Organic Foods", "Fruits", "Vegetables"].map(
          (cat) => (
            <button
              key={cat}
              className={`block w-full mb-2 py-2 px-3 rounded text-left border border-gold/40 hover:bg-gold/10 ${
                filteredCategory === cat ? "bg-gold/10" : ""
              }`}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </button>
          )
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
