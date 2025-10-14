'use client';

import { createContext, useEffect, useState, ReactNode , Dispatch ,SetStateAction } from "react";
import getUserCart from "@/CartActions/getUserCart.action";

interface CartContextType  {
  numberOfCartItem: number;
  setnumberOfCartItem: Dispatch<SetStateAction<number>>;
};

interface CartContextProviderProps {
  children: ReactNode;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function getLoggedUser() {
    try {
      const res = await getUserCart();

      if (res.status === "success" && Array.isArray(res.data?.products)) {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setnumberOfCartItem(sum);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getLoggedUser();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
