import { Star, MapPin, Mail, Phone, Building2 } from 'lucide-react';
import type { Supplier } from '@shared/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDistance } from '@/lib/utils/format';

interface SupplierCardProps {
  supplier: Supplier;
  distance?: number;
}

export default function SupplierCard({ supplier, distance }: SupplierCardProps) {
  return (
    <Card className="p-6 space-y-4" data-testid={`card-supplier-${supplier.id}`}>
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Building2 className="h-8 w-8" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold" data-testid={`text-supplier-name-${supplier.id}`}>
            {supplier.name}
          </h3>
          <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
            {supplier.rating && (
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span className="font-medium">{supplier.rating}</span>
              </div>
            )}
            {distance !== undefined && (
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{formatDistance(distance)} away</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {supplier.about && (
        <p className="text-sm text-muted-foreground">{supplier.about}</p>
      )}

      <div className="space-y-2">
        {supplier.gst && (
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" data-testid={`badge-gst-${supplier.id}`}>
              GST: {supplier.gst}
            </Badge>
            <Badge variant="outline">
              Service Radius: {supplier.serviceRadiusKm}km
            </Badge>
          </div>
        )}
      </div>

      <div className="space-y-2 border-t pt-4">
        {supplier.contactEmail && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{supplier.contactEmail}</span>
          </div>
        )}
        {supplier.contactPhone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{supplier.contactPhone}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <Button className="flex-1" data-testid={`button-contact-${supplier.id}`}>
          Contact Supplier
        </Button>
        <Button variant="outline" className="flex-1" data-testid={`button-view-products-${supplier.id}`}>
          View Products
        </Button>
      </div>
    </Card>
  );
}
