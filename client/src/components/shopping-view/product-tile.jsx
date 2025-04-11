/** @format */
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { brandOptionsMap, categoryOptionsMap } from "@/config";
import { Badge } from "../ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { GiRoundStar } from "react-icons/gi";
import { BsFillBookmarkHeartFill, BsBookmarkHeart } from "react-icons/bs";
import { addFavorite, removeFavorite } from "./favorites-slice";
import { useToast } from "../ui/use-toast";

function ShoppingProductTile({
  product,
  handleGetProductDetails,
  handleAddtoCart,
}) {
  const dispatch = useDispatch();
  const { favorites } = useSelector(
    (state) => state?.favorites || { favorites: [] }
  );

  const isFavorite = favorites.some((fav) => fav._id === product._id);
  const { toast } = useToast();

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(product._id));
      toast({
        title: "Removed from wishlist",
        variant: "destructive",
      });
    } else {
      dispatch(addFavorite(product));
      toast({
        title: "Added to wishlist!",
      });
    }
  };

  return (
    <Card
      className="flex flex-col bg-white/[0.5] rounded-lg shadow-md border-2 border-black/[0.05] overflow-hidden 
      transition-transform hover:scale-[1.02] hover:shadow-lg w-72   max-w-sm mx-auto">
      {/* Image et badge */}
      <div
        className="flex items-center justify-center p-9 bg-black/[0.075] relative  mb-2 cursor-pointer"
        onClick={() => handleGetProductDetails(product?._id)}>
        <img
          src={product?.image}
          alt={product?.title}
          className="w-48 object-cover xs:object-contain sm:object-cover h-32"
          loading="lazy"
        />

        {/* Badges pour stock et promo */}
        {/* {product?.totalStock === 0 ? (
          <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
            Out Of Stock
          </Badge>
        ) : product?.totalStock < 10 ? (
          <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
            {`Only ${product?.totalStock} left`}
          </Badge>
        ) : product?.salePrice > 0 ? (
          <Badge className="absolute top-2 left-2 bg-green-500 hover:bg-green-600">
            Sale
          </Badge>
        ) : null} */}
      </div>

      {/* Infos produit */}
      <CardContent
        className="p-3
       flex flex-col justify-between gap-3">
        <div className="flex justify-between">
          <div className="flex flex-col">
            <h2 className="text-xl font-medium">{product?.title}</h2>
            <span className="flex items-center gap-1">
              <span className="text-lg font-bold">
                {product?.rating || "N/A"}
              </span>
              <GiRoundStar className="text-yellow-400 mb-1" />
              <span className="text-xs text-gray-400">Rating</span>
            </span>
            <div className="text-sm text-gray-600">
              {brandOptionsMap[product?.brand]}
            </div>
          </div>

          {/* Prix et réduction */}
          <div className="flex flex-col items-end">
            {product?.salePrice > 0 ? (
              <>
                <span className="text-amber-600 text-lg font-bold">
                  ${product?.salePrice}
                </span>
                <span className="text-sm text-gray-600 line-through">
                  ${product?.price}
                </span>
              </>
            ) : (
              <span className="text-amber-600 text-lg font-bold">
                ${product?.price}
              </span>
            )}
          </div>
        </div>

        {/* Catégorie et marque */}
      </CardContent>

      {/* Footer avec boutons */}
      <CardFooter className="w-full h-16 flex flex-col justify-between items-center">
        {/* Ligne de bordure réduite à 80% */}
        <div className="w-[110%]  border-t mb-2  items-center "></div>

        <div className="w-full flex justify-between items-center">
          {/* Bouton Add to cart / Out of stock */}
          {product?.totalStock === 0 ? (
            <Button
              disabled
              className="opacity-60  cursor-not-allowed border border-gray-300 text-gray-400 py-1.5 text-sm rounded-full px-6"
              aria-label="Out of stock">
              Out Of Stock
            </Button>
          ) : (
            <Button
              onClick={() => handleAddtoCart(product?._id, product?.totalStock)}
              className="border border-[#252525] text-[#252525]   bg-transparent hover:bg-[#252525] hover:text-white py-0.5 text-sm rounded-full  px-6 transition-colors "
              aria-label="Add to cart">
              Add to cart
            </Button>
          )}

          {/* Bouton Favoris ❤️ */}
          <Button
            variant="ghost"
            onClick={toggleFavorite}
            className="p-2 rounded-full hover:bg-gray-100 transition"
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }>
            {isFavorite ? (
              <BsFillBookmarkHeartFill className="text-xl text-rose-600 hover:scale-110 transition" />
            ) : (
              <BsBookmarkHeart className="text-xl hover:text-rose-600 hover:scale-110 transition" />
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

export default ShoppingProductTile;
