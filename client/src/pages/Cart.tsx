import { Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import CartTable from '@/components/CartTable';
import OrderSummary from '@/components/OrderSummary';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';

export default function Cart() {
  const { items, updateQuantity, removeItem } = useCartStore();

  const cartItems = items.map((item) => {
    const product = mockProducts.find((p) => p.id === item.productId)!;
    const supplier = mockSuppliers.find((s) => s.id === product?.supplierId)!;
    const species = mockSpecies.find((s) => s.id === product?.speciesId)!;
    return { cartItem: item, product, supplier, species };
  });

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold">Shopping Cart</h1>
            <p className="text-sm text-muted-foreground">
              {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          {items.length === 0 ? (
            <div className="py-20 text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground" />
              <h2 className="mt-4 text-xl font-semibold">Your cart is empty</h2>
              <p className="mt-2 text-muted-foreground">
                Start shopping to add items to your cart
              </p>
              <Link href="/discover">
                <a>
                  <Button className="mt-6" data-testid="button-browse-products">
                    Browse Products
                  </Button>
                </a>
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CartTable
                  items={cartItems}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              </div>

              <div>
                <div className="sticky top-20 space-y-4">
                  <OrderSummary subtotal={subtotal} />
                  <Link href="/checkout">
                    <a className="block">
                      <Button className="w-full gap-2" size="lg" data-testid="button-checkout">
                        Proceed to Checkout
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </a>
                  </Link>
                  <Link href="/discover">
                    <a className="block">
                      <Button variant="outline" className="w-full" data-testid="button-continue-shopping">
                        Continue Shopping
                      </Button>
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
