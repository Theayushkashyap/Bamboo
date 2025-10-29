'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, MapPin, Package, Ruler, Star, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { mockProducts, mockSpecies, mockSuppliers } from '@/lib/mock-data';
import { formatCurrency, formatDistance } from '@/lib/utils/format';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetail() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const addItem = useCartStore((state) => state.addItem);
  
  const productId = params.id as string;
  const product = mockProducts.find((p) => p.id === productId);
  const species = product ? mockSpecies.find((s) => s.id === product.speciesId) : null;
  const supplier = product ? mockSuppliers.find((s) => s.id === product.supplierId) : null;

  const [qty, setQty] = useState(product?.minOrderQty || 1);

  if (!product || !species || !supplier) {
    return (
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Product not found</h2>
            <Link href="/discover">
              <Button className="mt-4">Back to Discover</Button>
            </Link>
          </div>
        </main>
        <AppFooter />
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      qty,
      unitPrice: product.price,
    });
    toast({
      title: 'Added to cart',
      description: `${species.name} (${qty} ${product.uom})`,
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-6 gap-2"
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                <img
                  src={product.images[0]}
                  alt={species.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(1).map((img, i) => (
                  <div key={i} className="aspect-square rounded-md overflow-hidden bg-muted">
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge variant="secondary" className="mb-2">Grade {product.grade}</Badge>
                  <h1 className="text-3xl font-bold">{species.name}</h1>
                  <p className="text-muted-foreground mt-1">{species.description}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="text-4xl font-bold">{formatCurrency(product.price)}</div>
                <div className="text-sm text-muted-foreground">
                  per {product.uom}
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Ruler className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="text-sm">
                    <span className="font-medium">Dimensions:</span>{' '}
                    {product.lengthMm}mm (L) × {product.diameterMm}mm (D)
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="text-sm">
                    <span className="font-medium">In Stock:</span> {product.stockQty} {product.uom}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="text-sm">
                    <span className="font-medium">Origin:</span> {product.origin}
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Quantity ({product.uom})</span>
                  <span className="text-xs text-muted-foreground">
                    Min. order: {product.minOrderQty}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQty(Math.max(product.minOrderQty, qty - product.minOrderQty))}
                    disabled={qty <= product.minOrderQty}
                    data-testid="button-decrease-qty"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    type="number"
                    value={qty}
                    onChange={(e) => setQty(Math.max(product.minOrderQty, parseInt(e.target.value) || 0))}
                    className="w-24 text-center"
                    data-testid="input-qty"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQty(qty + product.minOrderQty)}
                    data-testid="button-increase-qty"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 gap-2"
                  size="lg"
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    handleAddToCart();
                    router.push('/cart');
                  }}
                  data-testid="button-buy-now"
                >
                  Buy Now
                </Button>
              </div>

              <Card className="mt-6 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{supplier.name}</div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span>{supplier.rating}</span>
                    </div>
                  </div>
                  <Link href={`/supplier/${supplier.id}`}>
                    <Button variant="outline" size="sm">View Supplier</Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>

          <Tabs defaultValue="description" className="mt-12">
            <TabsList>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specs">Specifications</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-6">
              <Card className="p-6">
                <p>{product.description || 'High-quality bamboo product suitable for various applications.'}</p>
              </Card>
            </TabsContent>
            <TabsContent value="specs" className="mt-6">
              <Card className="p-6">
                <dl className="grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Grade</dt>
                    <dd className="mt-1">{product.grade}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Species</dt>
                    <dd className="mt-1">{species.name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Length</dt>
                    <dd className="mt-1">{product.lengthMm}mm</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Diameter</dt>
                    <dd className="mt-1">{product.diameterMm}mm</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Origin</dt>
                    <dd className="mt-1">{product.origin}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Unit of Measure</dt>
                    <dd className="mt-1">{product.uom}</dd>
                  </div>
                </dl>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
