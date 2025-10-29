import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Search, MapPin, Leaf, Shield, TrendingUp, Users } from 'lucide-react';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import BambooDecoration from '@/components/BambooDecoration';

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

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
      </main>

      <AppFooter />
    </div>
  );
}
