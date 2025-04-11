/** @format */

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useToast } from "@/components/ui/use-toast"; // Import du toast
import ShoppingProductTile from "./product-tile";
import emptyWish from "../../assets/empty-wish.gif";
import ProductDetailsDialog from "./product-details";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";

function FavoritesPage() {
  const dispatch = useDispatch();
  const { toast } = useToast(); // Initialisation du toast
  const { favorites } = useSelector(
    (state) => state?.favorites || { favorites: [] }
  );
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleGetProductDetails = (product) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  const handleAddtoCart = (productId, totalStock) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to add items to the cart.",
        variant: "destructive",
      });
      return;
    }

    const isProductInCart = cartItems?.items?.some(
      (item) => item.productId === productId
    );

    if (isProductInCart) {
      toast({
        title: "Already in Cart",
        description: "This item is already in your cart.",
        variant: "default",
      });
      return;
    }

    dispatch(
      addToCart({
        userId: user?.id,
        productId: productId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Added to Cart",
          description: "Product successfully added to your cart.",
          variant: "success",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to add product to cart.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl py-6 font-semibold text-gray-800">
        My Favorites ❤️
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.length > 0 ? (
          favorites.map((product) => (
            <ShoppingProductTile
              key={product._id}
              product={product}
              handleGetProductDetails={() => handleGetProductDetails(product)}
              handleAddtoCart={handleAddtoCart}
            />
          ))
        ) : (
          <div className="h-screen w-full flex flex-col items-center justify-center text-center">
            <img
              src={emptyWish}
              alt="empty-wishlist"
              className="w-[60%] md:w-[50%] lg:w-[40%] xl:w-[100%] transition-transform duration-300 hover:scale-105"
            />
            <span className="mt-6 text-3xl font-bold uppercase tracking-wide text-gray-500">
              Nothing to Show!
            </span>
            <p className="mt-3 text-lg text-gray-400 max-w-md">
              Unlock Your Shopping Desires: Fill Your Empty Wishlist
            </p>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailsDialog
          open={isDialogOpen}
          setOpen={setIsDialogOpen}
          productDetails={selectedProduct}
        />
      )}
    </div>
  );
}

export default FavoritesPage;
