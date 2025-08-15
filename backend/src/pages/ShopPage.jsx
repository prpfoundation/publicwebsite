import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { useCart } from '@/context/CartContext';

const ShopPage = () => {
  const { cart, addToCart, getCartTotal, getCartItemCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'apparel', name: 'Apparel' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'home', name: 'Home & Office' }
  ];

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => setProducts([]));
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Shop - PRP</title>
        <meta name="description" content="Shop PRP merchandise to support our mission. Every purchase helps fund legal aid and family support for the 9th May prisoners." />
      </Helmet>

      <section className="relative py-20 bg-gradient-to-r from-red-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Shop for a Cause</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">Every purchase funds our fight for justice and supports the families of political prisoners.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" />
                </div>
              </div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center"><Filter className="w-5 h-5 mr-2" />Categories</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === category.id ? 'bg-red-100 text-red-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>{category.name}</button>
                  ))}
                </div>
              </div>
              {cart.length > 0 && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center"><ShoppingCart className="w-5 h-5 mr-2" />Cart ({getCartItemCount()})</h3>
                  <div className="space-y-3 mb-4">
                    {cart.map(item => (<div key={item.id} className="flex justify-between text-sm"><span className="text-gray-600">{item.name} x{item.quantity}</span><span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span></div>))}
                  </div>
                  <div className="border-t pt-3 mb-4"><div className="flex justify-between font-semibold"><span>Total:</span><span>${getCartTotal().toFixed(2)}</span></div></div>
                  <Link to="/checkout">
                    <Button className="w-full bg-red-600 hover:bg-red-700">Checkout</Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
          <div className="lg:w-3/4">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}</h2>
              <p className="text-gray-600">Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => {
                const inStock = product.stock > 0;
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
                  >
                    <div className="relative">
                      <Link to={`/product/${product.id}`}>
                        <img
                          className="w-full h-64 object-cover"
                          alt={product.name}
                          src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
                        />
                      </Link>
                      {!inStock && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium">Out of Stock</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <Link to={`/product/${product.id}`} className="block">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                      </Link>
                      <p className="text-gray-600 mb-2">{product.description}</p>
                      <p className="text-sm text-gray-500 mb-4">In Stock: {product.stock}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-red-600">${product.price}</span>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              toast({
                                title:
                                  "🚧 Wishlist isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
                              })
                            }
                          >
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => addToCart(product)}
                            disabled={!inStock}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />Add to Cart
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {filteredProducts.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <div className="text-gray-400 mb-4"><ShoppingCart className="w-16 h-16 mx-auto" /></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      <section className="py-16 bg-gradient-to-r from-red-50 to-green-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Wear Your Support</h2>
            <p className="text-lg text-gray-700 mb-8">100% of profits from our merchandise sales go directly to funding our legal and family support programs. When you shop with us, you're not just getting quality products – you're sending a message of solidarity.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center"><div className="text-3xl font-bold text-red-600 mb-2">100%</div><div className="text-gray-600">Profits to the Cause</div></div>
              <div className="text-center"><div className="text-3xl font-bold text-blue-600 mb-2">Ethically</div><div className="text-gray-600">Sourced Materials</div></div>
              <div className="text-center"><div className="text-3xl font-bold text-red-600 mb-2">Global</div><div className="text-gray-600">Awareness</div></div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;