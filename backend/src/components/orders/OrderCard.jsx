import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderCard = ({ order, detailPath = '/my-orders' }) => {
  const navigate = useNavigate();
  const firstItem = order.items && order.items[0];

  return (
    <div
      className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer overflow-hidden"
      onClick={() => navigate(`${detailPath}/${order.id}`)}
    >
      <div className="flex">
        {firstItem && firstItem.imageUrl && (
          <img
            src={firstItem.imageUrl}
            alt={firstItem.name}
            className="w-24 h-24 object-cover"
          />
        )}
        <div className="flex-1 p-4 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold">Order #{order.id}</h3>
            <span className="text-sm text-gray-500">
              {new Date(order.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-sm text-gray-700">
            {firstItem ? firstItem.name : `${order.items?.length || 0} items`}
          </p>
          <p className="text-sm text-gray-500">
            Payment: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
          </p>
          <div className="flex justify-between items-center pt-1">
            <span className="text-xs font-medium capitalize bg-gray-100 px-2 py-1 rounded">
              {order.status}
            </span>
            <span className="font-semibold">${Number(order.total).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;

