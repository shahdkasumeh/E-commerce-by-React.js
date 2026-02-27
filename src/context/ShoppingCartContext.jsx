import { Children, createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ShoppingCartContext = createContext({});

const initialCarItems = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];
export const ShoppingCartContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(initialCarItems);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <ShoppingCartContext.Provider value={{ cartItems, setCartItems }}>
      {children}
    </ShoppingCartContext.Provider>
  );
};
