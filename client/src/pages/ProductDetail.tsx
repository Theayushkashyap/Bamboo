import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import SupplierCard from '@/components/SupplierCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ShoppingCart, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils/format';
import { useCartStore } from '@/stores/cart';
import { useSessionStore } from '@/stores/session';
import { calculateDistance } from '@/lib/utils/distance';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetail() {
  const [, params] = useRoute('/product/:id');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { toast } = useToast();

  const product = mockProducts.find((p) => p.id === params?.id);
  const supplier = product ? mockSuppliers.find((s) => s.id === product.supplierId) : undefined;
  const species = product ? mockSpecies.find((s) => s.id === product.speciesId) : undefined;
  
  const userLocation = useSessionStore((state) => state.userLocation);
  const addItem = useCartStore((state) => state.addItem);

  if (!product || !supplier || !species) {
    return <div>Product not found</div>;
  }

  const distance = userLocation ? calculateDistance(userLocation, supplier.warehouse) : undefined;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      qty: product.minOrderQty,
      unitPrice: product.price,
    });
    toast({
      title: 'Added to cart',
      description: `${product.minOrderQty} ${product.uom} of ${species.name}`,
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-4 md:px-6">
          <div className="mx-auto max-w-7xl">
            <Link href="/discover">
              <a className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground" data-testid="link-back">
                <ChevronLeft className="h-4 w-4" />
                Back to Discover
              </a>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src={product.images[currentImageIndex]}
                  alt={species.name}
                  className="h-full w-full object-cover"
                />
                {product.images.length > 1 && (
                  <>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute left-2 top-1/2 -translate-y-1/2"
                      onClick={prevImage}
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={nextImage}
                      data-testid="button-next-image"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="mt-4 flex gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-20 w-20 overflow-hidden rounded-md border-2 ${
                        index === currentImageIndex ? 'border-primary' : 'border-border'
                      }`}
                      data-testid={`button-thumbnail-${index}`}
                    >
                      <img src={image} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold" data-testid="text-species-name">
                      {species.name}
                    </h1>
                    <p className="text-muted-foreground">{species.description}</p>
                  </div>
                  <Badge data-testid="badge-grade">Grade {product.grade}</Badge>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-bold" data-testid="text-price">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-xl text-muted-foreground">/{product.uom}</span>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <Badge
                    variant={product.stockQty > 100 ? 'default' : product.stockQty > 50 ? 'secondary' : 'destructive'}
                    data-testid="badge-stock"
                  >
                    Stock: {product.stockQty} {product.uom}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Min. Order: {product.minOrderQty} {product.uom}
                  </span>
                </div>
              </div>

              <Card className="p-4">
                <h3 className="font-semibold mb-3">Product Specifications</h3>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  {product.lengthMm && (
                    <>
                      <dt className="text-muted-foreground">Length</dt>
                      <dd className="font-medium">{product.lengthMm}mm</dd>
                    </>
                  )}
                  {product.diameterMm && (
                    <>
                      <dt className="text-muted-foreground">Diameter</dt>
                      <dd className="font-medium">{product.diameterMm}mm</dd>
                    </>
                  )}
                  {product.origin && (
                    <>
                      <dt className="text-muted-foreground">Origin</dt>
                      <dd className="font-medium">{product.origin}</dd>
                    </>
                  )}
                  <dt className="text-muted-foreground">Grade</dt>
                  <dd className="font-medium">{product.grade}</dd>
                </dl>
              </Card>

              <div className="flex gap-3">
                <Button
                  className="flex-1 gap-2"
                  size="lg"
                  onClick={handleAddToCart}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg" className="gap-2" data-testid="button-request-quote">
                  <FileText className="h-5 w-5" />
                  Request Quote
                </Button>
              </div>

              {product.description && (
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Supplier Information</h2>
            <SupplierCard supplier={supplier} distance={distance} />
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
