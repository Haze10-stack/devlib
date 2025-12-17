import React from 'react';
import { Trash2 } from 'lucide-react';
import { Card, CardContent } from '../retroui/card';
import { Button } from '../retroui/Button';
import { Badge } from '../retroui/badge';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../../hooks/useCart';
import { getImageUrl } from '../../utils/constants';

export const CartItem = ({ item }) => {
  const { updateCartItem, removeFromCart } = useCart();
  const [loading, setLoading] = React.useState(false);

  const handleQuantityChange = async (newQuantity) => {
  try {
    setLoading(true);
    const productId = typeof item.productID === 'object' ? item.productID._id : item.productID;
    await updateCartItem(item._id, newQuantity, productId, item.variant || '');
  } catch (error) {
    // Error handled by context
  } finally {
    setLoading(false);
  }
};
// In CartItem.jsx
const handleRemove = async () => {
  try {
    setLoading(true);
    
    // Debug logs
    console.log('Full item object:', item);
    console.log('item.productID:', item.productID);
    console.log('Is productID an object?', typeof item.productID);
    
    const productId = typeof item.productID === 'object' ? item.productID._id : item.productID;
    console.log('Extracted productId:', productId);
    
    await removeFromCart(item._id, productId, item.variant || '');
  } catch (error) {
    console.error('Remove error:', error);
  } finally {
    setLoading(false);
  }
};

  // Backend stores price directly on cart item, not on productID
  const itemPrice = item.price || 0;
  const totalPrice = itemPrice * item.quantity;

  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="w-24 h-24 border-4 border-black rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={getImageUrl(item.productID?.imageURL)}
              alt={item.name || item.productID?.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-black truncate mb-1">
              {item.name || item.productID?.name}
            </h3>
            
            {item.variant && (
              <Badge variant="outline" className="mb-2">
                {item.variant}
              </Badge>
            )}

            <div className="flex items-center gap-2 text-sm text-gray-600 font-bold">
              <span>₹{itemPrice.toFixed(2)}</span>
            </div>

            {/* Quantity Selector - Mobile */}
            <div className="mt-3 md:hidden">
              <QuantitySelector
                quantity={item.quantity}
                onDecrease={() => handleQuantityChange(item.quantity - 1)}
                onIncrease={() => handleQuantityChange(item.quantity + 1)}
                min={1}
                max={99}
              />
            </div>
          </div>

          {/* Quantity Selector - Desktop */}
          <div className="hidden md:flex items-center">
            <QuantitySelector
              quantity={item.quantity}
              onDecrease={() => handleQuantityChange(item.quantity - 1)}
              onIncrease={() => handleQuantityChange(item.quantity + 1)}
              min={1}
              max={99}
            />
          </div>

          {/* Price & Remove */}
          <div className="flex flex-col items-end justify-between">
            <div className="text-2xl font-black">
              ₹{totalPrice.toFixed(2)}
            </div>
            
            <Button
              variant="destructive"
              size="icon"
              onClick={handleRemove}
              disabled={loading}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};