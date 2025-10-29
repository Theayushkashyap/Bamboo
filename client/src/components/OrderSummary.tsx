import { Card } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/format';
import { Info } from 'lucide-react';

interface OrderSummaryProps {
  subtotal: number;
  commissionRate?: number;
  taxRate?: number;
  shippingFee?: number;
}

export default function OrderSummary({
  subtotal,
  commissionRate = 0.05,
  taxRate = 0.15,
  shippingFee = 500,
}: OrderSummaryProps) {
  const commission = subtotal * commissionRate;
  const taxes = subtotal * taxRate;
  const total = subtotal + commission + taxes + shippingFee;

  return (
    <Card className="p-6 space-y-4" data-testid="card-order-summary">
      <h3 className="font-semibold">Order Summary</h3>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span data-testid="text-subtotal">{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Platform Commission</span>
            <Info className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <span data-testid="text-commission">{formatCurrency(commission)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Est. Taxes (GST)</span>
          <span data-testid="text-taxes">{formatCurrency(taxes)}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span data-testid="text-shipping">{formatCurrency(shippingFee)}</span>
        </div>

        <div className="border-t pt-3 flex justify-between font-semibold">
          <span>Total</span>
          <span className="text-lg" data-testid="text-total">{formatCurrency(total)}</span>
        </div>
      </div>
    </Card>
  );
}
