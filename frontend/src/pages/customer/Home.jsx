import React, { useState } from 'react';
import { ProductList } from '../../components/customer/ProductList';
import { Badge } from '../../components/retroui/badge';
import { CATEGORIES } from '../../utils/constants';

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="min-h-screen relative">
      {/* Halftone Dot Pattern Background */}
      <div 
        className="fixed inset-0 bg-pink-200 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(0,0,0,0.12) 1.5px, transparent 1.5px),
            radial-gradient(circle, rgba(0,0,0,0.12) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '40px 40px, 40px 40px',
          backgroundPosition: '0 0, 20px 20px'
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 opacity-20 -z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-6 sm:py-8">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 sm:mb-4 leading-tight">
            Welcome to <span className="text-yellow-500 block sm:inline mt-2 sm:mt-0">RETRO SHOP</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-bold text-gray-600 px-4">
            Discover amazing products at unbeatable prices!
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-black mb-3 sm:mb-4">Shop by Category</h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Badge
              className={`cursor-pointer text-sm sm:text-base md:text-lg px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 ${
                selectedCategory === null
                  ? 'bg-black text-white'
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
              onClick={() => setSelectedCategory(null)}
            >
              All Products
            </Badge>
            {CATEGORIES.map((category) => (
              <Badge
                key={category}
                className={`cursor-pointer text-sm sm:text-base md:text-lg px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2 ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-gray-100'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Product List */}
        <ProductList category={selectedCategory} />
      </div>
    </div>
  );
};