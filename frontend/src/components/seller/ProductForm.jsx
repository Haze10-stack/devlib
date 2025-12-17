import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Upload } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../retroui/dialog';
import { Input } from '../retroui/input';
import { Textarea } from '../retroui/textarea';
import { Label } from '../retroui/label';
import { Button } from '../retroui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../retroui/select';
import { CATEGORIES } from '../../utils/constants';
import { toast } from 'sonner';

export const ProductForm = ({ isOpen, onClose, onSubmit, initialData = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    subCategory: '',
    variants: []
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        price: initialData.price || '',
        stock: initialData.quantity || '',
        category: initialData.category || '',
        subCategory: initialData.subCategory || '',
        variants: initialData.variants || []
      });
      if (initialData.imageURL) {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        setImagePreview(`${API_URL}${initialData.imageURL}`);
      }
    } else {
      resetForm();
    }
  }, [initialData, isOpen]);

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      category: '',
      subCategory: '',
      variants: []
    });
    setImageFile(null);
    setImagePreview('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCategoryChange = (value) => {
    setFormData({ ...formData, category: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }

      setImageFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const addVariant = () => {
    setFormData({
      ...formData,
      variants: [...formData.variants, '']
    });
  };

  const updateVariant = (index, value) => {
    const newVariants = [...formData.variants];
    newVariants[index] = value;
    setFormData({ ...formData, variants: newVariants });
  };

  const removeVariant = (index) => {
    const newVariants = formData.variants.filter((_, i) => i !== index);
    setFormData({ ...formData, variants: newVariants });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('description', formData.description);
    submitData.append('price', formData.price);
    submitData.append('category', formData.category);
    submitData.append('subCategory', formData.subCategory || '');
    submitData.append('quantity', formData.stock);
    submitData.append('variants', JSON.stringify(formData.variants));

    if (imageFile) {
      submitData.append('image', imageFile);
    }

    try {
      await onSubmit(submitData);
      resetForm();
      onClose();
    } catch (error) {
      // Error handling is done in ProductManager
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl font-black">
            {initialData ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="font-black text-base">Product Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="h-12"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="font-black text-base">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              className="min-h-[120px]"
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price" className="font-black text-base">Price (₹) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                className="h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock" className="font-black text-base">Stock *</Label>
              <Input
                id="stock"
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                className="h-12"
                required
              />
            </div>
          </div>

          {/* Category and SubCategory */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category" className="font-black text-base">Category *</Label>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subCategory" className="font-black text-base">Sub-Category</Label>
              <Input
                id="subCategory"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                placeholder="e.g., T-Shirts, Jeans"
                className="h-12"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-3 p-4 border-2 border-dashed border-gray-300 rounded-lg">
            <Label htmlFor="image" className="font-black text-base">Product Image</Label>
            <div className="flex items-center gap-4">
              <Input
                id="image"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageChange}
                className="flex-1"
              />
              {imagePreview && (
                <div className="relative w-24 h-24 border-4 border-black rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 font-medium">
              Accepted formats: JPG, PNG, WEBP (Max 5MB)
            </p>
          </div>

          {/* Variants */}
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <Label className="font-black text-base">Variants (Optional)</Label>
              <Button type="button" size="sm" onClick={addVariant}>
                <Plus className="h-4 w-4 mr-1" />
                Add Variant
              </Button>
            </div>

            <div className="space-y-3">
              {formData.variants.map((variant, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <div className="flex-1">
                    <Input
                      placeholder="Variant name (e.g., Large, Red, XL)"
                      value={variant}
                      onChange={(e) => updateVariant(index, e.target.value)}
                      className="h-11"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeVariant(index)}
                    className="h-11 w-11"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter className="gap-3 pt-4 border-t-2 border-gray-200">
            <Button type="button" variant="outline" onClick={onClose} className="h-12 px-6">
              Cancel
            </Button>
            <Button type="submit" className="h-12 px-6">
              {initialData ? 'Update Product' : 'Create Product'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};