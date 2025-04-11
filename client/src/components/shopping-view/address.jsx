/** @format */
import { useEffect, useState } from "react";
import CommonForm from "../common/form";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { addressFormControls } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewAddress,
  deleteAddress,
  editaAddress,
  fetchAllAddresses,
} from "@/store/shop/address-slice";
import AddressCard from "./address-card";
import { useToast } from "../ui/use-toast";
import { Button } from "../ui/button";

const initialAddressFormData = {
  address: "",
  city: "",
  phone: "",
  pincode: "",
  notes: "",
};

function Address({ setCurrentSelectedAddress, selectedId }) {
  const [formData, setFormData] = useState(initialAddressFormData);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false); // État pour contrôler la visibilité du formulaire
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { addressList } = useSelector((state) => state.shopAddress);
  const { toast } = useToast();

  // Fonction pour gérer l'ajout ou la modification d'une adresse
  const handleManageAddress = (event) => {
    event.preventDefault();

    if (addressList.length >= 3 && currentEditedId === null) {
      setFormData(initialAddressFormData);
      toast({
        title: "You can add max 3 addresses",
        variant: "destructive",
      });
      return;
    }

    currentEditedId !== null
      ? dispatch(
          editaAddress({
            userId: user?.id,
            addressId: currentEditedId,
            formData,
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllAddresses(user?.id));
            setCurrentEditedId(null);
            setFormData(initialAddressFormData);
            setIsFormVisible(false); // Masquer le formulaire après la modification
            toast({
              title: "Address updated successfully",
            });
          }
        })
      : dispatch(
          addNewAddress({
            ...formData,
            userId: user?.id,
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllAddresses(user?.id));
            setFormData(initialAddressFormData);
            setIsFormVisible(false); // Masquer le formulaire après l'ajout
            toast({
              title: "Address added successfully",
            });
          }
        });
  };

  // Fonction pour supprimer une adresse
  const handleDeleteAddress = (getCurrentAddress) => {
    dispatch(
      deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id));
        toast({
          title: "Address deleted successfully",
        });
      }
    });
  };

  // Fonction pour éditer une adresse
  const handleEditAddress = (getCurrentAddress) => {
    setCurrentEditedId(getCurrentAddress?._id);
    setFormData({
      ...formData,
      address: getCurrentAddress?.address,
      city: getCurrentAddress?.city,
      phone: getCurrentAddress?.phone,
      pincode: getCurrentAddress?.pincode,
      notes: getCurrentAddress?.notes,
    });
    setIsFormVisible(true); // Afficher le formulaire en mode édition
  };

  // Fonction pour vérifier si le formulaire est valide
  const isFormValid = () => {
    return Object.keys(formData)
      .map((key) => formData[key].trim() !== "")
      .every((item) => item);
  };

  // Charger les adresses au montage du composant
  useEffect(() => {
    dispatch(fetchAllAddresses(user?.id));
  }, [dispatch]);

  return (
    <Card className="bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Liste des adresses */}
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4">Your Addresses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addressList && addressList.length > 0 ? (
            addressList.map((singleAddressItem, i) => (
              <AddressCard
                key={i}
                selectedId={selectedId}
                handleDeleteAddress={handleDeleteAddress}
                addressInfo={singleAddressItem}
                handleEditAddress={handleEditAddress}
                setCurrentSelectedAddress={setCurrentSelectedAddress}
              />
            ))
          ) : (
            <p className="text-gray-500">
              No addresses found. Add a new address below.
            </p>
          )}
        </div>
      </div>

      {/* Bouton "Add New Address" */}
      {!isFormVisible && (
        <div className="p-6 border-t">
          <Button
            className="w-full  text-white "
            onClick={() => setIsFormVisible(true)} // Afficher le formulaire
          >
            Add New Address
          </Button>
        </div>
      )}

      {/* Formulaire d'ajout/édition d'adresse */}
      {isFormVisible && (
        <div className="bg-gray-50 p-6 border-t">
          <CardHeader className="p-0 mb-4">
            <CardTitle className="text-lg font-semibold">
              {currentEditedId !== null ? "Edit Address" : "Add New Address"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <form onSubmit={handleManageAddress}>
              <CommonForm
                formControls={addressFormControls}
                formData={formData}
                setFormData={setFormData}
                className="space-y-4"
              />
              <div className="flex gap-3 mt-4">
                <Button
                  type="button"
                  className="flex-1 text-white"
                  onClick={() => {
                    setIsFormVisible(false); // Masquer le formulaire
                    setFormData(initialAddressFormData); // Réinitialiser le formulaire
                    setCurrentEditedId(null); // Réinitialiser l'ID en mode édition
                  }}>
                  Cancel
                </Button>
                <Button
                  type="submit" // Le bouton "Save" agit comme un bouton de soumission
                  className="flex-1  text-white "
                  disabled={!isFormValid()}>
                  {currentEditedId !== null ? "Save Changes" : "Save"}
                </Button>
              </div>
            </form>
          </CardContent>
        </div>
      )}
    </Card>
  );
}

export default Address;
