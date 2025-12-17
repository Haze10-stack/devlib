import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, UserPlus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/retroui/card';
import { Input } from '../../components/retroui/input';
import { Label } from '../../components/retroui/label';
import { Button } from '../../components/retroui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/retroui/select';
import { Alert, AlertDescription } from '../../components/retroui/alert';
import { useAuth } from '../../hooks/useAuth';
import { USER_ROLES } from '../../utils/constants';

export const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: USER_ROLES.CUSTOMER
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (value) => {
    setFormData({
      ...formData,
      role: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      const data = await register(formData);
      
      if (data.user.role === 'seller') {
        navigate('/seller/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Halftone Dot Pattern Background */}
      <div 
        className="absolute inset-0 bg-cyan-300"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(0,0,0,0.15) 1.5px, transparent 1.5px),
            radial-gradient(circle, rgba(0,0,0,0.15) 1.5px, transparent 1.5px)
          `,
          backgroundSize: '40px 40px, 40px 40px',
          backgroundPosition: '0 0, 20px 20px'
        }}
      />
      
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Content Layer */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-8">
        <Card className="w-full max-w-md my-auto">
          <CardHeader className="text-center px-4 sm:px-6">
            <CardTitle className="text-3xl sm:text-4xl mb-2">Join Us!</CardTitle>
            <CardDescription className="text-base sm:text-lg font-bold">
              Create your account to start shopping
            </CardDescription>
          </CardHeader>

          <CardContent className="px-4 sm:px-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription className="text-sm sm:text-base">{error}</AlertDescription>
                </Alert>
              )}

              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base sm:text-lg font-black">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-9 sm:pl-10 h-11 sm:h-12 text-base sm:text-lg"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base sm:text-lg font-black">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-9 sm:pl-10 h-11 sm:h-12 text-base sm:text-lg"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-base sm:text-lg font-black">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="pl-9 sm:pl-10 h-11 sm:h-12 text-base sm:text-lg"
                    required
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-base sm:text-lg font-black">
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 sm:top-3.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 1234567890"
                    value={formData.phone}
                    onChange={handleChange}
                    className="pl-9 sm:pl-10 h-11 sm:h-12 text-base sm:text-lg"
                    required
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-base sm:text-lg font-black">
                  I want to
                </Label>
                <Select value={formData.role} onValueChange={handleRoleChange}>
                  <SelectTrigger className="h-11 sm:h-12 text-base sm:text-lg font-bold">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={USER_ROLES.CUSTOMER}>
                      Shop as Customer
                    </SelectItem>
                    <SelectItem value={USER_ROLES.SELLER}>
                      Sell Products
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Register Button */}
              <Button
                type="submit"
                className="w-full h-11 sm:h-12 text-base sm:text-lg"
                disabled={loading}
              >
                {loading ? (
                  'Creating account...'
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Register
                  </>
                )}
              </Button>

              {/* Login Link */}
              <div className="text-center pt-4 border-t-4 border-black">
                <p className="text-sm sm:text-base text-gray-600 font-bold">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-black underline hover:no-underline font-black"
                  >
                    Login here
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};