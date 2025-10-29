import { Link } from 'wouter';
import type { Product, Supplier, Species } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatCurrency, formatDistance } from '@/lib/utils/format';
import { ShoppingCart, MapPin } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  supplier: Supplier;
  species: Species;
  distance?: number;
}

export default function ProductCard({
  product,
  supplier,
  species,
  distance,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const stockStatus = product.stockQty > 100 ? 'high' : product.stockQty > 50 ? 'medium' : 'low';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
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

  return (
    <Link href={`/product/${product.id}`}>
      <a data-testid={`card-product-${product.id}`}>
        <Card className="overflow-hidden hover-elevate transition-all duration-300 hover:scale-[1.02]">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={product.images[0]}
              alt={species.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-2 right-2 flex flex-col gap-1">
              <Badge className="bg-card/90 backdrop-blur-sm" data-testid={`badge-grade-${product.id}`}>
                Grade {product.grade}
              </Badge>
              {distance !== undefined && (
                <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm gap-1">
                  <MapPin className="h-3 w-3" />
                  {formatDistance(distance)}
                </Badge>
              )}
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate" data-testid={`text-species-${product.id}`}>
                    {species.name}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate">
                    {supplier.name}
                  </p>
                </div>
                <Badge
                  variant={
                    stockStatus === 'high'
                      ? 'default'
                      : stockStatus === 'medium'
                      ? 'secondary'
                      : 'destructive'
                  }
                  className="shrink-0"
                  data-testid={`badge-stock-${product.id}`}
                >
                  {product.stockQty} {product.uom}
                </Badge>
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold" data-testid={`text-price-${product.id}`}>
                  {formatCurrency(product.price)}
                </span>
                <span className="text-sm text-muted-foreground">/{product.uom}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {product.lengthMm && <span>L: {product.lengthMm}mm</span>}
              {product.diameterMm && <span>• D: {product.diameterMm}mm</span>}
              {product.origin && <span>• {product.origin}</span>}
            </div>

            <Button
              className="w-full gap-2"
              onClick={handleAddToCart}
              data-testid={`button-add-cart-${product.id}`}
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </Card>
      </a>
    </Link>
  );
}
