import { useState, useMemo } from 'react';
import AppHeader from '@/components/AppHeader';
import AppFooter from '@/components/AppFooter';
import FilterBar from '@/components/FilterBar';
import ProductCard from '@/components/ProductCard';
import MapPanel from '@/components/MapPanel';
import BambooDecoration from '@/components/BambooDecoration';
import { Button } from '@/components/ui/button';
import { Map, List } from 'lucide-react';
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
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>();

  const userLocation = useSessionStore((state) => state.userLocation);

  const filteredProducts = useMemo(() => {
    return mockProducts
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
      })
      .sort((a, b) => {
        if (a.distance !== undefined && b.distance !== undefined) {
          return a.distance - b.distance;
        }
        return 0;
      });
  }, [filters, userLocation]);

  const suppliersInView = useMemo(() => {
    const supplierIds = new Set(filteredProducts.map((p) => p.supplier.id));
    return mockSuppliers.filter((s) => supplierIds.has(s.id));
  }, [filteredProducts]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />

      <main className="flex-1">
        <div className="border-b bg-card px-4 py-4 md:px-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Discover Suppliers</h1>
              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} products available
              </p>
            </div>
            <div className="flex gap-2 md:hidden">
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
                data-testid="button-view-list"
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'split' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('split')}
                data-testid="button-view-map"
              >
                <Map className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-6 md:px-6">
          <div className="absolute -left-4 top-20 h-32 w-16 opacity-10 hidden xl:block">
            <BambooDecoration />
          </div>
          <div className="flex gap-6">
            <aside className="w-64 shrink-0">
              <FilterBar filters={filters} onFiltersChange={setFilters} />
            </aside>

            <div className="flex flex-1 gap-6">
              <div
                className={`flex-1 ${
                  viewMode === 'split' ? 'hidden lg:block' : ''
                }`}
              >
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                  <div className="py-20 text-center">
                    <p className="text-muted-foreground">
                      No products found. Try adjusting your filters.
                    </p>
                  </div>
                )}
              </div>

              {viewMode === 'split' && (
                <div className="hidden lg:block lg:w-[500px] xl:w-[600px]">
                  <div className="sticky top-20 h-[calc(100vh-8rem)]">
                    <MapPanel
                      suppliers={suppliersInView}
                      center={userLocation || undefined}
                      onMarkerClick={setSelectedSupplierId}
                      selectedSupplierId={selectedSupplierId}
                    />
                  </div>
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
