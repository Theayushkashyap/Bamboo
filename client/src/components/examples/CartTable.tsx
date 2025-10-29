import { useState } from 'react';
import CartTable from '../CartTable';
import { mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';
import type { CartItem } from '@shared/types';

export default function CartTableExample() {
  const [items, setItems] = useState<CartItem[]>([
    { productId: 'p1', qty: 50, unitPrice: 220 },
    { productId: 'p2', qty: 25, unitPrice: 180 },
  ]);

  const cartItems = items.map((item) => {
    const product = mockProducts.find((p) => p.id === item.productId)!;
    const supplier = mockSuppliers.find((s) => s.id === product.supplierId)!;
    const species = mockSpecies.find((s) => s.id === product.speciesId)!;
    return { cartItem: item, product, supplier, species };
  });

  const handleUpdateQuantity = (productId: string, qty: number) => {
    setItems(items.map((item) => (item.productId === productId ? { ...item, qty } : item)));
  };

  const handleRemove = (productId: string) => {
    setItems(items.filter((item) => item.productId !== productId));
  };

  return (
    <div className="max-w-3xl">
      <CartTable items={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemove={handleRemove} />
    </div>
  );
}
