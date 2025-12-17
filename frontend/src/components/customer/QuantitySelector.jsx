import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '../retroui/Button';

export const QuantitySelector = ({ quantity, onDecrease, onIncrease, min = 1, max = 99 }) => {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={onDecrease}
        disabled={quantity <= min}
      >
        <Minus className="h-4 w-4" />
      </Button>
      
      <div className="w-16 h-10 flex items-center justify-center border-4 border-black rounded-lg bg-white font-black text-lg">
        {quantity}
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onIncrease}
        disabled={quantity >= max}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
};