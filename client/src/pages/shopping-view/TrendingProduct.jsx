/** @format */

import { Link, useNavigate } from "react-router-dom";

import "../../custom.css";

import { AiOutlinePlus, AiOutlineCheck } from "react-icons/ai";

const ProductCard = ({ product, handleAddtoCart, handleGetProductDetails }) => {
  return (
    <div
      className="flex flex-col px-4 py-3 w-76 h-40 rounded-xl bg-black/[.06] cursor-pointer gap-3"
      onClick={() => handleGetProductDetails(product)} // Appelle la fonction pour ouvrir le dialogue
    >
      {/* Section supérieure : Titre et prix */}
      <div className="flex justify-between gap-3 xs:flex-wrap xs:justify-center sm:flex-nowrap sm:justify-between">
        <div>
          <h1 className="text-xl xs:text-base sm:text-xl font-bold">
            {product.title}
          </h1>
        </div>
        <div className="flex flex-col items-start">
          <div className="flex items-center justify-between">
            <h1 className="text-lg xs:text-base sm:text-lg font-bold">
              ₹{product.price}
            </h1>
            {/* Bouton pour ajouter au panier */}
            <button
              className="p-0.5 custom-bg-gradient rounded-md ms-2"
              onClick={(e) => {
                e.stopPropagation(); // Empêche la propagation du clic au parent
                handleAddtoCart(product.id);
              }}>
              {product.inCart ? (
                <AiOutlineCheck className="text-white font-bold text-sm" />
              ) : (
                <AiOutlinePlus className="text-white font-bold text-sm" />
              )}
            </button>
          </div>
          <p className="text-gray-600 text-sm text-end">{product.brand}</p>
        </div>
      </div>

      {/* Section inférieure : Image du produit */}
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={product.image}
          alt={product.name}
          className="h-16 w-32 object-cover rounded-lg transition-transform hover:scale-105"
        />
      </div>
    </div>
  );
};

export default ProductCard;
