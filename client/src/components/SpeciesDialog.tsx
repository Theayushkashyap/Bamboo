import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Leaf, Info, Package, TrendingUp, MapPin } from 'lucide-react';
import { Link } from 'wouter';
import type { Species, Product, Supplier } from '@shared/types';

interface SpeciesDialogProps {
  species: Species;
  products: Array<{
    product: Product;
    supplier: Supplier;
  }>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SpeciesDialog({ species, products, open, onOpenChange }: SpeciesDialogProps) {
  const avgPrice = products.length > 0 
    ? Math.round(products.reduce((sum, p) => sum + p.product.price, 0) / products.length)
    : 0;

  const uniqueSuppliers = new Set(products.map(p => p.supplier.id)).size;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] sm:max-h-[85vh] overflow-hidden w-[95vw] sm:w-full p-0 flex flex-col" data-testid="dialog-species-details">
        <div className="overflow-y-scroll max-h-[70vh] sm:max-h-[75vh] p-4 sm:p-6 flex-1">
          <DialogHeader>
            <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
              <div className="rounded-lg bg-primary/10 p-2 sm:p-3">
                <Leaf className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <div className="flex-1">
                <DialogTitle className="text-xl sm:text-2xl">{species.name}</DialogTitle>
                <DialogDescription className="mt-1 sm:mt-2 text-sm sm:text-base">
                  {species.description}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
            {/* Quick Stats */}
            <div className="grid gap-3 sm:gap-4 grid-cols-3">
              <div className="rounded-lg border bg-card p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 text-muted-foreground mb-1">
                  <Package className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">Products</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold">{products.length}</div>
              </div>
              <div className="rounded-lg border bg-card p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 text-muted-foreground mb-1">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">Suppliers</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold">{uniqueSuppliers}</div>
              </div>
              <div className="rounded-lg border bg-card p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 text-muted-foreground mb-1">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">Avg. Price</span>
                </div>
                <div className="text-xl sm:text-2xl font-bold">₹{avgPrice}</div>
              </div>
            </div>

            <Separator />

            {/* Species Details */}
            <div>
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <Info className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <h3 className="font-semibold text-base sm:text-lg">Species Information</h3>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3 sm:p-4 space-y-2 sm:space-y-3">
                <div>
                  <span className="text-sm font-medium">Typical Uses:</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    Construction, furniture making, handicrafts, landscaping, and eco-friendly building materials
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium">Growth Characteristics:</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    Fast-growing, renewable resource with excellent strength-to-weight ratio
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium">Sustainability:</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    Highly sustainable, absorbs CO2 faster than most trees, regenerates quickly
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Available Products */}
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
                <h3 className="font-semibold text-base sm:text-lg">Available Products ({products.length})</h3>
                <Link href="/discover">
                  <a>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onOpenChange(false)}
                      data-testid="button-view-all-products"
                      className="text-xs sm:text-sm"
                    >
                      <span className="hidden sm:inline">View All in Marketplace</span>
                      <span className="sm:hidden">View All</span>
                    </Button>
                  </a>
                </Link>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                {products.slice(0, 6).map(({ product, supplier }) => (
                  <div 
                    key={product.id} 
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-lg border bg-card p-3 sm:p-4 hover-elevate transition-all"
                  >
                    <div className="flex-1 w-full sm:w-auto">
                      <div className="flex items-center flex-wrap gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs">
                          Grade {product.grade}
                        </Badge>
                        {product.stockQty > 0 && (
                          <span className="text-xs text-green-600 dark:text-green-400">In Stock</span>
                        )}
                      </div>
                      <p className="font-medium text-sm sm:text-base">{supplier.name}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        L: {product.lengthMm}mm • D: {product.diameterMm}mm
                        {product.origin && ` • ${product.origin}`}
                      </p>
                    </div>
                    <div className="text-left sm:text-right w-full sm:w-auto">
                      <div className="text-base sm:text-lg font-bold text-primary">
                        ₹{product.price}/{product.uom}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Min: {product.minOrderQty} {product.uom}
                      </div>
                    </div>
                  </div>
                ))}
                
                {products.length > 6 && (
                  <div className="text-center py-2">
                    <Link href="/discover">
                      <a>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => onOpenChange(false)}
                          data-testid="button-show-more"
                        >
                          Show {products.length - 6} more products
                        </Button>
                      </a>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
