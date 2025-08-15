import React, { useEffect, useState } from 'react';

const AdminPanel = () => {
  const [stats, setStats] = useState({ totalOrders: 0, totalDonations: 0 });

  useEffect(() => {
    fetch('/api/admin/stats', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : { totalOrders: 0, totalDonations: 0 }))
      .then(setStats)
      .catch(() => setStats({ totalOrders: 0, totalDonations: 0 }));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="p-4 border rounded">
          <h2 className="font-semibold">Total Orders</h2>
          <p>{stats.totalOrders}</p>
        </div>
        <div className="p-4 border rounded">
          <h2 className="font-semibold">Total Donations</h2>
          <p>{stats.totalDonations}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
