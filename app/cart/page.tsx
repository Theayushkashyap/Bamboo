'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { mockProducts, mockSpecies } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils/format';

export default function Cart() {
  const router = useRouter();
  const { items, updateQty, removeItem, clearCart } = useCartStore();

  const cartDetails = useMemo(() => {
    return items.map((item) => {
      const product = mockProducts.find((p) => p.id === item.productId)!;
      const species = mockSpecies.find((s) => s.id === product.speciesId)!;
      return { item, product, species };
    });
  }, [items]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const taxes = subtotal * 0.18;
  const total = subtotal + taxes;

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <ShoppingCart className="mx-auto h-20 w-20 text-muted-foreground/50" />
            <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-2 text-muted-foreground">
              Start adding bamboo products to your cart
            </p>
            <Link href="/discover">
              <Button size="lg" className="mt-6" data-testid="button-start-shopping">
                Start Shopping
              </Button>
            </Link>
          </div>
        </main>
        <AppFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <Button
              variant="ghost"
              onClick={clearCart}
              data-testid="button-clear-cart"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear Cart
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {cartDetails.map(({ item, product, species }) => (
                <Card key={item.productId} className="p-4" data-testid={`cart-item-${item.productId}`}>
                  <div className="flex gap-4">
                    <div className="h-24 w-24 shrink-0 rounded-md overflow-hidden bg-muted">
                      <img
                        src={product.images[0]}
                        alt={species.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold">{species.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Grade {product.grade} • {product.lengthMm}mm × {product.diameterMm}mm
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQty(item.productId, Math.max(product.minOrderQty, item.qty - product.minOrderQty))}
                            disabled={item.qty <= product.minOrderQty}
                            data-testid={`button-decrease-qty-${item.productId}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <Input
                            type="number"
                            value={item.qty}
                            onChange={(e) => {
                              const newQty = Math.max(product.minOrderQty, parseInt(e.target.value) || 0);
                              updateQty(item.productId, newQty);
                            }}
                            className="w-20 text-center"
                            data-testid={`input-qty-${item.productId}`}
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQty(item.productId, item.qty + product.minOrderQty)}
                            data-testid={`button-increase-qty-${item.productId}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm text-muted-foreground ml-2">
                            {product.uom}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-semibold">
                              {formatCurrency(item.unitPrice * item.qty)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatCurrency(item.unitPrice)} per {product.uom}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.productId)}
                            data-testid={`button-remove-${item.productId}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div>
              <Card className="p-6 sticky top-20">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span data-testid="text-subtotal">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span data-testid="text-taxes">{formatCurrency(taxes)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span data-testid="text-total">{formatCurrency(total)}</span>
                  </div>
                </div>
                <Button
                  className="w-full mt-6"
                  size="lg"
                  onClick={() => router.push('/checkout')}
                  data-testid="button-checkout"
                >
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Link href="/discover">
                  <Button
                    variant="outline"
                    className="w-full mt-3"
                    data-testid="button-continue-shopping"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
