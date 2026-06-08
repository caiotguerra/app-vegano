import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext({});

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [restaurantId, setRestaurantId] = useState(null);

  const addItem = (item, restId) => {
    // If adding item from a different restaurant, clear cart first
    if (restaurantId !== null && restaurantId !== restId) {
      setCartItems([{ ...item, quantity: 1 }]);
      setRestaurantId(restId);
    } else {
      setRestaurantId(restId);
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((i) => i.id === item.id);
        if (existingItem) {
          return prevItems.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [...prevItems, { ...item, quantity: 1 }];
      });
    }
  };

  const removeItem = (itemId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === itemId);
      if (existingItem.quantity === 1) {
        const newItems = prevItems.filter((i) => i.id !== itemId);
        if (newItems.length === 0) setRestaurantId(null);
        return newItems;
      }
      return prevItems.map((i) =>
        i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurantId(null);
  };

  const cartTotal = cartItems.reduce((total, item) => {
    // Convert R$ 38,00 to 38.00
    const priceStr = item.price.replace('R$ ', '').replace(',', '.');
    return total + parseFloat(priceStr) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, restaurantId, addItem, removeItem, clearCart, cartTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
