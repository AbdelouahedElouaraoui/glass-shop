/** @format */

import { filterOptions } from "@/config";
import { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { AiOutlineClose } from "react-icons/ai"; // Import de l'icône de fermeture

const FilterHeading = ({ text }) => <h2 className="text-xl mb-4">{text}</h2>;

function ProductFilter({
  filters,
  handleFilter,
  isFilterOpen,
  setIsFilterOpen,
}) {
  return (
    <>
      {/* Overlay for background transparency */}
      {isFilterOpen && (
        <div
          className="fixed inset-0  z-20"
          onClick={() => setIsFilterOpen(false)}
        />
      )}
      <aside
        className={`fixed top-0 left-0 h-screen z-30 flex flex-col w-80 p-3 gap-3 overflow-auto bg-white shadow-md backdrop-blur-[15px] border border-white/30 transition-all ease-in-out duration-3000 ${
          isFilterOpen ? "left-0" : "-left-96"
        }`}>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Filter Products</h1>
          <AiOutlineClose
            className="text-xl cursor-pointer"
            onClick={() => setIsFilterOpen(false)}
          />
        </div>
        <button
          className="py-0.5 px-2 w-16 text-center bg-black/[0.2] text-sm font-semibold shadow-sm rounded-md hover:bg-gray-800 hover:text-white transition-colors"
          onClick={() => setFilters({})} // Clear filters logic
        >
          Clear
        </button>
        <div className="space-y-4">
          {Object.keys(filterOptions).map((keyItem) => (
            <Fragment key={keyItem}>
              <section className="py-3">
                <FilterHeading text={keyItem} />
                <div className="flex flex-col gap-2">
                  {filterOptions[keyItem].map((option) => (
                    <Label
                      key={option.id}
                      className="flex font-medium items-center gap-2">
                      <Checkbox
                        checked={
                          filters &&
                          Object.keys(filters).length > 0 &&
                          filters[keyItem] &&
                          filters[keyItem].indexOf(option.id) > -1
                        }
                        onCheckedChange={() => handleFilter(keyItem, option.id)}
                      />
                      {option.label}
                    </Label>
                  ))}
                </div>
              </section>
              <Separator />
            </Fragment>
          ))}
        </div>
      </aside>
    </>
  );
}

export default ProductFilter;
