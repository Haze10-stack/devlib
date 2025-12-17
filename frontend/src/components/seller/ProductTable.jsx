import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../retroui/table';
import { Button } from '../retroui/Button';
import { Badge } from '../retroui/badge';
import { getImageUrl } from '../../utils/helpers';

export const ProductTable = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 border-4 border-black rounded-lg">
        <p className="text-xl font-black text-gray-600">No products found</p>
        <p className="text-gray-500 font-medium mt-2">Create your first product to get started!</p>
      </div>
    );
  }

  return (
    <div className="border-4 border-black rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-yellow-300 border-b-4 border-black">
            <TableHead className="font-black text-black">Image</TableHead>
            <TableHead className="font-black text-black">Name</TableHead>
            <TableHead className="font-black text-black">Category</TableHead>
            <TableHead className="font-black text-black">Price</TableHead>
            <TableHead className="font-black text-black">Stock</TableHead>
            <TableHead className="font-black text-black">Variants</TableHead>
            <TableHead className="font-black text-black text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product._id} className="border-b-2 border-black">
              <TableCell>
                <img src={getImageUrl(product.imageURL)} alt={product.name} />
              </TableCell>
              <TableCell className="font-bold">{product.name}</TableCell>
              <TableCell>
                <Badge>{product.category}</Badge>
              </TableCell>
              <TableCell className="font-black">₹{product.price}</TableCell>
              <TableCell>
                <span className={`font-bold ${product.stock <= 10 ? 'text-red-600' : ''}`}>
                  {product.stock}
                </span>
              </TableCell>
              <TableCell>
                {product.variants?.length > 0 ? (
                  <span className="font-medium text-sm">{product.variants.length} variants</span>
                ) : (
                  <span className="text-gray-400 text-sm">None</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => onEdit(product)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => onDelete(product)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};