import React from 'react';
import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t-4 border-black bg-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-black mb-4">🛒 RETRO SHOP</h3>
            <p className="text-gray-600 font-medium">
              Your one-stop shop for everything retro and awesome!
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-black mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-600 hover:text-black font-bold">Home</a></li>
              <li><a href="/orders" className="text-gray-600 hover:text-black font-bold">Orders</a></li>
              <li><a href="/cart" className="text-gray-600 hover:text-black font-bold">Cart</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-black mb-4">Contact</h3>
            <p className="text-gray-600 font-medium">Email: support@retroshop.com</p>
            <p className="text-gray-600 font-medium">Phone: +91 1234567890</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t-4 border-black text-center">
          <p className="text-gray-600 font-bold flex items-center justify-center gap-2">
            Made with <Heart className="h-5 w-5 fill-red-500 text-red-500" /> by Retro Team
          </p>
        </div>
      </div>
    </footer>
  );
};