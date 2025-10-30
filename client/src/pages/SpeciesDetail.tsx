import { useRoute, Link } from 'wouter';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Leaf, Info, Package, TrendingUp, MapPin, ArrowLeft, ShoppingCart } from 'lucide-react';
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
        {/* Hero Section with Image */}
        <section className="relative h-[300px] sm:h-[400px] overflow-hidden bg-gradient-to-br from-primary/10 to-primary/30">
          {speciesImages[species.id] ? (
            <>
              <img
                src={speciesImages[species.id]}
                alt={species.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
              <Leaf className="h-32 w-32 text-primary/40" />
            </div>
          )}
          
          <div className="relative h-full mx-auto max-w-7xl px-4 md:px-6 flex flex-col justify-end pb-8">
            <Link href="/">
              <a>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mb-4 bg-background/80 backdrop-blur-sm"
                  data-testid="button-back"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </a>
            </Link>
            
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-primary/20 backdrop-blur-sm p-3">
                <Leaf className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold text-white">{species.name}</h1>
                <p className="mt-2 text-sm sm:text-base text-white/90 max-w-3xl">
                  {species.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
            <div className="grid gap-4 sm:gap-6 grid-cols-3">
              <Card className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-muted-foreground mb-2">
                  <Package className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-xs sm:text-sm font-medium">Available Products</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold">{products.length}</div>
              </Card>
              <Card className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-xs sm:text-sm font-medium">Verified Suppliers</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold">{uniqueSuppliers}</div>
              </Card>
              <Card className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-muted-foreground mb-2">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-xs sm:text-sm font-medium">Avg. Price</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold">₹{avgPrice}</div>
              </Card>
            </div>
          </div>
        </section>

        {/* Species Information */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="flex items-center gap-3 mb-6">
              <Info className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Species Information</h2>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Typical Uses</h3>
                <p className="text-sm text-muted-foreground">
                  Construction materials, furniture manufacturing, handicrafts, landscaping, 
                  eco-friendly building materials, flooring, and decorative elements.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Growth Characteristics</h3>
                <p className="text-sm text-muted-foreground">
                  Fast-growing renewable resource with excellent strength-to-weight ratio. 
                  Reaches maturity in 3-5 years. Highly adaptable to various climates.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Sustainability</h3>
                <p className="text-sm text-muted-foreground">
                  Highly sustainable material that absorbs CO2 faster than most trees. 
                  Regenerates quickly without replanting. Minimal environmental impact.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Physical Properties</h3>
                <p className="text-sm text-muted-foreground">
                  High tensile strength, natural flexibility, excellent durability. 
                  Resistant to pests when properly treated. Lightweight yet strong.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Processing</h3>
                <p className="text-sm text-muted-foreground">
                  Easy to work with using standard woodworking tools. Can be steamed, 
                  bent, and shaped. Accepts various finishes and treatments well.
                </p>
              </Card>
              
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-3">Market Demand</h3>
                <p className="text-sm text-muted-foreground">
                  Growing demand in construction and furniture industries. Popular for 
                  eco-friendly projects. Increasing export opportunities.
                </p>
              </Card>
            </div>
          </div>
        </section>

        <Separator />

        {/* Available Products */}
        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold">Available Products ({products.length})</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse {species.name} products from verified suppliers
                </p>
              </div>
              <Link href="/discover">
                <a>
                  <Button variant="outline" data-testid="button-view-marketplace">
                    View All in Marketplace
                  </Button>
                </a>
              </Link>
            </div>
            
            <div className="grid gap-4 sm:gap-6">
              {products.map(({ product, supplier }) => (
                <Card 
                  key={product.id} 
                  className="p-4 sm:p-6 hover-elevate transition-all"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Product Image */}
                    <div className="lg:w-48 h-48 rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 to-primary/20 flex-shrink-0">
                      {speciesImages[species.id] ? (
                        <img
                          src={speciesImages[species.id]}
                          alt={species.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Leaf className="h-16 w-16 text-primary/40" />
                        </div>
                      )}
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{supplier.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {supplier.city}, {supplier.state}
                            </p>
                          </div>
                          <Badge variant="secondary">
                            Grade {product.grade}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Length</p>
                            <p className="text-sm font-medium">{product.lengthMm}mm</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Diameter</p>
                            <p className="text-sm font-medium">{product.diameterMm}mm</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Origin</p>
                            <p className="text-sm font-medium">{product.origin || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Stock</p>
                            <p className="text-sm font-medium">
                              {product.stockQty > 0 ? (
                                <span className="text-green-600 dark:text-green-400">In Stock</span>
                              ) : (
                                <span className="text-red-600 dark:text-red-400">Out of Stock</span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-2xl font-bold text-primary">
                            ₹{product.price}/{product.uom}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Minimum order: {product.minOrderQty} {product.uom}
                          </div>
                        </div>
                        
                        <div className="flex gap-2 w-full sm:w-auto">
                          <Link href="/discover">
                            <a className="flex-1 sm:flex-initial">
                              <Button variant="outline" className="w-full" data-testid={`button-details-${product.id}`}>
                                View Details
                              </Button>
                            </a>
                          </Link>
                          <Button 
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stockQty === 0}
                            className="flex-1 sm:flex-initial"
                            data-testid={`button-add-cart-${product.id}`}
                          >
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>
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
