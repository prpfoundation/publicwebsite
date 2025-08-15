import React from 'react';
import OrderCard from './OrderCard';

const OrderList = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return <p className="text-gray-600">No orders found.</p>;
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrderList;

