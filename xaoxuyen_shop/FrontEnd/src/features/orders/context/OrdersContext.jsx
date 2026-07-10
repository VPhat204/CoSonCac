import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ordersService } from '../services/orders.service';

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const history = await ordersService.getOrderHistory();
      setOrders(history);
    } catch (err) {
      console.error('Không thể lấy lịch sử đơn hàng:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const cancelOrder = useCallback(async (orderId, reason) => {
    const response = await ordersService.cancelOrder(orderId, reason);
    
    // Update local state
    setOrders(prevOrders => prevOrders.map(order => {
      if (order.id === orderId) {
        return { 
          ...order, 
          order_status: 'cancelled',
          note: order.note ? `${order.note} | Lý do hủy: ${reason}` : `Lý do hủy: ${reason}`
        };
      }
      return order;
    }));

    return response;
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <OrdersContext.Provider value={{
      orders,
      loading,
      fetchOrders,
      cancelOrder
    }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}
