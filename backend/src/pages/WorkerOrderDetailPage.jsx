import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const WorkerOrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`, { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then(setOrder)
      .catch(() => setOrder(null));
  }, [id]);

  if (!order) {
    return <div className="p-4">Order not found.</div>;
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow space-y-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold">Order #{order.id}</h1>
            <p className="text-sm text-gray-500">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
            {order.deliveryDate && (
              <p className="text-sm text-gray-500">
                Delivered on {new Date(order.deliveryDate).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded-full text-sm bg-gray-100 capitalize">
              {order.status}
            </span>
            <p className="text-sm text-gray-500 mt-2">
              {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
            </p>
          </div>
        </div>

        <div className="border-t pt-4 grid gap-1">
          <h2 className="font-semibold mb-2">Customer</h2>
          <p className="text-sm text-gray-700">{order.firstName} {order.lastName}</p>
          <p className="text-sm text-gray-700">{order.email}</p>
          <p className="text-sm text-gray-700">{order.address}</p>
          <p className="text-sm text-gray-700">
            {order.city}, {order.postalCode}, {order.country}
          </p>
        </div>

        <div className="border-t pt-4">
          <h2 className="font-semibold mb-4">Items</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-gray-50 rounded-md p-4">
                <div className="flex items-center space-x-4">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-medium">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-end border-t pt-4 mt-6">
            <p className="font-semibold text-lg">
              Total: ${Number(order.total).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerOrderDetailPage;

