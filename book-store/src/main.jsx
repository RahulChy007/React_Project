import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BookProvider } from "./context/BookContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { WishlistProvider } from "./context/WishlistContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BookProvider>
      <CartProvider>
        <ToastProvider>
          <WishlistProvider>
            <App/>
          </WishlistProvider>
        </ToastProvider>
      </CartProvider>
    </BookProvider>
  </React.StrictMode>
);
