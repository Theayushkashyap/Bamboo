import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import type { Supplier, GeoPoint } from '@shared/types';
import { Card } from '@/components/ui/card';
import { MapPinOff } from 'lucide-react';

interface MapPanelProps {
  suppliers: Supplier[];
  center?: GeoPoint;
  onMarkerClick?: (supplierId: string) => void;
  selectedSupplierId?: string;
}

export default function MapPanel({
  suppliers,
  center = { lat: 12.9716, lng: 77.5946 },
  onMarkerClick,
  selectedSupplierId,
}: MapPanelProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markers = useRef<Map<string, maplibregl.Marker>>(new Map());
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    try {
      map.current = new maplibregl.Map({
        container: mapContainer.current,
        style: {
          version: 8,
          sources: {
            'osm-tiles': {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap contributors',
            },
          },
          layers: [
            {
              id: 'osm-tiles',
              type: 'raster',
              source: 'osm-tiles',
              minzoom: 0,
              maxzoom: 19,
            },
          ],
        },
        center: [center.lng, center.lat],
        zoom: 10,
      });

      map.current.addControl(new maplibregl.NavigationControl(), 'top-right');
    } catch (error) {
      console.error('Map initialization failed:', error);
      setMapError(true);
    }

    return () => {
      markers.current.forEach((marker) => marker.remove());
      markers.current.clear();
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (!map.current || mapError) return;

    markers.current.forEach((marker) => marker.remove());
    markers.current.clear();

    suppliers.forEach((supplier) => {
      const el = document.createElement('div');
      el.className = 'cursor-pointer';
      el.innerHTML = `
        <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg border-2 border-white ${
          selectedSupplierId === supplier.id ? 'ring-2 ring-primary' : ''
        }">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
      `;

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([supplier.warehouse.lng, supplier.warehouse.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 25 }).setHTML(
            `<div class="p-2"><strong>${supplier.name}</strong><br/>${supplier.about || ''}</div>`
          )
        )
        .addTo(map.current!);

      el.addEventListener('click', () => {
        onMarkerClick?.(supplier.id);
      });

      markers.current.set(supplier.id, marker);
    });
  }, [suppliers, onMarkerClick, selectedSupplierId, mapError]);

  useEffect(() => {
    if (!map.current || !selectedSupplierId || mapError) return;

    const supplier = suppliers.find((s) => s.id === selectedSupplierId);
    if (supplier) {
      map.current.flyTo({
        center: [supplier.warehouse.lng, supplier.warehouse.lat],
        zoom: 12,
        duration: 1000,
      });
    }
  }, [selectedSupplierId, suppliers, mapError]);

  if (mapError) {
    return (
      <Card className="flex h-full items-center justify-center p-12">
        <div className="text-center">
          <MapPinOff className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            Map unavailable. Showing supplier list only.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div
      ref={mapContainer}
      className="h-full w-full rounded-lg"
      data-testid="map-panel"
    />
  );
}
