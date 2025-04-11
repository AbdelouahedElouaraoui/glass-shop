/** @format */

import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { GiRoundStar } from "react-icons/gi";

function AdminProductTile({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDelete,
}) {
  return (
    <Card
      className="flex flex-col bg-white/[0.5] rounded-lg shadow-md border-2 border-black/[0.05] overflow-hidden
      transition-transform hover:scale-[1.02] hover:shadow-lg w-full max-w-sm mx-auto">
      <div className="flex flex-col items-center justify-center bg-black/[0.075] p-5">
        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-40 object-cover rounded-lg"
        />
      </div>

      <CardContent className="p-3 flex flex-col justify-between gap-2">
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <h2 className="text-xl font-medium">{product?.title}</h2>
            <span className="flex items-center gap-1 text-yellow-500">
              <span className="text-sm">{product?.rating || "N/A"}</span>
              <GiRoundStar className="text-yellow-400 mb-1" />
              <span className="text-xs text-gray-400">Rating</span>
            </span>
          </div>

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

        {product?.details && (
          <p className="text-sm text-gray-600 mt-2">{product.details}</p>
        )}
      </CardContent>

      <CardFooter className="w-full pt-2 border-t flex justify-between items-center p-3">
        <Button
          onClick={() => {
            setOpenCreateProductsDialog(true);
            setCurrentEditedId(product?._id);
            setFormData(product);
          }}
          className="border border-[--primary-text-color] py-1.5 text-sm rounded-full px-6">
          Edit
        </Button>
        <Button
          onClick={() => handleDelete(product?._id)}
          className="py-1.5 text-sm rounded-full px-6">
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AdminProductTile;
