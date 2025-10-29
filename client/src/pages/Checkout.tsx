import { useState } from 'react';
import { useLocation } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import OrderSummary from '@/components/OrderSummary';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle2, CreditCard } from 'lucide-react';
import { SiRazorpay, SiStripe } from 'react-icons/si';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/hooks/use-toast';

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, clearCart } = useCartStore();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    deliveryNotes: '',
    paymentMethod: 'razorpay',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const mockOrderId = `ORD${Date.now()}`;
    const mockTransactionId = `${formData.paymentMethod.toUpperCase()}_${Date.now()}`;

    setOrderId(mockOrderId);
    setShowSuccess(true);
    setIsProcessing(false);

    clearCart();

    setTimeout(() => {
      setShowSuccess(false);
      setLocation(`/orders/${mockOrderId}`);
    }, 3000);
  };

  if (items.length === 0) {
    setLocation('/cart');
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-6 md:px-6">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-2xl font-bold">Checkout</h1>
            <p className="text-sm text-muted-foreground">Complete your order</p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      data-testid="input-name"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      data-testid="input-phone"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="address1">Address Line 1 *</Label>
                    <Input
                      id="address1"
                      required
                      value={formData.addressLine1}
                      onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                      data-testid="input-address1"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="address2">Address Line 2</Label>
                    <Input
                      id="address2"
                      value={formData.addressLine2}
                      onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                      data-testid="input-address2"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="grid gap-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        data-testid="input-city"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="state">State *</Label>
                      <Input
                        id="state"
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        data-testid="input-state"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        required
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        data-testid="input-pincode"
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any special instructions for delivery..."
                      value={formData.deliveryNotes}
                      onChange={(e) => setFormData({ ...formData, deliveryNotes: e.target.value })}
                      data-testid="textarea-notes"
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                >
                  <div className="flex items-center gap-4 rounded-lg border p-4 hover-elevate">
                    <RadioGroupItem value="razorpay" id="razorpay" data-testid="radio-razorpay" />
                    <Label htmlFor="razorpay" className="flex flex-1 items-center gap-3 cursor-pointer">
                      <SiRazorpay className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-medium">Razorpay</p>
                        <p className="text-sm text-muted-foreground">UPI, Cards, Net Banking</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center gap-4 rounded-lg border p-4 hover-elevate">
                    <RadioGroupItem value="stripe" id="stripe" data-testid="radio-stripe" />
                    <Label htmlFor="stripe" className="flex flex-1 items-center gap-3 cursor-pointer">
                      <SiStripe className="h-6 w-6 text-purple-600" />
                      <div>
                        <p className="font-medium">Stripe</p>
                        <p className="text-sm text-muted-foreground">International Cards</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </Card>
            </div>

            <div>
              <div className="sticky top-20 space-y-4">
                <OrderSummary subtotal={subtotal} />
                <Button
                  type="submit"
                  className="w-full gap-2"
                  size="lg"
                  disabled={isProcessing}
                  data-testid="button-place-order"
                >
                  {isProcessing ? (
                    'Processing...'
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      Place Order
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="text-center" data-testid="dialog-payment-success">
          <DialogHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <DialogTitle className="text-2xl">Payment Successful!</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Order #{orderId}
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to order details...
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <AppFooter />
    </div>
  );
}
