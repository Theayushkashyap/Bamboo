import { useRoute, Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Leaf, Package, MapPin, ArrowLeft, ShoppingCart, CheckCircle } from 'lucide-react';
import { mockSpecies, mockProducts, mockSuppliers, speciesImages } from '@/lib/mock-data';
import { useCartStore } from '@/stores/cart';
import { useToast } from '@/hooks/use-toast';

export default function SpeciesDetail() {
  const [, params] = useRoute('/species/:id');
  const { toast } = useToast();
  const addToCart = useCartStore(state => state.addItem);
  
  const speciesId = params?.id;
  const species = mockSpecies.find(s => s.id === speciesId);
  
  if (!species) {
    return (
      <div className="min-h-screen flex flex-col">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Species Not Found</h1>
            <p className="mt-2 text-muted-foreground">The bamboo species you're looking for doesn't exist.</p>
            <Link href="/">
              <a>
                <Button className="mt-4" data-testid="button-back-home">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </a>
            </Link>
          </div>
        </main>
        <AppFooter />
      </div>
    );
  }

  const products = mockProducts
    .filter(p => p.speciesId === species.id)
    .map(product => ({
      product,
      supplier: mockSuppliers.find(s => s.id === product.supplierId)!
    }));

  const avgPrice = products.length > 0 
    ? Math.round(products.reduce((sum, p) => sum + p.product.price, 0) / products.length)
    : 0;

  const uniqueSuppliers = new Set(products.map(p => p.supplier.id)).size;

  const handleAddToCart = (product: typeof products[0]['product']) => {
    addToCart({
      id: product.id,
      name: `${species.name} - ${product.grade}`,
      price: product.price,
      quantity: product.minOrderQty,
      image: speciesImages[species.id],
      supplierId: product.supplierId,
      uom: product.uom
    });
    toast({
      title: "Added to cart",
      description: `${species.name} has been added to your cart.`
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      
      <main className="flex-1">
        {/* Hero Section - Simplified */}
        <section className="relative border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
            <Link href="/">
              <Button 
                variant="ghost" 
                size="sm" 
                className="mb-4"
                data-testid="button-back"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Image */}
              <div className="w-full md:w-80 h-48 md:h-64 rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-primary/30 flex-shrink-0">
                {speciesImages[species.id] ? (
                  <img
                    src={speciesImages[species.id]}
                    alt={species.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Leaf className="h-24 w-24 text-primary/40" />
                  </div>
                )}
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold">{species.name}</h1>
                <p className="mt-2 text-muted-foreground">
                  {species.description}
                </p>
                
                {/* Quick Stats Inline */}
                <div className="mt-6 flex flex-wrap gap-6">
                  <div>
                    <div className="text-sm text-muted-foreground">Products</div>
                    <div className="text-2xl font-bold">{products.length}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Suppliers</div>
                    <div className="text-2xl font-bold">{uniqueSuppliers}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Avg. Price</div>
                    <div className="text-2xl font-bold text-primary">₹{avgPrice}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features - Simplified */}
        <section className="py-8 bg-background border-b">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="text-xl font-bold mb-4">Key Features</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Fast Growing</h3>
                  <p className="text-xs text-muted-foreground mt-1">Reaches maturity in 3-5 years</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Sustainable</h3>
                  <p className="text-xs text-muted-foreground mt-1">Eco-friendly and renewable</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">High Strength</h3>
                  <p className="text-xs text-muted-foreground mt-1">Excellent strength-to-weight ratio</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Versatile</h3>
                  <p className="text-xs text-muted-foreground mt-1">Multiple applications</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Available Products - Simplified */}
        <section className="py-8 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Available Products ({products.length})</h2>
              <Link href="/discover">
                <Button variant="outline" size="sm" data-testid="button-view-marketplace">
                  View All Products
                </Button>
              </Link>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map(({ product, supplier }) => (
                <Card
                  key={product.id}
                  className="p-4 hover-elevate transition-all h-full"
                >
                  <div className="flex flex-col justify-between gap-4 h-full">
                    {/* Product Info */}
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">{supplier.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {supplier.city}, {supplier.state}
                          </p>
                        </div>
                        <Badge variant="secondary">Grade {product.grade}</Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm mt-1">
                        <div className="min-w-[120px]">
                          <span className="text-muted-foreground">Length: </span>
                          <span className="font-medium">{product.lengthMm}mm</span>
                        </div>
                        <div className="min-w-[120px]">
                          <span className="text-muted-foreground">Diameter: </span>
                          <span className="font-medium">{product.diameterMm}mm</span>
                        </div>
                        {product.origin && (
                          <div className="min-w-[120px]">
                            <span className="text-muted-foreground">Origin: </span>
                            <span className="font-medium">{product.origin}</span>
                          </div>
                        )}
                        <div className="min-w-[120px]">
                          {product.stockQty > 0 ? (
                            <span className="text-sm text-green-600 dark:text-green-400 font-medium">In Stock</span>
                          ) : (
                            <span className="text-sm text-red-600 dark:text-red-400 font-medium">Out of Stock</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Price & Actions */}
                    <div className="flex items-end justify-between gap-4 mt-2">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          ₹{product.price}
                        </div>
                        <div className="text-xs text-muted-foreground leading-tight">
                          per {product.uom}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Min: {product.minOrderQty} {product.uom}
                        </div>
                      </div>
                      
                      <Button 
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stockQty === 0}
                        size="sm"
                        data-testid={`button-add-cart-${product.id}`}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            
            {products.length === 0 && (
              <Card className="p-12 text-center">
                <Package className="h-12 w-12 mx-auto text-muted-foreground/50" />
                <h3 className="mt-4 font-semibold">No Products Available</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  There are currently no products available for this species.
                </p>
              </Card>
            )}
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
