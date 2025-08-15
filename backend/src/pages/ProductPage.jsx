import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { useCart } from '@/context/CartContext';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600">Product not found.</p>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <>
      <Helmet>
        <title>{product.name} - PRP</title>
      </Helmet>
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <img
              className="w-full h-96 object-cover"
              alt={product.name}
              src={product.imageUrl || 'https://via.placeholder.com/400x400?text=No+Image'}
            />
            <div className="p-8 flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <p className="text-gray-600 mb-4 flex-1">{product.description}</p>
              <p className="text-sm text-gray-500 mb-4">Category: {product.category}</p>
              <p className="text-sm text-gray-500 mb-4">In Stock: {product.stock}</p>
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-red-600">${product.price}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toast({ title: `🚧 Wishlist isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`})}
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
              <Link to="/shop" className="mt-6 text-red-600 hover:underline">← Back to Shop</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ProductPage;
