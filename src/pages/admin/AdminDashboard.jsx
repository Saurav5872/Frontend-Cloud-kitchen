import React, { useEffect, useState } from 'react';
import { Package, ShoppingBag, Clock } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { getProducts, getOrders, getTodayOrdersCount } from '../../utils/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    todayOrders: 0,
    pendingOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, todayRes] = await Promise.all([
        getProducts(),
        getOrders(),
        getTodayOrdersCount()
      ]);

      const pendingCount = ordersRes.data.filter(
        order => order.status === 'Pending'
      ).length;

      setStats({
        totalProducts: productsRes.data.length,
        todayOrders: todayRes.data.count,
        pendingOrders: pendingCount
      });
    } catch (error) {
      console.error(error);
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      title: 'Orders Today',
      value: stats.todayOrders,
      icon: ShoppingBag,
      color: 'bg-green-500'
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {statCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium mb-1">
                        {card.title}
                      </p>
                      <p className="text-3xl font-bold text-gray-800">
                        {card.value}
                      </p>
                    </div>
                    <div className={`${card.color} text-white p-4 rounded-full`}>
                      <Icon size={32} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/admin/products"
              className="block p-4 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition text-center font-semibold"
            >
              Manage Products
            </a>
            <a
              href="/admin/orders"
              className="block p-4 border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition text-center font-semibold"
            >
              View Orders
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
