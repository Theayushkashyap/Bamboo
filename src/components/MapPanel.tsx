'use client';

import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import type { Supplier } from '@shared/types';

interface MapPanelProps {
  suppliers: Supplier[];
  selectedSupplierId?: string;
  onSupplierSelect?: (supplierId: string) => void;
}

export default function MapPanel({ suppliers, selectedSupplierId, onSupplierSelect }: MapPanelProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    // MapLibre initialization would go here
    // For now, we'll show a placeholder
  }, [suppliers]);

  return (
    <Card className="relative overflow-hidden bg-muted/30" data-testid="map-panel">
      <div ref={mapContainerRef} className="h-[400px] lg:h-[600px] flex items-center justify-center">
        <div className="text-center p-8">
          <MapPin className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">
            Interactive map showing {suppliers.length} suppliers
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            MapLibre GL integration
          </p>
        </div>
      </div>
    </Card>
  );
}
