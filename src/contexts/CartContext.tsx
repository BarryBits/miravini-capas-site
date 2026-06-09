"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

type CartItem = {
  id: string;
  nome: string;
  preco: string;
  quantidade: number;
};

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantidade'>) => void;
  removeFromCart: (id: string) => void;
  cartCount: number;
  cartTotal: string;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (item: Omit<CartItem, 'quantidade'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        return prevItems.map(i => i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i);
      }
      return [...prevItems, { ...item, quantidade: 1 }];
    });
    // Abre o carrinho automaticamente ao adicionar um produto
    openCart(); 
  };

  const removeFromCart = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantidade, 0);

  // Calcula o total em R$
  const cartTotal = cartItems.reduce((acc, item) => {
    const precoNumerico = parseFloat(item.preco.replace('.', '').replace(',', '.'));
    return acc + (precoNumerico * item.quantidade);
  }, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <CartContext.Provider value={{ 
      cartItems, addToCart, removeFromCart, cartCount, cartTotal, isCartOpen, openCart, closeCart 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart deve ser usado dentro de um CartProvider");
  return context;
};