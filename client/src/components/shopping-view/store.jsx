/** @format */

import { configureStore } from "@reduxjs/toolkit";

import favoritesReducer from "./favorites-slice"; // Import du slice favoris

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer, // Ajout des favoris au store
  },
});
