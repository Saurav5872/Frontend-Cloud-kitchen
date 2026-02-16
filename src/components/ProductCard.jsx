import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!product.available) {
      toast.error('This item is currently out of stock');
      return;
    }

    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login', { state: { from: { pathname: '/menu' } } });
      return;
    }

    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Veg/Non-veg Badge */}
        <div className="absolute top-2 left-2">
          <div className={`w-6 h-6 border-2 flex items-center justify-center ${
            product.type === 'veg' ? 'border-green-600' : 'border-red-600'
          }`}>
            <div className={`w-3 h-3 rounded-full ${
              product.type === 'veg' ? 'bg-green-600' : 'bg-red-600'
            }`}></div>
          </div>
        </div>
        {/* Out of Stock Badge */}
        {!product.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-primary">₹{product.price}</span>
          <button
            onClick={handleAddToCart}
            disabled={!product.available}
            className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-semibold transition ${
              product.available
                ? 'bg-primary text-white hover:bg-red-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Plus size={18} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
