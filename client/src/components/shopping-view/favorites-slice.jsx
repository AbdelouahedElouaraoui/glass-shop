/** @format */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorites: [], // Liste des produits favoris
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      console.log("✅ Action addFavorite reçue :", action.payload);
      const product = action.payload;
      console.log("🛒 Liste des favoris avant ajout :", state.favorites);
      if (!state.favorites.some((fav) => fav._id === product._id)) {
        state.favorites.push(product);
        console.log("🛒 Produit ajouté aux favoris :", state.favorites);
      }
    },
    removeFavorite: (state, action) => {
      console.log("❌ Suppression des favoris :", action.payload);
      state.favorites = state.favorites.filter(
        (fav) => fav._id !== action.payload
      );
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
