import React, { useEffect, useState } from 'react';
import { Package, Clock, Truck, CheckCircle, XCircle, Eye } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const statusIcons = {
  'Pending': Clock,
  'Preparing': Package,
  'Out for Delivery': Truck,
  'Delivered': CheckCircle,
  'Cancelled': XCircle
};

const statusColors = {
  'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'Preparing': 'bg-blue-100 text-blue-800 border-blue-300',
  'Out for Delivery': 'bg-purple-100 text-purple-800 border-purple-300',
  'Delivered': 'bg-green-100 text-green-800 border-green-300',
  'Cancelled': 'bg-red-100 text-red-800 border-red-300'
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('https://backend-cloud-kitchen.onrender.com/api/orders/my-orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Check for status changes
      if (orders.length > 0) {
        response.data.forEach(newOrder => {
          const oldOrder = orders.find(o => o._id === newOrder._id);
          if (oldOrder && oldOrder.status !== newOrder.status) {
            toast.success(`Order #${newOrder._id.slice(-6)}: ${newOrder.status}`, {
              icon: '📦',
              duration: 5000
            });
          }
        });
      }
      
      setOrders(response.data);
    } catch (error) {
      console.error(error);
      if (loading) {
        toast.error('Failed to load orders');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Package size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">Start ordering delicious food from our menu!</p>
            <a
              href="/menu"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              Browse Menu
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const StatusIcon = statusIcons[order.status];
              return (
                <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">Order #{order._id.slice(-8)}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold border flex items-center gap-1 ${statusColors[order.status]}`}>
                          <StatusIcon size={16} />
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        Placed on {formatDate(order.createdAt)}
                      </p>
                      <p className="text-sm text-gray-600">
                        {order.items.length} item(s) • Total: <span className="font-semibold text-primary">₹{order.totalAmount}</span>
                      </p>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                      <Eye size={18} />
                      View Details
                    </button>
                  </div>

                  {/* Order Items Preview */}
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex flex-wrap gap-2">
                      {order.items.slice(0, 3).map((item, index) => (
                        <span key={index} className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                          {item.name} x{item.quantity}
                        </span>
                      ))}
                      {order.items.length > 3 && (
                        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
                          +{order.items.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Order Details</h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Status */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Order Status</p>
                    <div className={`px-4 py-3 rounded-lg font-semibold border inline-flex items-center gap-2 ${statusColors[selectedOrder.status]}`}>
                      {React.createElement(statusIcons[selectedOrder.status], { size: 20 })}
                      {selectedOrder.status}
                    </div>
                  </div>

                  {/* Order Info */}
                  <div>
                    <h3 className="font-semibold mb-2">Order Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order ID:</span>
                        <span className="font-medium">#{selectedOrder._id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">{formatDate(selectedOrder.createdAt)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment:</span>
                        <span className="font-medium">{selectedOrder.paymentMethod}</span>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div>
                    <h3 className="font-semibold mb-2">Delivery Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p className="text-sm"><span className="text-gray-600">Name:</span> <span className="font-medium">{selectedOrder.customerName}</span></p>
                      <p className="text-sm"><span className="text-gray-600">Phone:</span> <span className="font-medium">{selectedOrder.phone}</span></p>
                      <p className="text-sm"><span className="text-gray-600">Address:</span> <span className="font-medium">{selectedOrder.address}</span></p>
                      {selectedOrder.landmark && (
                        <p className="text-sm"><span className="text-gray-600">Landmark:</span> <span className="font-medium">{selectedOrder.landmark}</span></p>
                      )}
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <h3 className="font-semibold mb-2">Order Items</h3>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex justify-between bg-gray-50 p-3 rounded">
                          <span>{item.name} <span className="text-gray-600">x {item.quantity}</span></span>
                          <span className="font-semibold">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total Amount</span>
                      <span className="text-primary">₹{selectedOrder.totalAmount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
