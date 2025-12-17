import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../retroui/card';
import { Button } from '../retroui/Button';
import { Alert, AlertDescription } from '../retroui/alert';
import { Input } from '../retroui/input';
import { Textarea } from '../retroui/textarea';
import { Label } from '../retroui/label';
import { CartItem } from './CartItem';
import { useCart } from '../../hooks/useCart';
import { orderService } from '../../services/orderService';
import { toast } from 'sonner';

export const Cart = () => {
  const { cart, loading, clearCart } = useCart();
  const navigate = useNavigate();
  const [clearLoading, setClearLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);

  const totalAmount = cart?.items?.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0) || 0;

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        setClearLoading(true);
        await clearCart();
      } catch (error) {
        // Error handled by context
      } finally {
        setClearLoading(false);
      }
    }
  };

  const handlePlaceOrder = async () => {
    if (!shippingAddress.trim()) {
      toast.error('Please enter shipping address');
      return;
    }

    try {
      setOrderLoading(true);
      await orderService.createOrder({
        shippingAddress: shippingAddress,
        paymentMethod: 'COD'
      });
      
      toast.success('Order placed successfully!');
      await clearCart();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen relative">
        <BackgroundTexture color="bg-blue-200" />
        <div className="relative container mx-auto px-4 py-8">
          <div className="text-center text-xl font-bold">Loading cart...</div>
        </div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen relative">
        <BackgroundTexture color="bg-blue-200" />
        <div className="relative container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="p-8">
              <ShoppingBag className="h-24 w-24 mx-auto mb-4 text-gray-400" />
              <h2 className="text-2xl font-black mb-2">Your cart is empty</h2>
              <p className="text-gray-600 font-medium mb-6">
                Add some products to get started!
              </p>
              <Button onClick={() => navigate('/')}>
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <BackgroundTexture color="bg-blue-200" />
      
      <div className="relative container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-black">Shopping Cart</h1>
          <Button
            variant="outline"
            onClick={handleClearCart}
            disabled={clearLoading}
          >
            <Trash2 className="h-5 w-5 mr-2" />
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Items ({cart.items.length})</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>

                <div className="border-t-4 border-black my-4" />

                <div className="flex justify-between font-black text-2xl">
                  <span>Total</span>
                  <span className="text-green-600">₹{totalAmount.toFixed(2)}</span>
                </div>

                {!showAddressForm ? (
                  <Button
                    className="w-full h-12 text-lg"
                    onClick={() => setShowAddressForm(true)}
                  >
                    Proceed to Place Order
                  </Button>
                ) : (
                  <div className="space-y-4 pt-4 border-t-4 border-black">
                    <div className="space-y-2">
                      <Label htmlFor="shippingAddress" className="text-lg font-black">
                        Shipping Address
                      </Label>
                      <Textarea
                        id="shippingAddress"
                        placeholder="Enter your complete delivery address"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="min-h-[100px]"
                        required
                      />
                    </div>

                    <Alert>
                      <AlertDescription className="font-medium">
                        Payment Method: Cash on Delivery (COD)
                      </AlertDescription>
                    </Alert>

                    <Button
                      className="w-full h-12 text-lg"
                      onClick={handlePlaceOrder}
                      disabled={orderLoading || !shippingAddress.trim()}
                    >
                      {orderLoading ? 'Placing Order...' : 'Place Order'}
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setShowAddressForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                )}

                {!showAddressForm && (
                  <>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate('/')}
                    >
                      Continue Shopping
                    </Button>

                    <Alert>
                      <AlertDescription className="text-sm font-medium">
                        Free shipping on orders above ₹500!
                      </AlertDescription>
                    </Alert>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable background component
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
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}
    />
  </>
);