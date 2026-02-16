import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pizza, Beef, Coffee, Package } from 'lucide-react';
import { getProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

const categories = [
  { name: 'Pizza', icon: Pizza, color: 'bg-red-100 text-red-600' },
  { name: 'Burger', icon: Beef, color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Drinks', icon: Coffee, color: 'bg-blue-100 text-blue-600' },
  { name: 'Combos', icon: Package, color: 'bg-green-100 text-green-600' }
];

const Home = () => {
  const [popularProducts, setPopularProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPopularProducts();
  }, []);

  const fetchPopularProducts = async () => {
    try {
      const response = await getProducts();
      // Get first 6 available products
      const popular = response.data
        .filter(p => p.available)
        .slice(0, 6);
      setPopularProducts(popular);
    } catch (error) {
      toast.error('Failed to load products');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-red-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Delicious Food Delivered to Your Door
          </h1>
          <p className="text-xl mb-8">
            Fresh, Hot & Tasty meals from our kitchen to your home
          </p>
          <Link
            to="/menu"
            className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Order Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.name}
                  to={`/menu?category=${category.name}`}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition text-center"
                >
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon size={32} />
                  </div>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Popular Items</h2>
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : popularProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600">No products available</p>
          )}
          <div className="text-center mt-8">
            <Link
              to="/menu"
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-red-600 transition"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                🍕
              </div>
              <h3 className="text-xl font-semibold mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600">We use only the freshest ingredients in all our dishes</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                🚚
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery right to your doorstep</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                💰
              </div>
              <h3 className="text-xl font-semibold mb-2">Cash on Delivery</h3>
              <p className="text-gray-600">Pay when you receive your order - safe and convenient</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
