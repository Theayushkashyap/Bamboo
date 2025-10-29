import { useRoute, Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import OrderTimeline from '@/components/OrderTimeline';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, ChevronLeft } from 'lucide-react';
import { mockOrders, mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';
import { formatCurrency, formatDateTime } from '@/lib/utils/format';

export default function OrderDetail() {
  const [, params] = useRoute('/orders/:id');

  const order = mockOrders.find((o) => o.id === params?.id) || {
    id: params?.id || 'ord1',
    buyerId: 'u1',
    supplierId: 's1',
    items: [{ productId: 'p1', qty: 50, unitPrice: 220 }],
    currency: 'INR' as const,
    subtotal: 11000,
    commissionFee: 550,
    taxes: 1650,
    shippingFee: 500,
    total: 13700,
    paymentStatus: 'PAID' as const,
    fulfillmentStatus: 'CONFIRMED' as const,
    createdAt: new Date().toISOString(),
    shippingAddress: {
      name: 'John Doe',
      phone: '+91 98765 43210',
      addressLine1: '123 Main Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001',
    },
  };

  const orderItems = order.items.map((item) => {
    const product = mockProducts.find((p) => p.id === item.productId)!;
    const supplier = mockSuppliers.find((s) => s.id === product?.supplierId)!;
    const species = mockSpecies.find((s) => s.id === product?.speciesId)!;
    return { ...item, product, supplier, species };
  });

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <Link href="/discover">
              <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground" data-testid="link-back">
                <ChevronLeft className="h-4 w-4" />
                Back
              </a>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-order-id">Order #{order.id}</h1>
              <p className="text-sm text-muted-foreground">
                Placed on {formatDateTime(order.createdAt)}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge
                variant={order.paymentStatus === 'PAID' ? 'default' : 'secondary'}
                data-testid="badge-payment-status"
              >
                Payment: {order.paymentStatus}
              </Badge>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Order Items</h2>
                <div className="space-y-4">
                  {orderItems.map((item) => (
                    <div key={item.productId} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.species.name}
                        className="h-20 w-20 rounded-md object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.species.name} - Grade {item.product.grade}</h3>
                        <p className="text-sm text-muted-foreground">{item.supplier.name}</p>
                        <div className="mt-2 flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Qty: {item.qty} {item.product.uom}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="font-medium">{formatCurrency(item.unitPrice)} / {item.product.uom}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(item.qty * item.unitPrice)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {order.shippingAddress && (
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                  <div className="text-sm space-y-1">
                    <p className="font-medium">{order.shippingAddress.name}</p>
                    <p className="text-muted-foreground">{order.shippingAddress.phone}</p>
                    <p className="text-muted-foreground">{order.shippingAddress.addressLine1}</p>
                    {order.shippingAddress.addressLine2 && (
                      <p className="text-muted-foreground">{order.shippingAddress.addressLine2}</p>
                    )}
                    <p className="text-muted-foreground">
                      {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
                    </p>
                  </div>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission</span>
                    <span>{formatCurrency(order.commissionFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes</span>
                    <span>{formatCurrency(order.taxes)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{formatCurrency(order.shippingFee)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-lg">{formatCurrency(order.total)}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 gap-2" data-testid="button-download-invoice">
                  <Download className="h-4 w-4" />
                  Download Invoice
                </Button>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Order Status</h2>
                <OrderTimeline status={order.fulfillmentStatus} createdAt={order.createdAt} />
              </Card>
            </div>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
