import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ fullName: '', phone: '', address: '', avatarUrl: '' });
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetch('/api/profile', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => setForm((f) => ({ ...f, ...data })))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-4"><div className="h-6 bg-gray-200 animate-pulse" /></div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (password) payload.password = password;
    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setForm((f) => ({ ...f, ...data }));
      setUser((u) => ({ ...u, fullName: data.fullName, avatarUrl: data.avatarUrl }));
      toast({ description: 'Profile updated' });
    } else {
      toast({ description: 'Update failed', variant: 'destructive' });
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, avatarUrl: reader.result }));
    reader.readAsDataURL(file);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-4">
      <div className="flex flex-col items-center space-y-2">
        {form.avatarUrl && <img src={form.avatarUrl} alt="avatar" className="w-24 h-24 rounded-full object-cover" />}
        <input type="file" accept="image/*" onChange={handleFile} />
      </div>
      <input
        className="w-full border p-2 rounded"
        placeholder="Full name"
        value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Phone"
        value={form.phone || ''}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Address"
        value={form.address || ''}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <input
        type="password"
        className="w-full border p-2 rounded"
        placeholder="New password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" className="w-full">Save</Button>
    </form>
  );
};

export default ProfilePage;
