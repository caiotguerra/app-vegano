import React, { createContext, useState, useContext } from 'react';

const OrdersContext = createContext({});

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([
    {
      id: 'PED-9821',
      date: '10 Out 2026',
      restaurantName: "Vegano's Pizza",
      total: 76.50,
      status: 'Entregue',
      items: [
        { name: 'Pizza Marguerita Vegana', quantity: 1, price: 'R$ 68,00' }
      ],
      isActive: false
    }
  ]);

  const placeOrder = (restaurantName, cartItems, total) => {
    const newOrder = {
      id: `PED-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }),
      restaurantName,
      total,
      status: 'Preparando',
      items: [...cartItems],
      isActive: true,
      createdAt: new Date().toISOString()
    };
    
    setOrders(prevOrders => [newOrder, ...prevOrders]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus, isActive = true) => {
    setOrders(prevOrders => prevOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus, isActive } : order
    ));
  };

  return (
    <OrdersContext.Provider
      value={{ orders, placeOrder, updateOrderStatus }}
    >
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrdersContext);
}
