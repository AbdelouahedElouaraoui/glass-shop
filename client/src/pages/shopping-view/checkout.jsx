/** @format */
import Address from "@/components/shopping-view/address";
import img from "../../assets/bannerHero.jpg";
import { useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

function ShoppingCheckout() {
  const { toast } = useToast();
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);

  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false);

  // Calcul du montant total du panier
  const totalCartAmount =
    cartItems?.items?.reduce(
      (sum, item) => sum + (item.salePrice || item.price) * item.quantity,
      0
    ) || 0;

  const handleWhatsAppOrder = () => {
    if (!cartItems?.items?.length) {
      toast({
        title: "Votre panier est vide",
        description: "Ajoutez des articles pour continuer.",
        variant: "destructive",
      });
      return;
    }

    if (!currentSelectedAddress) {
      toast({
        title: "Adresse manquante",
        description: "Veuillez sélectionner une adresse pour continuer.",
        variant: "destructive",
      });
      return;
    }

    const orderDetails = cartItems.items
      .map(
        (item) =>
          `Produit: ${item.title}\nPrix: ${
            item.salePrice || item.price
          }\nQuantité: ${item.quantity}`
      )
      .join("\n");

    const message = encodeURIComponent(
      `Bonjour, voici ma commande :\n\n${orderDetails}\n\nAdresse : ${currentSelectedAddress.address}, ${currentSelectedAddress.city}, ${currentSelectedAddress.pincode}\nTéléphone : ${currentSelectedAddress.phone}`
    );

    window.open(`https://wa.me/+212652707885?text=${message}`, "_blank");
  };

  return (
    <div className="container flex flex-col min-h-screen bg-[#fbfaf7] mt-12">
      {/* Bannière hero */}
      <div className=" relative h-48 md:h-64 lg:h-80 w-[97%]  mx-auto  ">
        <img
          src={img}
          alt="Passer commande"
          className="h-full w-full object-cover rounded-lg "
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white px-4 text-center">
            Finalisez votre commande
          </h1>
        </div>
      </div>

      {/* Contenu principal */}
      <main className="flex-1 container mx-auto px-4 sm:px-6 py-6 md:py-8 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 ">
          {/* Section Adresse */}
          <section className="bg-white rounded-xl shadow-sm p-5 md:p-6">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">
              <span className="text-primary">1.</span> Adresse de livraison
            </h2>
            <Address
              selectedId={currentSelectedAddress}
              setCurrentSelectedAddress={setCurrentSelectedAddress}
            />
          </section>

          {/* Section Panier */}
          <section className="bg-white rounded-xl shadow-sm p-5 md:p-6">
            <h2 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">
              <span className="text-primary">2.</span> Récapitulatif
            </h2>

            {cartItems?.items?.length > 0 ? (
              <div className="space-y-4">
                {cartItems.items.map((item, index) => (
                  <UserCartItemsContent
                    key={`${item.id}-${index}`}
                    cartItem={item}
                  />
                ))}

                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between text-lg font-medium">
                    <span>Total</span>
                    <span>${totalCartAmount.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full mt-6 bg-[#25D366] hover:bg-[#128C7E] h-12 text-white font-medium"
                  disabled={isPaymentStart}>
                  Confirmer la commande via WhatsApp
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Votre panier est vide</p>
                <Button variant="link" className="mt-2 text-primary">
                  Continuer vos achats
                </Button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default ShoppingCheckout;
