import { createSlice } from "@reduxjs/toolkit";



const cartSlice = createSlice({
  name: "cart",
  initialState:{
     cart: [],
     showCart: false,
  },

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const exist = state.cart.find(
        item => item.id === product.id
      );

      if (exist) {
        exist.quantity += 1;
      } else {
        state.cart.push({
          ...product,
          quantity: 1,
        });
      }
    },

    increaseQty: (state, action) => {
      const item = state.cart.find(
        item => item.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    decreaseQty: (state, action) => {
      const item = state.cart.find(
        item => item.id === action.payload
      );
      

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          state.cart = state.cart.filter(
            i => i.id !== action.payload
          );
        }
      }
    },

    removeItem: (state, action) => {
      state.cart = state.cart.filter(
        item => item.id !== action.payload
      );
    },

    setShowCart: (state, action) => {       
      state.showCart = action.payload;
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeItem,
  setShowCart,
} = cartSlice.actions;

export default cartSlice.reducer;


