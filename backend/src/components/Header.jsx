import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as Avatar from '@radix-ui/react-avatar';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import Logo from './Logo';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Media', href: '/media' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Logo className="w-32 h-16" />
            <span className="sr-only">PRP</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-red-600 ${
                  isActive(item.href) ? 'text-red-600' : 'text-gray-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/shop">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Shop</span>
              </Button>
            </Link>
            <Link to="/donate">
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                Donate Now
              </Button>
            </Link>
            {user ? (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <Avatar.Root className="w-8 h-8 rounded-full overflow-hidden cursor-pointer">
                    {user.avatarUrl && <Avatar.Image src={user.avatarUrl} alt={user.fullName} className="w-full h-full object-cover" />}
                    <Avatar.Fallback className="w-full h-full flex items-center justify-center bg-gray-200 text-sm">
                      {user.fullName ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : '?'}
                    </Avatar.Fallback>
                  </Avatar.Root>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content className="bg-white rounded shadow-md p-2">
                  <DropdownMenu.Item asChild>
                    <Link to="/dashboard" className="block px-2 py-1 text-sm">Dashboard</Link>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item asChild>
                    <Link to="/profile" className="block px-2 py-1 text-sm">Profile</Link>
                  </DropdownMenu.Item>
                  {user.role === 'admin' && (
                    <DropdownMenu.Item asChild>
                      <Link to="/admin" className="block px-2 py-1 text-sm">Admin Panel</Link>
                    </DropdownMenu.Item>
                  )}
                  {user.role === 'worker' && (
                    <DropdownMenu.Item asChild>
                      <Link to="/orders" className="block px-2 py-1 text-sm">Worker Queue</Link>
                    </DropdownMenu.Item>
                  )}
                  {user.role === 'user' && (
                    <DropdownMenu.Item asChild>
                      <Link to="/my-orders" className="block px-2 py-1 text-sm">My Orders</Link>
                    </DropdownMenu.Item>
                  )}
                  <DropdownMenu.Item onSelect={logout} className="px-2 py-1 text-sm cursor-pointer">
                    Sign out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            ) : (
              <>
                <Link to="/login">
                  <Button size="sm">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" variant="outline">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-red-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-gray-200"
          >
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors hover:text-red-600 ${
                    isActive(item.href) ? 'text-red-600' : 'text-gray-700'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Link to="/shop" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full flex items-center justify-center space-x-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Shop</span>
                  </Button>
                </Link>
                <Link to="/donate" onClick={() => setIsMenuOpen(false)}>
                  <Button size="sm" className="w-full bg-red-600 hover:bg-red-700">
                    Donate Now
                  </Button>
                </Link>
                {user ? (
                  <>
                    <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                      <Button size="sm" className="w-full">Dashboard</Button>
                    </Link>
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                      <Button size="sm" className="w-full">Profile</Button>
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
                        <Button size="sm" className="w-full">Admin Panel</Button>
                      </Link>
                    )}
                    {user.role === 'worker' && (
                      <Link to="/orders" onClick={() => setIsMenuOpen(false)}>
                        <Button size="sm" className="w-full">Worker Queue</Button>
                      </Link>
                    )}
                    {user.role === 'user' && (
                      <Link to="/my-orders" onClick={() => setIsMenuOpen(false)}>
                        <Button size="sm" className="w-full">My Orders</Button>
                      </Link>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full">
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <Button size="sm" className="w-full">Login</Button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <Button size="sm" variant="outline" className="w-full">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;