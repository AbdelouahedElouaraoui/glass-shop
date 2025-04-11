/** @format */
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./TrendingProduct";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import {
  Airplay,
  BabyIcon,
  CloudLightning,
  Heater,
  Images,
  Shirt,
  ShirtIcon,
  ShoppingBasket,
  UmbrellaIcon,
  WashingMachine,
  WatchIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useToast } from "@/components/ui/use-toast";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import { getFeatureImages } from "@/store/common-slice";
import { BsArrowDownRightCircle } from "react-icons/bs";

// Données statiques pour les catégories et les marques
const categoriesWithIcon = [
  { id: "men", label: "Men", icon: ShirtIcon },
  { id: "women", label: "Women", icon: CloudLightning },
  { id: "Unisex", label: "Unisex", icon: BabyIcon },
];

const brandsWithIcon = [
  { id: "nike", label: "Nike", icon: Shirt },
  { id: "adidas", label: "Adidas", icon: WashingMachine },
  { id: "puma", label: "Puma", icon: ShoppingBasket },
  { id: "levi", label: "Levi's", icon: Airplay },
  { id: "zara", label: "Zara", icon: Images },
  { id: "h&m", label: "H&M", icon: Heater },
];

function ShoppingHome() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { productList } = useSelector((state) => state.shopProducts);
  const { featureImageList } = useSelector((state) => state.commonFeature);
  const [selectedProduct, setSelectedProduct] = useState(null); // État pour le produit sélectionné
  const [isDialogOpen, setIsDialogOpen] = useState(false); // État pour l'ouverture du dialogue
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Navigation vers la page de listing avec filtres
  const handleNavigateToListingPage = (getCurrentItem, section) => {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing`);
  };

  // Fonction pour gérer les détails du produit
  const handleGetProductDetails = (product) => {
    setSelectedProduct(product); // Définit le produit sélectionné
    setIsDialogOpen(true); // Ouvre le dialogue
  };

  // Fonction pour ajouter un produit au panier
  const handleAddtoCart = (productId) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please login to add items to the cart.",
        variant: "destructive",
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

  // Carrousel automatique
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % featureImageList.length);
    }, 15000);

    return () => clearInterval(timer);
  }, [featureImageList]);

  // Chargement des produits filtrés
  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    );
  }, [dispatch]);

  // Chargement des images du carrousel
  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  return (
    <div className="container mx-auto flex flex-col min-h-screen">
      {/* Bannière avec carrousel */}
      <main className="flex flex-col lg:flex-row justify-between items-center py-12 mb-2 relative">
        {/* Section texte */}
        <section className="max-w-xl mx-auto sm:mx-0 w-full py-2 lg:w-1/2">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold py-3 w-full">
            Discover Our Collection
          </h1>
          <p className="py-3 text-md text-gray-600">
            Explore the latest trends in fashion and accessories.
            <br />
            Find the perfect style for every occasion.
          </p>
          <section className="flex items-center space-x-2">
            <Button
              className="btn-primary text-sm md:text-base"
              onClick={() => navigate("/shop/listing")}>
              Start Shopping
            </Button>
            <Button
              className="p-3 flex items-center"
              onClick={() =>
                document
                  .getElementById("categories")
                  .scrollIntoView({ behavior: "smooth" })
              }>
              <span className="mx-2 text-sm md:text-base">Explore More</span>
              <BsArrowDownRightCircle className="text-lg" />
            </Button>
          </section>
        </section>

        {/* Carrousel d'images */}
        <div className="hidden lg:flex w-1/2 justify-end">
          <div className="relative w-[700px] h-[320px] overflow-hidden rounded-lg shadow-lg aspect-[16/9]">
            {featureImageList && featureImageList.length > 0
              ? featureImageList.map((slide, index) => (
                  <img
                    src={slide?.image}
                    key={index}
                    alt={`Slide ${index + 1}`}
                    loading="lazy"
                    className={`${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    } absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-900`}
                  />
                ))
              : null}

            {/* Boutons de navigation du carrousel */}
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentSlide(
                  (prevSlide) =>
                    (prevSlide - 1 + featureImageList.length) %
                    featureImageList.length
                )
              }
              className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white/80 hover:bg-white/90"
              aria-label="Previous slide">
              <ChevronLeftIcon className="w-6 h-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentSlide(
                  (prevSlide) => (prevSlide + 1) % featureImageList.length
                )
              }
              className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white/80 hover:bg-white/90"
              aria-label="Next slide">
              <ChevronRightIcon className="w-6 h-6" />
            </Button>

            {/* Indicateurs de diapositives */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {featureImageList.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full ${
                    index === currentSlide ? "bg-white" : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Catégories */}
      <section id="categories" className="py-12 bg-[#fbfaf7]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop by category
          </h2>
          <div className="flex justify-center">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 lg:gap-16 xl:gap-20">
              {categoriesWithIcon.map((categoryItem, i) => (
                <Card
                  key={i}
                  onClick={() =>
                    handleNavigateToListingPage(categoryItem, "category")
                  }
                  className="w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px] bg cursor-pointer hover:shadow-lg transition-shadow">
                  <CardContent className="flex flex-col items-center justify-center p-4 sm:p-5 md:p-6">
                    <categoryItem.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 text-primary" />
                    <span className="font-bold text-center text-sm sm:text-base">
                      {categoryItem.label}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Marques */}
      <section className="py-12  bg-[#fbfaf7]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Shop by Brand</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {brandsWithIcon.map((brandItem, i) => (
              <Card
                key={i}
                onClick={() => handleNavigateToListingPage(brandItem, "brand")}
                className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <brandItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold text-center">
                    {brandItem.label}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Produits en vedette */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Feature Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {productList && productList.length > 0
              ? productList.map((productItem, i) => (
                  <ProductCard
                    key={i}
                    product={productItem}
                    handleAddtoCart={handleAddtoCart}
                    handleGetProductDetails={() =>
                      handleGetProductDetails(productItem)
                    } // Passe la fonction
                  />
                ))
              : null}
          </div>
        </div>
      </section>

      {/* Dialogue des détails du produit */}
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

export default ShoppingHome;
