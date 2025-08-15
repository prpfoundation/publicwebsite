import React, { useEffect, useState } from 'react';
import OrderList from '@/components/orders/OrderList';

const UserOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('/api/user/orders', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : []))
      .then(setOrders)
      .catch(() => setOrders([]));
  }, []);

  const completed = orders.filter((o) => o.status === 'completed' || o.status === 'delivered');
  const current = orders.filter((o) => o.status !== 'completed' && o.status !== 'delivered');

  return (
    <div className="p-4 space-y-8">
      <section>
        <h2 className="text-xl font-semibold mb-2">Current Orders</h2>
        <OrderList orders={current} />
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Order History</h2>
        <OrderList orders={completed} />
      </section>
    </div>
  );
};

export default UserOrdersPage;

