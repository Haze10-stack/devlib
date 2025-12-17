import React, { useState, useEffect } from 'react';
import { RefreshCw, Package } from 'lucide-react';
import { Tabs, TabsPanels, TabsTrigger, TabsContent, TabsTriggerList } from "../retroui/Tab";
import { Card, CardContent, CardHeader, CardTitle } from '../retroui/card';
import { Button } from '../retroui/Button';
import { Badge } from '../retroui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../retroui/select';
import { Alert, AlertDescription } from '../retroui/alert';
import { Loader } from '../retroui/loader';
import { Analytics } from './Analytics';
import {ProductManager} from './ProductManager';
import { orderService } from '../../services/orderService';
import { toast } from 'sonner';
import { getImageUrl } from '../../utils/helpers';

export const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (activeTab === 2) {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      setOrdersError(null);
      const data = await orderService.getSellerOrders();
      setOrders(data);
    } catch (err) {
      setOrdersError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated successfully');
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      placed: 'bg-green-500 text-white',
      cancelled: 'bg-red-500 text-white',
    };
    return colors[status] || 'bg-gray-500 text-white';
  };

  const renderOrdersContent = () => {
    if (ordersLoading) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader />
        </div>
      );
    }

    if (ordersError) {
      return (
        <Alert variant="destructive">
          <AlertDescription>{ordersError}</AlertDescription>
        </Alert>
      );
    }

    if (orders.length === 0) {
      return (
        <Card className="text-center">
          <CardContent className="p-12">
            <Package className="h-24 w-24 mx-auto mb-4 text-gray-400" />
            <h3 className="text-2xl font-black mb-2">No orders yet</h3>
            <p className="text-gray-600 font-medium">Orders will appear here when customers buy your products.</p>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="space-y-4">
        {orders.map((order) => (
          <Card key={order._id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </CardTitle>
                  <p className="text-sm text-gray-600 font-bold mt-1">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <Badge className={`${getStatusColor(order.status)} border-2 border-black`}>
                  {order.status.toUpperCase()}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Customer Info */}
              <div className="p-3 bg-gray-50 rounded border-2 border-black">
                <h4 className="font-black text-sm mb-1">CUSTOMER</h4>
                <p className="font-bold">{order.customerID?.name}</p>
                <p className="text-sm text-gray-600 font-medium">{order.customerID?.email}</p>
              </div>

              {/* Products */}
              <div>
                <h4 className="font-black text-sm mb-2">PRODUCTS</h4>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-2 bg-gray-50 rounded border-2 border-black"
                    >
                      <img
                        src={getImageUrl(item.productID?.imageURL)}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded border-2 border-black"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold truncate">{item.name}</p>
                        {item.variant && (
                          <p className="text-sm text-gray-600 font-medium">{item.variant}</p>
                        )}
                        <p className="text-sm font-bold">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-black">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Amount */}
              <div className="flex justify-between items-center pt-3 border-t-4 border-black">
                <span className="text-lg font-black">Total Amount:</span>
                <span className="text-2xl font-black text-green-600">₹{order.totalAmount}</span>
              </div>

              {/* Status Update */}
              {order.status !== 'cancelled' && (
                <div className="pt-3 border-t-4 border-black">
                  <div className="flex items-center gap-3">
                    <span className="font-black">Update Status:</span>
                    <Select
                      value={order.status}
                      onValueChange={(value) => handleStatusUpdate(order._id, value)}
                    >
                      <SelectTrigger className="w-[200px] font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="placed">Placed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen relative">
      {/* Subtle texture for seller dashboard */}
      <div 
        className="fixed inset-0 bg-orange-100 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px),
            radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px, 30px 30px',
          backgroundPosition: '0 0, 15px 15px'
        }}
      />
      
      <div 
        className="fixed inset-0 opacity-10 -z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="relative space-y-6 p-6">
        <h1 className="text-4xl font-black">Seller Dashboard</h1>

        <Tabs selectedIndex={activeTab} onChange={setActiveTab} className="w-full">
          <TabsTriggerList className="grid w-full grid-cols-3">
            <TabsTrigger className="font-black">
              Analytics
            </TabsTrigger>
            <TabsTrigger className="font-black">
              Products
            </TabsTrigger>
            <TabsTrigger className="font-black">
              Orders
            </TabsTrigger>
          </TabsTriggerList>

          <TabsContent className="mt-6">
            <Analytics />
          </TabsContent>

          <TabsContent className="mt-6">
            <ProductManager />
          </TabsContent>

          <TabsContent className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black">Orders</h2>
                <Button variant="outline" onClick={fetchOrders}>
                  <RefreshCw className="h-5 w-5 mr-2" />
                  Refresh
                </Button>
              </div>
              {renderOrdersContent()}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};