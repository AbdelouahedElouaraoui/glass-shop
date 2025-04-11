/** @format */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "../ui/use-toast";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { BsBookmarkHeart, BsFillBookmarkHeartFill } from "react-icons/bs";
import { GiRoundStar } from "react-icons/gi";
import { Button } from "../ui/button";
import { Dialog, DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice"; // Assurez-vous que c'est le bon chemin
import { addFavorite, removeFavorite } from "./favorites-slice"; // Importez les actions des favoris

function ProductDetailsDialog({ open, setOpen, productDetails }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { favorites } = useSelector((state) => state.favorites); // Récupère les favoris
  const { toast } = useToast();

  const [isInCart, setIsInCart] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  // Vérifie si le produit est déjà dans les favoris
  useEffect(() => {
    if (favorites && productDetails?._id) {
      const isProductInWishlist = favorites.some(
        (fav) => fav._id === productDetails._id
      );
      setIsInWishlist(isProductInWishlist);
    }
  }, [favorites, productDetails]);

  // Fonction pour ajouter au panier
  const handleAddToCart = (productId, totalStock) => {
    if (!user) {
      toast({
        title: "Please login to add items to cart",
        variant: "destructive",
      });
      return;
    }

    // Vérifie si le produit est déjà dans le panier
    const isProductInCart = cartItems?.items?.some(
      (item) => item.productId === productId
    );

    if (isProductInCart) {
      toast({
        title: "Item is already in your cart",
      });
      return;
    }

    // Dispatch l'action addToCart
    dispatch(
      addToCart({
        userId: user?.id,
        productId: productId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        setIsInCart(true);
        dispatch(fetchCartItems(user?.id)); // Met à jour les éléments du panier
        toast({
          title: "Product added to cart",
        });
      } else {
        toast({
          title: "Failed to add product to cart",
          variant: "destructive",
        });
      }
    });
  };

  // Fonction pour gérer la wishlist
  const handleWishlist = () => {
    if (!user) {
      toast({
        title: "Please login to manage wishlist",
        variant: "destructive",
      });
      return;
    }

    if (isInWishlist) {
      dispatch(removeFavorite(productDetails._id)); // Supprime le produit des favoris
      setIsInWishlist(false);
      toast({
        title: "Removed from wishlist",
      });
    } else {
      dispatch(addFavorite(productDetails)); // Ajoute le produit aux favoris
      setIsInWishlist(true);
      toast({
        title: "Added to wishlist",
      });
    }
  };

  // Vérifie si le produit est déjà dans le panier
  useEffect(() => {
    if (cartItems?.items && productDetails?._id) {
      const isProductInCart = cartItems.items.some(
        (item) => item.productId === productDetails._id
      );
      setIsInCart(isProductInCart);
    }
  }, [cartItems, productDetails]);

  return (
    <Dialog open={open} onOpenChange={() => setOpen(false)}>
      <DialogContent className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-6 bg-[#fbfaf7] rounded-lg max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw]">
        {/* Section Image du produit */}
        <div className=" relative overflow-hidden rounded-lg bg-black/[0.075] flex items-center justify-center  aspect-square h-auto min-h-[250px] sm:min-h-[300px]  ">
          <img
            src={productDetails?.image}
            alt={productDetails?.title}
            className="h-16 w-40 xs:h-20 xs:w-48 sm:h-24 sm:w-56 md:h-28 md:w-64 object-cover rounded-lg transition-transform hover:scale-105 duration-300"
          />
        </div>
        {/* Section Détails du produit */}
        <div className="p-7 px-10 rounded-md shadow-sm bg-white/[0.7] flex flex-col gap-3 sm:gap-5">
          {/* Titre */}
          <h1 className="text-2xl sm:text-4xl font-bold">
            {productDetails?.title}
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base">
            {productDetails?.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <GiRoundStar className="text-yellow-400 mb-1" />
            <span className="text-lg font-bold">
              {productDetails?.rating || "N/A"}
            </span>
            <span className="text-xs text-gray-400">rating</span>
          </div>

          <Separator />

          {/* Section À propos du produit */}
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold">About Product</h2>
            <ul className="flex gap-5">
              <div>
                <li className="space-x-5">
                  <span className="text-gray-500 text-sm">Brand: </span>
                  {productDetails?.brand || "N/A"}
                  <span className="text-gray-500 text-sm">Total Stock: </span>
                  {productDetails?.totalStock || "N/A"}
                </li>
                <li className="space-x-5">
                  <span className="text-gray-500 text-sm">Genre: </span>
                  {productDetails?.category || "N/A"}
                  <span className="text-gray-500 text-sm">Category: </span>
                  {productDetails?.details || "N/A"}
                </li>
              </div>
            </ul>
          </div>

          {/* Section Prix */}
          <div className="flex items-center gap-2">
            <p className="text-gray-600"> Price:</p>
            <p className="text-amber-600 text-lg font-bold">
              ${productDetails?.price}
            </p>
            {productDetails?.salePrice > 0 && (
              <p className="text-sm text-gray-600 line-through">
                ${productDetails?.salePrice}
              </p>
            )}
          </div>

          {/* Boutons Ajouter au panier et Wishlist */}
          <div className="flex flex-col sm:flex-row gap-4">
            {productDetails?.totalStock === 0 ? (
              <Button
                disabled
                className="w-full sm:w-auto opacity-60 cursor-not-allowed"
                aria-label="Out of stock">
                Out Of Stock
              </Button>
            ) : (
              <Button
                onClick={() =>
                  handleAddToCart(
                    productDetails?._id,
                    productDetails?.totalStock
                  )
                }
                className="w-full sm:w-auto border border-gray-600 py-1.5 text-sm rounded-full px-6 hover:bg-gray-800 hover:text-white"
                aria-label="Add to cart">
                <HiOutlineShoppingBag />
                {isInCart ? "Go to Cart" : "Add to Cart"}
              </Button>
            )}
            <Button
              variant="outline"
              className="w-full sm:w-auto flex items-center gap-2"
              onClick={handleWishlist}>
              {isInWishlist ? (
                <>
                  <BsFillBookmarkHeartFill />
                  Remove from Wishlist
                </>
              ) : (
                <>
                  <BsBookmarkHeart />
                  Add to Wishlist
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ProductDetailsDialog;
