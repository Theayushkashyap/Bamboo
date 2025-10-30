import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Leaf, Shield, TrendingUp, Users, Package, CheckCircle, ArrowRight, Star } from 'lucide-react';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import BambooDecoration from '@/components/BambooDecoration';
import SpeciesDialog from '@/components/SpeciesDialog';
import { mockProducts, mockSpecies, mockSuppliers } from '@/lib/mock-data';
import type { Species } from '@shared/types';
import mosoBambooImg from '@assets/stock_images/moso_bamboo_forest_g_3439810a.jpg';
import guaduaBambooImg from '@assets/stock_images/guadua_bamboo_constr_46d39ab2.jpg';
import dendrocalmusImg from '@assets/stock_images/giant_tropical_bambo_1c20765a.jpg';
import bambusaImg from '@assets/stock_images/bambusa_clumping_bam_5523be7b.jpg';
import phyllostachysImg from '@assets/stock_images/phyllostachys_bamboo_5035b456.jpg';
import timorBlackImg from '@assets/stock_images/black_bamboo_dark_ti_42c36584.jpg';

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [speciesDialogOpen, setSpeciesDialogOpen] = useState(false);

  const speciesImages: Record<string, string> = {
    '1': mosoBambooImg,
    '2': guaduaBambooImg,
    '3': dendrocalmusImg,
    '4': bambusaImg,
    '5': phyllostachysImg,
    '6': timorBlackImg,
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation('/discover');
  };

  const handleDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocation('/discover');
        },
        () => {
          setLocation('/discover');
        }
      );
    } else {
      setLocation('/discover');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 to-background py-20">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute bottom-0 left-0 h-96 w-96 -translate-x-1/2 translate-y-1/2">
              <div className="h-full w-full rounded-full bg-primary blur-3xl animate-pulse"></div>
            </div>
            <div className="absolute right-0 top-0 h-96 w-96 translate-x-1/2 -translate-y-1/2">
              <div className="h-full w-full rounded-full bg-primary blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Discover Quality Bamboo Suppliers Near You
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Connect with verified bamboo suppliers. Browse products by species, grade, and
                location with transparent pricing and real-time stock.
              </p>

              <form onSubmit={handleSearch} className="mt-10">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Enter city or pincode..."
                      className="h-12 pl-10 text-base"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      data-testid="input-location"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleDetectLocation}
                    data-testid="button-detect-location"
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    Use My Location
                  </Button>
                  <Button type="submit" size="lg" className="gap-2" data-testid="button-search">
                    <Search className="h-4 w-4" />
                    Search
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section className="relative py-16">
          <div className="absolute left-8 top-8 h-64 w-32 opacity-40 hidden lg:block">
            <BambooDecoration />
          </div>
          <div className="absolute right-8 bottom-8 h-64 w-32 opacity-40 hidden lg:block">
            <BambooDecoration />
          </div>
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="text-center text-3xl font-bold">Why Choose Our Marketplace</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Verified Suppliers</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  All suppliers are GST verified and quality checked
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Location-Based</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Find suppliers within your preferred delivery radius
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Transparent Pricing</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Compare prices across suppliers with no hidden fees
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Leaf className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Sustainable</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Support eco-friendly bamboo sourcing practices
                </p>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-bold">For Buyers</h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Browse by Species & Grade</p>
                      <p className="text-sm text-muted-foreground">
                        Filter products by bamboo type and quality grade
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Request for Quote (RFQ)</p>
                      <p className="text-sm text-muted-foreground">
                        Get custom quotes for bulk orders
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Track Orders</p>
                      <p className="text-sm text-muted-foreground">
                        Real-time updates from placement to delivery
                      </p>
                    </div>
                  </li>
                </ul>
                <Link href="/discover">
                  <a>
                    <Button size="lg" className="mt-8" data-testid="button-start-buying">
                      Start Buying
                    </Button>
                  </a>
                </Link>
              </div>

              <div>
                <h2 className="text-3xl font-bold">For Suppliers</h2>
                <ul className="mt-6 space-y-4">
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Manage Inventory</p>
                      <p className="text-sm text-muted-foreground">
                        Update prices and stock levels in real-time
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Process Orders</p>
                      <p className="text-sm text-muted-foreground">
                        Streamlined order management workflow
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">
                      ✓
                    </div>
                    <div>
                      <p className="font-medium">Reach More Buyers</p>
                      <p className="text-sm text-muted-foreground">
                        Connect with buyers across your service radius
                      </p>
                    </div>
                  </li>
                </ul>
                <Link href="/seller">
                  <a>
                    <Button size="lg" variant="outline" className="mt-8" data-testid="button-become-seller">
                      Become a Seller
                    </Button>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-4 text-center">
              <div>
                <div className="text-4xl font-bold text-primary">500+</div>
                <p className="mt-2 text-sm text-muted-foreground">Verified Suppliers</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary">2,000+</div>
                <p className="mt-2 text-sm text-muted-foreground">Products Listed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary">10,000+</div>
                <p className="mt-2 text-sm text-muted-foreground">Orders Completed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary">50+</div>
                <p className="mt-2 text-sm text-muted-foreground">Cities Covered</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">How It Works</h2>
              <p className="mt-4 text-muted-foreground">Get started in just a few simple steps</p>
            </div>
            
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                    1
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">Search & Filter</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Browse bamboo products by species, grade, location, and price. Use our interactive map to find suppliers near you.
                  </p>
                </div>
                <ArrowRight className="hidden md:block absolute right-0 top-8 h-6 w-6 text-muted-foreground/30 -translate-x-1/2 translate-y-1/2" />
              </div>

              <div className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                    2
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">Compare & Order</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Compare prices and quality grades. Add items to cart or request custom quotes for bulk orders.
                  </p>
                </div>
                <ArrowRight className="hidden md:block absolute right-0 top-8 h-6 w-6 text-muted-foreground/30 -translate-x-1/2 translate-y-1/2" />
              </div>

              <div>
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                    3
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">Track & Receive</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Track your order in real-time from confirmation to delivery. Get quality bamboo delivered to your location.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Popular Bamboo Species</h2>
              <p className="mt-4 text-muted-foreground">Explore our most sought-after bamboo varieties</p>
            </div>
            
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {mockSpecies.slice(0, 4).map((species) => {
                const productCount = mockProducts.filter(p => p.speciesId === species.id).length;
                return (
                  <Card 
                    key={species.id} 
                    className="overflow-hidden hover-elevate transition-all duration-300 cursor-pointer"
                    onClick={() => {
                      setSelectedSpecies(species);
                      setSpeciesDialogOpen(true);
                    }}
                    data-testid={`card-species-${species.id}`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/5 to-primary/20">
                      {speciesImages[species.id] ? (
                        <img
                          src={speciesImages[species.id]}
                          alt={species.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Leaf className="h-20 w-20 text-primary/40" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold">{species.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                        {species.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {productCount} Products
                        </Badge>
                        <span className="text-sm text-primary" data-testid={`link-view-${species.id}`}>
                          View Details →
                        </span>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Trusted by Industry Leaders</h2>
              <p className="mt-4 text-muted-foreground">Join thousands of satisfied buyers and suppliers</p>
            </div>
            
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card className="p-6">
                <div className="flex gap-1 text-yellow-500">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  "The platform has transformed how we source bamboo. The quality verification and transparent pricing have saved us significant time and money."
                </p>
                <div className="mt-4">
                  <p className="font-semibold">Rajesh Kumar</p>
                  <p className="text-sm text-muted-foreground">Furniture Manufacturer, Mumbai</p>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex gap-1 text-yellow-500">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  "As a supplier, this marketplace has connected us with serious buyers across the country. The order management system is excellent."
                </p>
                <div className="mt-4">
                  <p className="font-semibold">Priya Sharma</p>
                  <p className="text-sm text-muted-foreground">Bamboo Supplier, Bangalore</p>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex gap-1 text-yellow-500">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  "Location-based search is a game changer. We can now find quality bamboo suppliers within our delivery radius instantly."
                </p>
                <div className="mt-4">
                  <p className="font-semibold">Amit Patel</p>
                  <p className="text-sm text-muted-foreground">Construction Company, Delhi</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to Transform Your Bamboo Sourcing?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join our marketplace today and connect with verified suppliers across India
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/discover">
                <a>
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-cta-browse">
                    <Search className="mr-2 h-4 w-4" />
                    Browse Products
                  </Button>
                </a>
              </Link>
              <Link href="/seller">
                <a>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-cta-sell">
                    <Package className="mr-2 h-4 w-4" />
                    Start Selling
                  </Button>
                </a>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Free to Join</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />

      {/* Species Details Dialog */}
      {selectedSpecies && (
        <SpeciesDialog
          species={selectedSpecies}
          products={mockProducts
            .filter(p => p.speciesId === selectedSpecies.id)
            .map(product => ({
              product,
              supplier: mockSuppliers.find(s => s.id === product.supplierId)!
            }))}
          open={speciesDialogOpen}
          onOpenChange={setSpeciesDialogOpen}
        />
      )}
    </div>
  );
}
