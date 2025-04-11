/** @format */
import { HousePlug, LogOut, Menu, ShoppingCart, UserCog } from "lucide-react";
import { BsBookmarkHeart } from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { Glasses } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { logoutUser } from "@/store/auth-slice";
import UserCartWrapper from "./cart-wrapper";
import { useEffect, useState } from "react";
import { fetchCartItems } from "@/store/shop/cart-slice";
import { HiOutlineShoppingBag } from "react-icons/hi";
import SearchBar from "../../pages/shopping-view/search"; // Import du composant SearchBar

function HeaderRightContent() {
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { favorites } = useSelector(
    (state) => state?.favorites || { favorites: [] }
  );

  const [openCartSheet, setOpenCartSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
  }

  useEffect(() => {
    dispatch(fetchCartItems(user?.id));
  }, [dispatch]);

  return (
    <div className="flex items-center gap-4">
      {/* Lien "Products" (affiché sur tous les écrans) */}
      <Link
        to="listing"
        className="px-3 py-1 shadow-sm rounded-md text-white bg-yellow-700 text-sm hover:bg-yellow-800 transition">
        Products
      </Link>

      {/* 🔥 Favoris et 🛒 Panier (groupés dans un menu déroulant sur les petits écrans) */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden bg-gray-200 p-2 rounded-full hover:bg-yellow-800 hover:text-white cursor-pointer transition shadow-sm">
            <Menu className="w-6 h-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" className="w-48">
          {/* Menu utilisateur dans le menu déroulant (petits écrans) */}
          <DropdownMenuItem onClick={() => navigate("/shop/account")}>
            <UserCog className="mr-2 h-5 w-5" />
            Account
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-5 w-5" />
            Logout
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate("/shop/favorites")}>
            <BsBookmarkHeart className="mr-2 h-5 w-5" />
            Favorites
            {favorites?.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-600 rounded-full">
                {favorites.length}
              </span>
            )}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpenCartSheet(true)}>
            <HiOutlineShoppingBag className="mr-2 h-5 w-5" />
            Cart
            {cartItems?.items?.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-600 rounded-full">
                {cartItems.items.length}
              </span>
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* 🔥 Favoris (affiché uniquement sur les grands écrans) */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => navigate("/shop/favorites")}
        className="hidden sm:flex relative bg-gray-200 p-2 rounded-full hover:bg-yellow-800 hover:text-white cursor-pointer transition shadow-sm">
        <BsBookmarkHeart className="w-6 h-6" />
        {favorites?.length > 0 && (
          <span className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-600 border-2 border-[--theme-color] rounded-full -top-2 -right-2">
            {favorites.length}
          </span>
        )}
      </Button>

      {/* 🛒 Panier (affiché uniquement sur les grands écrans) */}
      <Sheet open={openCartSheet} onOpenChange={setOpenCartSheet}>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setOpenCartSheet(true)}
          className="hidden sm:flex relative bg-yellow-500 text-white p-2 rounded-full hover:bg-yellow-800 hover:text-white cursor-pointer transition shadow-sm">
          <HiOutlineShoppingBag className="w-6 h-6" />
          {cartItems?.items?.length > 0 && (
            <span className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-rose-600 border-2 border-[--theme-color] rounded-full -top-2 -right-2">
              {cartItems.items.length}
            </span>
          )}
        </Button>
        <UserCartWrapper
          setOpenCartSheet={setOpenCartSheet}
          cartItems={cartItems?.items || []}
        />
      </Sheet>

      {/* Menu utilisateur (affiché uniquement sur les grands écrans) */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="hidden sm:block bg-black">
            <AvatarFallback className="cursor-pointer bg-black text-white font-extrabold">
              {user?.userName?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" className="w-56">
          <DropdownMenuLabel>Logged in as {user?.userName}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate("/shop/account")}>
            <UserCog className="mr-2 h-4 w-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function ShoppingHeader() {
  const [colorChange, setColorChange] = useState(false);

  useEffect(() => {
    const changeNavbarColor = () => {
      setColorChange(window.scrollY >= 80);
    };
    window.addEventListener("scroll", changeNavbarColor);
    return () => window.removeEventListener("scroll", changeNavbarColor);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-10 bg-[--theme-color] transition-all duration-300 ${
        colorChange ? "shadow-lg" : ""
      }`}>
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Titre "GlassShop" (affiché sur tous les écrans) */}
        <Link to="/shop/home" className="flex items-center gap-2">
          <Glasses className="w-8 h-8 sm:w-10 sm:h-10 text-black-900" />
          <span className="font-monoton text-xl sm:text-2xl hover:text-gray-600 cursor-pointer transition">
            GlassShop
          </span>
        </Link>

        {/* Barre de recherche (affichée uniquement sur les grands écrans) */}
        <div className="hidden sm:block sm:w-1/3 relative">
          <SearchBar />
        </div>

        {/* Section droite avec favoris, panier et menu utilisateur */}
        <HeaderRightContent />
      </div>

      {/* Barre de recherche pour les petits écrans */}
      <div className="sm:hidden px-4 pb-4">
        <SearchBar />
      </div>
    </header>
  );
}

export default ShoppingHeader;
