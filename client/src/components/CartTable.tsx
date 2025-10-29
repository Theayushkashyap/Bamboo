import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { CartItem, Product, Supplier, Species } from '@shared/types';
import { formatCurrency } from '@/lib/utils/format';

interface CartTableProps {
  items: Array<{
    cartItem: CartItem;
    product: Product;
    supplier: Supplier;
    species: Species;
  }>;
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartTable({ items, onUpdateQuantity, onRemove }: CartTableProps) {
  if (items.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">Your cart is empty</p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {items.map(({ cartItem, product, supplier, species }) => {
        const subtotal = cartItem.qty * cartItem.unitPrice;

        return (
          <Card key={product.id} className="p-4" data-testid={`cart-item-${product.id}`}>
            <div className="flex gap-4">
              <img
                src={product.images[0]}
                alt={species.name}
                className="h-24 w-24 rounded-md object-cover"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-semibold" data-testid={`text-product-${product.id}`}>
                    {species.name} - Grade {product.grade}
                  </h3>
                  <p className="text-sm text-muted-foreground">{supplier.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatCurrency(cartItem.unitPrice)} / {product.uom}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() =>
                        onUpdateQuantity(
                          product.id,
                          Math.max(product.minOrderQty, cartItem.qty - product.minOrderQty)
                        )
                      }
                      disabled={cartItem.qty <= product.minOrderQty}
                      data-testid={`button-decrease-${product.id}`}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-12 text-center font-medium" data-testid={`text-qty-${product.id}`}>
                      {cartItem.qty}
                    </span>
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() => onUpdateQuantity(product.id, cartItem.qty + product.minOrderQty)}
                      data-testid={`button-increase-${product.id}`}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="font-semibold" data-testid={`text-subtotal-${product.id}`}>
                      {formatCurrency(subtotal)}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="shrink-0"
                    onClick={() => onRemove(product.id)}
                    data-testid={`button-remove-${product.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
