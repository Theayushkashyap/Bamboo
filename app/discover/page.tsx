'use client';

import { useState, useMemo } from 'react';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import FilterBar from '@/components/FilterBar';
import ProductCard from '@/components/ProductCard';
import MapPanel from '@/components/MapPanel';
import BambooDecoration from '@/components/BambooDecoration';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Map, List, SlidersHorizontal, Package } from 'lucide-react';
import type { FilterState } from '@shared/types';
import { mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';
import { useSessionStore } from '@/stores/session';
import { calculateDistance } from '@/lib/utils/distance';

export default function Discover() {
  const [filters, setFilters] = useState<FilterState>({
    speciesIds: [],
    grades: [],
    priceRange: [0, 1000],
    radiusKm: 200,
    searchQuery: '',
  });
  const [viewMode, setViewMode] = useState<'split' | 'list'>('split');
  const [sortBy, setSortBy] = useState<'distance' | 'price-low' | 'price-high'>('distance');
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>();
  const [showFilters, setShowFilters] = useState(true);

  const userLocation = useSessionStore((state) => state.userLocation);

  const filteredProducts = useMemo(() => {
    const filtered = mockProducts
      .filter((product) => {
        if (filters.speciesIds.length > 0 && !filters.speciesIds.includes(product.speciesId)) {
          return false;
        }
        if (filters.grades.length > 0 && !filters.grades.includes(product.grade)) {
          return false;
        }
        if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
          return false;
        }

        if (userLocation) {
          const supplier = mockSuppliers.find((s) => s.id === product.supplierId);
          if (supplier) {
            const distance = calculateDistance(userLocation, supplier.warehouse);
            if (distance > filters.radiusKm) {
              return false;
            }
          }
        }

        return product.active;
      })
      .map((product) => {
        const supplier = mockSuppliers.find((s) => s.id === product.supplierId)!;
        const species = mockSpecies.find((s) => s.id === product.speciesId)!;
        const distance = userLocation
          ? calculateDistance(userLocation, supplier.warehouse)
          : undefined;
        return { product, supplier, species, distance };
      });

    return filtered.sort((a, b) => {
      if (sortBy === 'distance') {
        if (a.distance !== undefined && b.distance !== undefined) {
          return a.distance - b.distance;
        }
        return 0;
      } else if (sortBy === 'price-low') {
        return a.product.price - b.product.price;
      } else if (sortBy === 'price-high') {
        return b.product.price - a.product.price;
      }
      return 0;
    });
  }, [filters, userLocation, sortBy]);

  const suppliersInView = useMemo(() => {
    const supplierIds = new Set(filteredProducts.map((p) => p.supplier.id));
    return mockSuppliers.filter((s) => supplierIds.has(s.id));
  }, [filteredProducts]);

  const activeFiltersCount = 
    filters.speciesIds.length + 
    filters.grades.length + 
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold">Discover Bamboo Products</h1>
                <p className="mt-2 text-muted-foreground">
                  Browse from {filteredProducts.length} available products • {suppliersInView.length} suppliers nearby
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  onClick={() => setViewMode('list')}
                  data-testid="button-view-list"
                  className="gap-2"
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List</span>
                </Button>
                <Button
                  variant={viewMode === 'split' ? 'default' : 'outline'}
                  onClick={() => setViewMode('split')}
                  data-testid="button-view-map"
                  className="gap-2"
                >
                  <Map className="h-4 w-4" />
                  <span className="hidden sm:inline">Map</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-6 md:px-6">
          <div className="absolute -left-4 top-20 h-48 w-24 opacity-30 hidden xl:block">
            <BambooDecoration />
          </div>
          
          <div className="flex gap-6">
            {showFilters && (
              <aside className="w-72 shrink-0 hidden md:block">
                <div className="sticky top-20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
                      <h2 className="font-semibold">Filters</h2>
                    </div>
                    {activeFiltersCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFilters({
                          speciesIds: [],
                          grades: [],
                          priceRange: [0, 1000],
                          radiusKm: 200,
                          searchQuery: '',
                        })}
                        data-testid="button-clear-filters"
                      >
                        Clear all
                      </Button>
                    )}
                  </div>
                  <FilterBar filters={filters} onFiltersChange={setFilters} />
                </div>
              </aside>
            )}

            <div className="flex-1 min-w-0">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="md:hidden gap-2"
                    onClick={() => setShowFilters(!showFilters)}
                    data-testid="button-toggle-filters"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                    {activeFiltersCount > 0 && ` (${activeFiltersCount})`}
                  </Button>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>{filteredProducts.length} products</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
                  <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                    <SelectTrigger className="w-40" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="distance">Distance</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {viewMode === 'split' && (
                <div className="mb-6">
                  <MapPanel
                    suppliers={suppliersInView}
                    selectedSupplierId={selectedSupplierId}
                    onSupplierSelect={setSelectedSupplierId}
                  />
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map(({ product, supplier, species, distance }) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    supplier={supplier}
                    species={species}
                    distance={distance}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-16 text-center">
                  <Package className="mx-auto h-16 w-16 text-muted-foreground/50" />
                  <h3 className="mt-4 text-lg font-semibold">No products found</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Try adjusting your filters or increasing the delivery radius
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
