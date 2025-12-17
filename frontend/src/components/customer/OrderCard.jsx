import React from 'react';
import { Package, Calendar, MapPin, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../retroui/card';
import { Badge } from '../retroui/badge';
import { Button } from '../retroui/Button';
import { orderService } from '../../services/orderService';
import { toast } from 'sonner';
import { getImageUrl } from '../../utils/helpers';

export const OrderCard = ({ order, onUpdate }) => {
  const [loading, setLoading] = React.useState(false);

  const getStatusColor = (status) => {
    const colors = {
      placed: 'bg-green-500 text-white',
      cancelled: 'bg-red-500 text-white',
    };
    return colors[status] || 'bg-gray-500 text-white';
  };

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    try {
      setLoading(true);
      await orderService.cancelOrder(order._id);
      toast.success('Order cancelled successfully');
      if (onUpdate) onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    } finally {
      setLoading(false);
    }
  };

  const canCancel = order.status === 'placed';

  return (
    <Card className="mb-4">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">Order #{order._id.slice(-8).toUpperCase()}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-gray-600 font-bold">
              <Calendar className="h-4 w-4" />
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              })}
            </div>
          </div>
          <Badge className={`${getStatusColor(order.status)} border-2 border-black text-sm px-3 py-1`}>
            {order.status.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Items */}
        <div className="space-y-2 min-h-[120px]">
          <h4 className="font-black text-sm text-gray-600">ITEMS</h4>
          {order.items && order.items.map((item, index) => (
            <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 rounded border-2 border-black">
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

        {/* Shipping Address - only show if exists */}
        {order.shippingAddress && (
          <div className="border-t-4 border-black pt-4">
            <h4 className="font-black text-sm text-gray-600 mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              SHIPPING ADDRESS
            </h4>
            <p className="font-medium text-gray-700">{order.shippingAddress}</p>
          </div>
        )}

        {/* Payment Info */}
        <div className="border-t-4 border-black pt-4">
          <h4 className="font-black text-sm text-gray-600 mb-2 flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            PAYMENT
          </h4>
          <div className="flex justify-between items-center">
            <span className="font-bold">Total Amount:</span>
            <span className="text-2xl font-black text-green-600">₹{order.totalAmount}</span>
          </div>
        </div>

        {/* Actions */}
        {canCancel && (
          <div className="border-t-4 border-black pt-4">
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleCancelOrder}
              disabled={loading}
            >
              {loading ? 'Cancelling...' : 'Cancel Order'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};