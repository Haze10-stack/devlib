import React, { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import { Card, CardContent } from '../retroui/card';
import { OrderCard } from './OrderCard';
import { orderService } from '../../services/orderService';
import { Loader } from '../retroui/loader';
import { Alert, AlertDescription } from '../retroui/alert';

export const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getCustomerOrders();
      setOrders(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <BackgroundTexture color="bg-purple-200" />
        <div className="relative container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen relative">
        <BackgroundTexture color="bg-purple-200" />
        <div className="relative container mx-auto px-4 py-8">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen relative">
        <BackgroundTexture color="bg-purple-200" />
        <div className="relative container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="p-8">
              <Package className="h-24 w-24 mx-auto mb-4 text-gray-400" />
              <h2 className="text-2xl font-black mb-2">No orders yet</h2>
              <p className="text-gray-600 font-medium">
                Your order history will appear here once you make your first purchase.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <BackgroundTexture color="bg-purple-200" />
      
      <div className="relative container mx-auto px-4 py-8">
        <h1 className="text-4xl font-black mb-6">Order History</h1>
        <div className="max-w-4xl mx-auto space-y-6">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} onUpdate={fetchOrders} />
          ))}
        </div>
      </div>
    </div>
  );
};

const BackgroundTexture = ({ color }) => (
  <>
    <div 
      className={`fixed inset-0 ${color} -z-10`}
      style={{
        backgroundImage: `
          radial-gradient(circle, rgba(0,0,0,0.12) 1.5px, transparent 1.5px),
          radial-gradient(circle, rgba(0,0,0,0.12) 1.5px, transparent 1.5px)
        `,
        backgroundSize: '40px 40px, 40px 40px',
        backgroundPosition: '0 0, 20px 20px'
      }}
    />
    <div 
      className="fixed inset-0 opacity-20 -z-10"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulance type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}
    />
  </>
);