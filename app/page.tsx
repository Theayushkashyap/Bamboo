'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Leaf, Shield, TrendingUp, Users, Package, CheckCircle, ArrowRight, Star } from 'lucide-react';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import BambooDecoration from '@/components/BambooDecoration';
import { mockProducts, mockSpecies, mockSuppliers } from '@/lib/mock-data';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/discover');
  };

  const handleDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => router.push('/discover'),
        () => router.push('/discover')
      );
    } else {
      router.push('/discover');
    }
  };

  const stats = [
    { label: 'Active Suppliers', value: '500+', icon: Users },
    { label: 'Product Varieties', value: '50+', icon: Package },
    { label: 'Cities Covered', value: '100+', icon: MapPin },
    { label: 'Orders Completed', value: '10K+', icon: CheckCircle },
  ];

  const speciesImages: Record<string, string> = {
    '1': '/images/species/moso_bamboo_forest_g_3439810a.jpg',
    '2': '/images/species/guadua_bamboo_constr_46d39ab2.jpg',
    '3': '/images/species/giant_tropical_bambo_1c20765a.jpg',
    '4': '/images/species/bambusa_clumping_bam_5523be7b.jpg',
    '5': '/images/species/phyllostachys_bamboo_5035b456.jpg',
    '6': '/images/species/black_bamboo_dark_ti_42c36584.jpg',
  };

  const popularSpecies = mockSpecies.slice(0, 4);
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Construction Manager',
      content: 'Found quality bamboo suppliers within 50km. Saved 30% on procurement costs!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Furniture Manufacturer',
      content: 'The RFQ system made bulk ordering so simple. Excellent platform!',
      rating: 5,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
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

        {/* Stats Section */}
        <section className="border-b py-12 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="mt-3 text-3xl font-bold">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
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

        {/* How It Works */}
        <section className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="text-center text-3xl font-bold">How It Works</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { step: '1', title: 'Search & Discover', desc: 'Find suppliers by location, species, and grade' },
                { step: '2', title: 'Compare & Order', desc: 'Compare prices and place orders directly' },
                { step: '3', title: 'Track & Receive', desc: 'Monitor delivery status in real-time' },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Species */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold">Popular Bamboo Species</h2>
              <Link href="/discover">
                <Button variant="ghost" data-testid="button-view-all-species">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {popularSpecies.map((species) => (
                <Card key={species.id} className="overflow-hidden hover-elevate cursor-pointer">
                  <div className="aspect-[4/3] relative overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                    {speciesImages[species.id] ? (
                      <Image
                        src={speciesImages[species.id]}
                        alt={species.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Leaf className="h-16 w-16 text-primary/40" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{species.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {species.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <h2 className="text-center text-3xl font-bold">What Our Users Say</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {testimonials.map((testimonial, i) => (
                <Card key={i} className="p-6">
                  <div className="flex gap-1 text-yellow-500">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="mt-4">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden border-t py-20 bg-primary text-primary-foreground">
          <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to Transform Your Bamboo Sourcing?
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Join hundreds of businesses already using our platform
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/discover">
                <Button size="lg" variant="secondary" data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/seller">
                <Button size="lg" variant="outline" className="border-primary-foreground/20 bg-transparent hover:bg-primary-foreground/10" data-testid="button-become-supplier">
                  Become a Supplier
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
