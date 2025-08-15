import React, { useEffect, useState } from 'react';
import OrderCard from '@/components/orders/OrderCard';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('/api/admin/orders', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : []))
      .then(setOrders)
      .catch(() => setOrders([]));
  }, []);

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Order Management</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} detailPath="/orders" />
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

