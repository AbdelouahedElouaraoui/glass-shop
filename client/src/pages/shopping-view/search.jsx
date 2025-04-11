/** @format */
import { CiSearch } from "react-icons/ci";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import spinningLoader from "../../assets/loaderBlack.svg";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import ProductDetailsDialog from "@/components/shopping-view/product-details";

const Search = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [showList, setShowList] = useState(false);
  const [searching, setSearching] = useState(false);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const allProducts = productList;

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filterParams: {}, sortParams: "" }));
  }, [dispatch]);

  useEffect(() => {
    if (location.pathname !== "/products") {
      setSearch("");
      setShowList(false);
    }
  }, [location]);

  useEffect(() => {
    if (search.trim()) {
      setSearching(true);
      const delayDebounce = setTimeout(() => {
        const results = allProducts.filter((product) =>
          product?.title?.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredData(results);
        setSearching(false);
      }, 500);

      return () => clearTimeout(delayDebounce);
    } else {
      setFilteredData([]);
      setShowList(false);
    }
  }, [search, allProducts]);

  const handleChange = (e) => {
    setSearch(e.target.value);
    setShowList(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setShowList(false);
    }
  };

  const handleProductClick = (productId) => {
    dispatch(fetchProductDetails(productId));
    setOpenDetailsDialog(true);
    setShowList(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Barre de recherche */}
      <form
        onSubmit={handleSubmit}
        className={`flex items-center bg-black/[0.075] px-5 ${
          search && showList ? "rounded-t-md" : "rounded-full"
        } text-sm transition w-full max-w-xl`}>
        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Search Glasses..."
          className="w-full bg-transparent focus:outline-none py-3 px-4 text-gray-800 placeholder-gray-500"
        />
        <button type="submit" className="text-gray-600 hover:text-black">
          <CiSearch className="text-2xl" />
        </button>
      </form>

      {/* Liste des résultats */}
      {showList && search && (
        <ul className="absolute bg-white w-full border border-gray-300 rounded-sm shadow-lg max-h-72 overflow-auto z-10">
          {searching ? (
            <li className="h-12 flex items-center justify-center">
              <img src={spinningLoader} alt="Searching..." className="h-6" />
            </li>
          ) : filteredData.length > 0 ? (
            filteredData.map((product) => (
              <li
                key={product._id}
                className="flex items-center gap-4 p-4 border-b border-gray-200 cursor-pointer hover:bg-black/5 transition-all"
                onClick={() => handleProductClick(product._id)}>
                <div className="bg-black/[0.075] h-14 w-14 rounded-md flex items-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="object-cover w-full h-full rounded-md"
                  />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-lg font-semibold">{product.title}</h2>
                  <div className="flex flex-col text-sm">
                    <span className="font-medium text-gray-700">
                      ₹{product.salePrice}
                    </span>
                    <span className="text-xs line-through text-gray-600">
                      ₹ {product.price}
                    </span>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="h-12 flex items-center justify-center text-gray-500 italic">
              No items found
            </li>
          )}
        </ul>
      )}

      {/* Modal des détails du produit */}
      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
};

export default Search;
