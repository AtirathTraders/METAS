import React, { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { LanguageProvider, useLanguage } from "../contexts/LanguageContext";
import { products } from "../data/products";
import Sidebar from "../components/Sidebar";
import NavbarProd from "../components/NavbarProd";
import ProductsGrid from "../components/ProductsGrid";
import ProfilePanel from "../components/ProfilePanel";
import BuyModal from "../components/BuyModal";
import ThankYouPopup from "../components/ThankYouPopup";

const AppContent = ({ isLoggedIn: parentIsLoggedIn }) => {
  const { t } = useLanguage();
  const [filteredCategory, setFilteredCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [profile, setProfile] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(parentIsLoggedIn);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  useEffect(() => {
    setIsLoggedIn(parentIsLoggedIn);
  }, [parentIsLoggedIn]);

  useEffect(() => {
    filterProducts();
  }, [filteredCategory, searchQuery]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setIsLoggedIn(true);
        setProfile({
          name: firebaseUser.displayName || "Not set",
          email: firebaseUser.email || "Not provided",
          phone: firebaseUser.phoneNumber || "Not provided",
          address: "N/A",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          uid: firebaseUser.uid || "N/A"
        });
      } else {
        setIsLoggedIn(false);
        setProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const filterProducts = () => {
    let filtered = products;
    if (filteredCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === filteredCategory
      );
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.en.toLowerCase().includes(query) ||
          (product.desc.en && product.desc.en.toLowerCase().includes(query))
      );
    }
    setFilteredProducts(filtered);
  };

  const searchProducts = (query) => {
    setSearchQuery(query);
  };

  const showProfilePanel = () => {
    if (isLoggedIn) {
      setIsProfileOpen(true);
    } else {
      // Redirect to signin if not logged in
      window.location.href = "/signin";
    }
  };

  const hideProfilePanel = () => {
    setIsProfileOpen(false);
  };

  const showBuyQuery = (productId) => {
    const product = products.find((p) => p.id === productId);
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const hideBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
  };

  const goHome = () => {
    setFilteredCategory("All");
    setSearchQuery("");
  };

  const showProductsPage = () => {
    setFilteredCategory("Basmati Rice");
    setSearchQuery("");
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsLoggedIn(false);
    setProfile(null);
    hideProfilePanel();
  };

  return (
    <div className="flex flex-col min-h-screen">
  {/* Navbar always on top */}
  <NavbarProd
    searchProducts={searchProducts}
    showProductsPage={showProductsPage}
    showProfilePanel={showProfilePanel}
    goHome={goHome}
    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
    isSidebarOpen={isSidebarOpen}
    isLoggedIn={isLoggedIn}
  />

  {/* Main area: Sidebar + ProductsGrid */}
  <div className="flex flex-1 mt-2">
    {/* Sidebar on left */}
    <Sidebar
      filteredCategory={filteredCategory}
      setFilteredCategory={setFilteredCategory}
      isSidebarOpen={isSidebarOpen}
    />

    {/* Products content */}
    <main className="flex-1 overflow-auto px-4">
      <div id="mainProductsSection">
        <ProductsGrid
          products={filteredProducts}
          showBuyQuery={showBuyQuery}
        />
      </div>
    </main>
  </div>

  {/* ProfilePanel */}
  <ProfilePanel
    profile={profile}
    isOpen={isProfileOpen}
    onClose={hideProfilePanel}
    onLogout={handleLogout}
  />

  <BuyModal
    isOpen={isBuyModalOpen}
    onClose={hideBuyModal}
    product={selectedProduct}
    products={products}
    onSubmitted={() => setIsThankYouOpen(true)}
  />

  <ThankYouPopup
    isOpen={isThankYouOpen}
    onClose={() => setIsThankYouOpen(false)}
  />
</div>

  );
};

const ProductApp = ({ isLoggedIn }) => {
  return (
    <LanguageProvider>
      <AppContent isLoggedIn={isLoggedIn} />
    </LanguageProvider>
  );
};

export default ProductApp;