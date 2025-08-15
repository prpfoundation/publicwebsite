import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import OrderList from '@/components/orders/OrderList';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const DashboardPage = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;
    let url = '';
    if (user.role === 'admin') url = '/api/admin/summary';
    if (user.role === 'worker') url = '/api/worker/orders';
    if (user.role === 'user') url = '/api/user/orders';
    fetch(url, { credentials: 'include' })
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return null;

  if (loading) {
    return <div className="p-4 space-y-2"><div className="h-6 bg-gray-200 animate-pulse" /><div className="h-6 bg-gray-200 animate-pulse" /></div>;
  }

  if (user.role === 'admin') {
    return (
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow">Users: {data.users}</div>
          <div className="p-4 bg-white rounded shadow">Orders: {data.orders}</div>
          <div className="p-4 bg-white rounded shadow">Pending: {data.pending}</div>
        </div>
        <Button onClick={() => navigate('/admin')}>Go to Admin Panel</Button>
      </div>
    );
  }

  if (user.role === 'worker') {
    return (
      <div className="p-4 space-y-4">
        <h2 className="text-lg font-semibold">Assigned Orders</h2>
        <OrderList orders={data.assigned} />
        <h2 className="text-lg font-semibold pt-4">Unassigned Orders</h2>
        <div className="space-y-2">
          {data.unassigned.map((o) => (
            <div key={o.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
              <span>Order #{o.id}</span>
              <Button
                size="sm"
                onClick={async () => {
                  const res = await fetch(`/api/worker/orders/${o.id}/assign`, { method: 'POST', credentials: 'include' });
                  if (res.ok) {
                    setData((d) => ({
                      assigned: [...d.assigned, { ...o, status: 'processing' }],
                      unassigned: d.unassigned.filter((u) => u.id !== o.id),
                    }));
                    toast({ description: 'Order assigned' });
                  } else {
                    toast({ description: 'Could not assign', variant: 'destructive' });
                  }
                }}
              >Assign to me</Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // user role
  return (
    <div className="p-4 space-y-2">
      <h2 className="text-lg font-semibold mb-4">My Orders</h2>
      {data.map((o) => (
        <div key={o.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
          <span>Order #{o.id} - {o.status}</span>
          {o.status === 'pending' && (
            <Button
              size="sm"
              onClick={async () => {
                const res = await fetch(`/api/user/orders/${o.id}/cancel`, { method: 'POST', credentials: 'include' });
                if (res.ok) {
                  setData((list) => list.map((ord) => ord.id === o.id ? { ...ord, status: 'canceled' } : ord));
                  toast({ description: 'Order canceled' });
                } else {
                  toast({ description: 'Could not cancel', variant: 'destructive' });
                }
              }}
            >Cancel</Button>
          )}
        </div>
      ))}
    </div>
  );
};

export default DashboardPage;
