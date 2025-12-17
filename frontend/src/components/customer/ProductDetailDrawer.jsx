import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../retroui/Button';
import { Badge } from '../retroui/badge';
import { Label } from '../retroui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../retroui/select';
import { QuantitySelector } from './QuantitySelector';
import { useCart } from '../../hooks/useCart';
import { toast } from 'sonner';
import { getImageUrl } from '../../utils/constants';

export const ProductDetailDrawer = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    try {
       setLoading(true);
      await addToCart(product._id, quantity, selectedVariant || null);  // Convert back to null if empty
      onClose();
      setQuantity(1);
      setSelectedVariant('');
    } catch (error) {
      // Error handled by context
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full md:w-[500px] bg-white border-l-4 border-black shadow-[-8px_0_0px_0px_rgba(0,0,0,1)] z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } overflow-y-auto`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-4 border-black p-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-black">Product Details</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Product Image */}
          <div className="relative h-64 overflow-hidden border-4 border-black rounded-lg">
            <img
              src={getImageUrl(product.imageURL)}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Category Badge */}
          <Badge className="text-lg px-4 py-1">{product.category}</Badge>

          {/* Product Name */}
          <h1 className="text-3xl font-black">{product.name}</h1>

          {/* Price */}
          <div className="text-4xl font-black text-green-600">
            ₹{product.price}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xl font-black mb-2">Description</h3>
            <p className="text-gray-700 font-medium leading-relaxed">
              {product.description || 'No description available.'}
            </p>
          </div>
          
           {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2">
              <Label className="text-lg font-black">Select Variant</Label>
              <Select value={selectedVariant || ''} onValueChange={setSelectedVariant}>
                <SelectTrigger className="border-4 border-black h-12 font-bold">
                  <SelectValue placeholder="Choose a variant" />
                </SelectTrigger>
                <SelectContent>
                  {product.variants.map((variant, index) => (
                    <SelectItem key={index} value={variant}>
                      {variant}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}


          {/* Quantity Selector */}
          <QuantitySelector
            quantity={quantity}
            onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
            onIncrease={() => setQuantity(Math.min(product.quantity || 99, quantity + 1))}
            max={product.quantity || 99}
          />
          <p className="text-sm text-gray-600 font-bold">
            {product.quantity || 0} available in stock
          </p>

          {/* Seller Info */}
          <div className="border-4 border-black rounded-lg p-4 bg-yellow-50">
            <h3 className="text-lg font-black mb-2">Seller Information</h3>
            <p className="font-bold text-gray-700">
              Sold by: {product.sellerID?.name || 'Unknown Seller'}
            </p>
          </div>

          {/* Add to Cart Button */}
          <Button
            className="w-full h-14 text-xl"
            onClick={handleAddToCart}
            disabled={product.quantity === 0 || loading}
          >
            {loading ? 'Adding...' : product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </>
  );
};