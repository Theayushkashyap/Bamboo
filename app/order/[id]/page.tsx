'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MapPin, Package, CheckCircle, Truck, Clock } from 'lucide-react';
import { mockOrders, mockProducts, mockSpecies, mockSuppliers } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils/format';

const statusIcons = {
  PLACED: Clock,
  CONFIRMED: CheckCircle,
  PACKED: Package,
  SHIPPED: Truck,
  DELIVERED: CheckCircle,
  CANCELLED: Clock,
};

export default function OrderDetail() {
  const params = useParams();
  const orderId = params.id as string;
  
  const order = mockOrders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Order not found</h2>
            <Link href="/">
              <Button className="mt-4">Back to Home</Button>
            </Link>
          </div>
        </main>
        <AppFooter />
      </div>
    );
  }

  const supplier = mockSuppliers.find((s) => s.id === order.supplierId);
  const orderDetails = order.items.map((item) => {
    const product = mockProducts.find((p) => p.id === item.productId)!;
    const species = mockSpecies.find((s) => s.id === product.speciesId)!;
    return { item, product, species };
  });

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <Link href="/">
            <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>

          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Order #{order.id}</h1>
              <p className="text-muted-foreground mt-1">
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>
            <div className="text-right">
              <Badge
                variant={order.fulfillmentStatus === 'DELIVERED' ? 'default' : 'secondary'}
                data-testid="badge-status"
              >
                {order.fulfillmentStatus}
              </Badge>
              <div className="text-sm text-muted-foreground mt-1">
                Payment: {order.paymentStatus}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Order Items</h2>
                <div className="space-y-4">
                  {orderDetails.map(({ item, product, species }) => (
                    <div key={item.productId} className="flex gap-4">
                      <div className="h-20 w-20 rounded-md overflow-hidden bg-muted shrink-0">
                        <img
                          src={product.images[0]}
                          alt={species.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{species.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Grade {product.grade} • {product.lengthMm}mm × {product.diameterMm}mm
                        </div>
                        <div className="text-sm mt-1">
                          Qty: {item.qty} {product.uom} × {formatCurrency(item.unitPrice)}
                        </div>
                      </div>
                      <div className="font-semibold text-right">
                        {formatCurrency(item.unitPrice * item.qty)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                {order.shippingAddress && (
                  <div className="text-sm">
                    <div className="font-medium">{order.shippingAddress.name}</div>
                    <div className="text-muted-foreground mt-1">
                      {order.shippingAddress.phone}
                    </div>
                    <div className="text-muted-foreground mt-2">
                      {order.shippingAddress.addressLine1}
                      {order.shippingAddress.addressLine2 && <>, {order.shippingAddress.addressLine2}</>}
                      <br />
                      {order.shippingAddress.city}, {order.shippingAddress.state}
                      <br />
                      {order.shippingAddress.pincode}
                    </div>
                  </div>
                )}
              </Card>

              {supplier && (
                <Card className="p-6">
                  <h2 className="text-lg font-semibold mb-4">Supplier Details</h2>
                  <div>
                    <div className="font-medium">{supplier.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {supplier.contactEmail}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {supplier.contactPhone}
                    </div>
                  </div>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST</span>
                    <span>{formatCurrency(order.taxes)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{formatCurrency(order.shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>{formatCurrency(order.commissionFee)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span data-testid="text-total">{formatCurrency(order.total)}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Tracking</h2>
                <div className="space-y-4">
                  {['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED'].map((status, i) => {
                    const Icon = statusIcons[status as keyof typeof statusIcons];
                    const isCompleted = ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED'].indexOf(order.fulfillmentStatus) >= i;
                    return (
                      <div key={status} className="flex items-start gap-3">
                        <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isCompleted ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className={`font-medium ${isCompleted ? '' : 'text-muted-foreground'}`}>
                            {status}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {order.invoiceUrl && (
                <Button variant="outline" className="w-full" data-testid="button-download-invoice">
                  Download Invoice
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
