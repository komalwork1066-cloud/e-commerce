
// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import App from "./App";
// import CartProvider from "./context/CartContext";
// import "./index.css";
// import { store } from "./store/store";
// import { Provider } from "react-redux";


// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//      <Provider store={store}>
//          

 
//     <BrowserRouter>
//       <CartProvider>
//         <App />
//       </CartProvider>
//     </BrowserRouter>
//      
// </Provider> 
//   </React.StrictMode>
// );



import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { store, persistor } from "./store/store";
import CartProvider from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <CartProvider>

        <BrowserRouter>
        <Suspense  fallback={<div>Loading...</div>} >

          <App />
        </Suspense>
        </BrowserRouter>
        </CartProvider>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);



// https://first-app-7eacc.web.app/