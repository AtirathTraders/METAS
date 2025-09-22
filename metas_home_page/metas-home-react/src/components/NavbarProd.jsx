import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const NavbarProd = ({
  searchProducts,
  showProductsPage,
  showProfilePanel,
  goHome,
  toggleSidebar,
  isSidebarOpen,
  isLoggedIn,
}) => {
  const { t, setLanguage } = useLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const navigate = useNavigate();

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown((prev) => !prev);
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setShowLanguageDropdown(false);
  };

  const handleGoHome = () => {
    goHome(); // reset filters inside ProductApp
    navigate("/"); // navigate back to homepage
  };

  const handleProfileClick = () => {
    if (isLoggedIn) {
      showProfilePanel();
    } else {
      navigate("/signin"); // Redirect to signin if not logged in
    }
  };

  return (
    <nav className="w-full flex items-center justify-between px-4 py-3 border-b border-gold bg-gradient-to-r from-[#2C002C] to-[#1a001d]">
      {/* Left section: Logo + Brand */}
      <div className="flex items-center gap-3">
        {/* Hamburger only on mobile */}
        <button className="md:hidden text-gold" onClick={toggleSidebar}>
          {isSidebarOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>

        <img className="w-12 h-8" src="/icon.png" alt="Logo" />
        <span className="text-2xl font-bold text-gold tracking-widest">
          METAS
        </span>
      </div>

      {/* Middle: Search (hidden on small screens) */}
      <div className="hidden sm:flex items-center mr-2 w-full max-w-xs rounded border border-gold">
        <input
          id="searchInput"
          type="text"
          placeholder={`${t("products")}...`}
          className="w-full px-4 py-2 rounded bg-transparent text-gold placeholder-gold focus:outline-none focus:ring-2 focus:ring-gold"
          onChange={(e) => searchProducts(e.target.value)}
        />
      </div>

      {/* Right: Nav actions */}
      <div className="flex items-center gap-2">
        {/* Home */}
        <button className="px-3 py-2 rounded nav-btn" onClick={handleGoHome}>
          <span className="mr-1">&#8962;</span>
          <span className="hidden sm:inline">{t("home")}</span>
        </button>

        {/* Products */}
        <button
          className="px-3 py-2 rounded nav-btn hidden sm:inline"
          onClick={showProductsPage}
        >
          {t("products")}
        </button>

        {/* Profile - Show different text based on login status */}
        <button
          className="flex items-center px-3 py-2 rounded profile-navbar-btn"
          onClick={handleProfileClick}
        >
          <span className="mr-1">&#128100;</span>
          <span className="hidden sm:inline">
            {isLoggedIn ? t("profile") : t("login")}
          </span>
        </button>

        {/* Language Dropdown */}
        <div className="relative">
          <button
            id="languageBtn"
            className="px-3 py-2 rounded flex items-center hover:bg-gray-700"
            onClick={toggleLanguageDropdown}
          >
            <span className="mr-1">&#127760;</span>
            <span className="hidden sm:inline">{t("language")}</span>
          </button>

          {showLanguageDropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-[#1a1a1a] border border-gold rounded shadow-lg z-50">
              {["en", "te", "hi", "ur", "es", "fr"].map((lang) => (
                <div
                  key={lang}
                  className="px-4 py-2 cursor-pointer hover:bg-gold hover:text-black"
                  onClick={() => handleLanguageSelect(lang)}
                >
                  {lang === "en" && "English"}
                  {lang === "te" && "తెలుగు"}
                  {lang === "hi" && "हिन्दी"}
                  {lang === "ur" && "اردو"}
                  {lang === "es" && "Español"}
                  {lang === "fr" && "Français"}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavbarProd;