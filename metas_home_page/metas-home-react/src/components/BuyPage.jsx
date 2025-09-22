import React, { useState } from "react";
import BuyModal from "./BuyModal";
import ThankYouPopup from "./ThankYouPopup";

const BuyPage = ({ selectedProduct, products }) => {
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);

  const openBuyModal = () => setIsBuyModalOpen(true);
  const closeBuyModal = () => setIsBuyModalOpen(false);

  const handleBuySubmitted = () => {
    // Show thank you popup after modal submission
    setIsThankYouOpen(true);
  };

  const closeThankYou = () => setIsThankYouOpen(false);

  return (
    <div>
      <button
        onClick={openBuyModal}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Buy Now
      </button>

      <BuyModal
        isOpen={isBuyModalOpen}
        onClose={closeBuyModal}
        product={selectedProduct}
        products={products}
        onSubmitted={handleBuySubmitted} // callback for thank you
      />

      <ThankYouPopup
        isOpen={isThankYouOpen}
        onClose={closeThankYou}
      />
    </div>
  );
};

export default BuyPage;
