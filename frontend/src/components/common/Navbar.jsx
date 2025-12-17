import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard, Search, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { Button } from '../retroui/Button';
import { Badge } from '../retroui/badge';

export const Navbar = () => {
  const { isAuthenticated, user, logout, isSeller } = useAuth();
  const { getCartItemCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="border-b-4 border-black bg-white shadow-[0_4px_0px_0px_rgba(0,0,0,1)] sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl md:text-2xl font-black hover:scale-105 transition-transform truncate">
            The Sunday Store
          </Link>

          {/* Search Bar - Hidden on mobile, visible on md+ */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 border-4 border-black rounded-lg font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5" />
            </div>
          </div>

          {/* Desktop Actions - Hidden on mobile */}
          <div className="hidden lg:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Cart Icon (Customer only) */}
                {!isSeller && (
                  <Link to="/cart" className="relative">
                    <Button variant="outline" size="icon">
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                    {getCartItemCount() > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 bg-red-500 text-white border-2 border-black">
                        {getCartItemCount()}
                      </Badge>
                    )}
                  </Link>
                )}

                {/* Seller Dashboard Link */}
                {isSeller && (
                  <Link to="/seller/dashboard">
                    <Button variant="outline">
                      <LayoutDashboard className="h-5 w-5 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                )}

                {/* Orders Link (Customer only) */}
                {!isSeller && (
                  <Link to="/orders">
                    <Button variant="outline">
                      Orders
                    </Button>
                  </Link>
                )}

                {/* Team Test - Demo page */}
                <Link to="/team-test">
                  <Button variant="outline">
                    Team
                  </Button>
                </Link>

                {/* User Menu */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 border-4 border-black rounded-lg bg-yellow-300">
                    <User className="h-5 w-5" />
                    <span className="font-bold">{user?.name}</span>
                  </div>
                  <Button variant="destructive" size="icon" onClick={handleLogout}>
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link to="/register">
                  <Button>Register</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button & Cart - Visible on mobile/tablet */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Cart Icon for mobile (Customer only) */}
            {isAuthenticated && !isSeller && (
              <Link to="/cart" className="relative">
                <Button variant="outline" size="icon">
                  <ShoppingCart className="h-5 w-5" />
                </Button>
                {getCartItemCount() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white border-2 border-black text-xs">
                    {getCartItemCount()}
                  </Badge>
                )}
              </Link>
            )}

            {/* Hamburger Menu */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar - Shows below main nav */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 border-4 border-black rounded-lg font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t-4 border-black bg-white">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {isAuthenticated ? (
              <>
                {/* User Info */}
                <div className="flex items-center gap-2 px-3 py-2 border-4 border-black rounded-lg bg-yellow-300">
                  <User className="h-5 w-5" />
                  <span className="font-bold">{user?.name}</span>
                  <span className="ml-auto text-sm text-gray-600 font-bold">
                    {user?.role}
                  </span>
                </div>

                {/* Seller Dashboard */}
                {isSeller && (
                  <Link to="/seller/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start">
                      <LayoutDashboard className="h-5 w-5 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                )}

                {/* Orders (Customer only) */}
                {!isSeller && (
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start">
                      Orders
                    </Button>
                  </Link>
                )}

                {/* Team Test (always available) */}
                <Link to="/team-test" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start">
                    Team
                  </Button>
                </Link>

                {/* Logout */}
                <Button
                  variant="destructive"
                  className="w-full justify-start"
                  onClick={handleLogout}
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/team-test" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Team</Button>
                </Link>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">Login</Button>
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full">Register</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};