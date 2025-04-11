/** @format */

import React from "react";
import { FaWhatsapp } from "react-icons/fa"; // Import de l'icône WhatsApp

const WhatsAppButton = () => {
  const phoneNumber = "+212652707885"; // Remplace par ton numéro
  const message = encodeURIComponent("Bonjour, j'aimerais en savoir plus !");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-4 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all flex items-center justify-center">
      <FaWhatsapp className="text-white text-2xl" /> {/* Icône WhatsApp */}
    </a>
  );
};

export default WhatsAppButton;
