import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '../retroui/card';
import { Badge } from '../retroui/badge';
import { Button } from '../retroui/Button';
import { getImageUrl } from '../../utils/constants';
export const ProductGridCard = ({ product, onClick }) => {
  return (
    <Card 
      className="cursor-pointer hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
      onClick={() => onClick(product)}
    >
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={getImageUrl(product.imageURL)}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="text-white font-black text-xl">OUT OF STOCK</span>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        {/* Category Badge */}
        <Badge className="mb-2">{product.category}</Badge>

        {/* Product Name */}
        <h3 className="font-black text-lg mb-2 line-clamp-2">{product.name}</h3>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black">₹{product.price}</span>
          
          {/* Quick Add Button */}
          <Button
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onClick(product);
            }}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>

        {/* Stock Info */}
        {product.stock > 0 && product.stock <= 10 && (
          <p className="text-sm text-red-600 font-bold mt-2">
            Only {product.stock} left!
          </p>
        )}
      </CardContent>
    </Card>
  );
};