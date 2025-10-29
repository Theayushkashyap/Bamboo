'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Package } from 'lucide-react';
import { formatCurrency, formatDistance } from '@/lib/utils/format';
import type { Product, Supplier, Species } from '@shared/types';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  supplier: Supplier;
  species: Species;
  distance?: number;
}

export default function ProductCard({ product, supplier, species, distance }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      qty: product.minOrderQty,
      unitPrice: product.price,
    });
    toast({
      title: 'Added to cart',
      description: `${species.name} (${product.minOrderQty} ${product.uom})`,
    });
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="overflow-hidden hover-elevate cursor-pointer transition-all" data-testid={`card-product-${product.id}`}>
        <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5">
          <img
            src={product.images[0]}
            alt={species.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{species.name}</h3>
              <p className="text-sm text-muted-foreground truncate">{supplier.name}</p>
            </div>
            <Badge variant="secondary" data-testid={`badge-grade-${product.id}`}>
              {product.grade}
            </Badge>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Package className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {product.lengthMm && `${product.lengthMm}mm`}
              {product.diameterMm && ` × ${product.diameterMm}mm`}
            </span>
          </div>

          {distance !== undefined && (
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{formatDistance(distance)} away</span>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-2xl font-bold">
                {formatCurrency(product.price)}
              </div>
              <div className="text-xs text-muted-foreground">
                per {product.uom} • Min {product.minOrderQty}
              </div>
            </div>
            <Button
              size="sm"
              onClick={handleAddToCart}
              data-testid={`button-add-to-cart-${product.id}`}
            >
              Add
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
