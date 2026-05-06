import { configureStore } from "@reduxjs/toolkit";

import { persistReducer, persistStore } from "redux-persist";
import rootReducer from "./rootReducer";
import createWebStorage from "redux-persist/es/storage/createWebStorage";



const createNoopStorage = () => {
  return {
    getItem(_key) {
      return Promise.resolve(null);
    },
    setItem(_key, value) {
      return Promise.resolve(value);
    },
    removeItem(_key) {
      return Promise.resolve();
    },
  };
};

// Use localStorage in browser, Noop in SSR
const storage =
   window.localStorage!==undefined
    ? createWebStorage('local')
    : createNoopStorage();


const persistConfig = {
  key: "cart",
  storage,
};
const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

export const store = configureStore({
  reducer: {
    cartData: persistedReducer,
  },
});

export const persistor = persistStore(store);