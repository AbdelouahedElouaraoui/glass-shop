/** @format */

import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";

function ShoppingLayout() {
  return (
    <div className="flex flex-col  bg-[#fbfaf7] overflow-hidden">
      {/* common header */}
      <ShoppingHeader />
      <main className="flex mt-20 flex-col w-full">
        <Outlet />
      </main>
    </div>
  );
}

export default ShoppingLayout;
