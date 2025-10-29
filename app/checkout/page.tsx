'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useForm } from 'react-hook-form';
import { useCartStore } from '@/stores/cart';
import { mockProducts, mockSpecies, mockSuppliers } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils/format';
import { useToast } from '@/hooks/use-toast';
import type { ShippingAddress } from '@shared/types';

export default function Checkout() {
  const router = useRouter();
  const { toast } = useToast();
  const { items, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingAddress>();

  const cartDetails = useMemo(() => {
    return items.map((item) => {
      const product = mockProducts.find((p) => p.id === item.productId)!;
      const species = mockSpecies.find((s) => s.id === product.speciesId)!;
      const supplier = mockSuppliers.find((s) => s.id === product.supplierId)!;
      return { item, product, species, supplier };
    });
  }, [items]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const taxes = subtotal * 0.18;
  const shipping = 500;
  const total = subtotal + taxes + shipping;

  const onSubmit = (data: ShippingAddress) => {
    // Mock order placement
    toast({
      title: 'Order placed successfully!',
      description: `Order total: ${formatCurrency(total)}`,
    });
    clearCart();
    router.push('/order/mock-order-id');
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        {...register('name', { required: true })}
                        className="mt-1.5"
                        data-testid="input-name"
                      />
                      {errors.name && <p className="text-sm text-destructive mt-1">Name is required</p>}
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        {...register('phone', { required: true })}
                        className="mt-1.5"
                        data-testid="input-phone"
                      />
                      {errors.phone && <p className="text-sm text-destructive mt-1">Phone is required</p>}
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="addressLine1">Address Line 1 *</Label>
                      <Input
                        id="addressLine1"
                        {...register('addressLine1', { required: true })}
                        className="mt-1.5"
                        data-testid="input-address1"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="addressLine2">Address Line 2</Label>
                      <Input
                        id="addressLine2"
                        {...register('addressLine2')}
                        className="mt-1.5"
                        data-testid="input-address2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        {...register('city', { required: true })}
                        className="mt-1.5"
                        data-testid="input-city"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        {...register('state', { required: true })}
                        className="mt-1.5"
                        data-testid="input-state"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        {...register('pincode', { required: true })}
                        className="mt-1.5"
                        data-testid="input-pincode"
                      />
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 mb-3">
                      <RadioGroupItem value="card" id="card" data-testid="radio-card" />
                      <Label htmlFor="card" className="cursor-pointer">Credit/Debit Card</Label>
                    </div>
                    <div className="flex items-center space-x-2 mb-3">
                      <RadioGroupItem value="upi" id="upi" data-testid="radio-upi" />
                      <Label htmlFor="upi" className="cursor-pointer">UPI</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cod" id="cod" data-testid="radio-cod" />
                      <Label htmlFor="cod" className="cursor-pointer">Cash on Delivery</Label>
                    </div>
                  </RadioGroup>
                </Card>
              </div>

              <div>
                <Card className="p-6 sticky top-20">
                  <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    {cartDetails.map(({ item, product, species }) => (
                      <div key={item.productId} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {species.name} × {item.qty}
                        </span>
                        <span>{formatCurrency(item.unitPrice * item.qty)}</span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">GST (18%)</span>
                      <span>{formatCurrency(taxes)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{formatCurrency(shipping)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span data-testid="text-total">{formatCurrency(total)}</span>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full mt-6"
                    size="lg"
                    data-testid="button-place-order"
                  >
                    Place Order
                  </Button>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
