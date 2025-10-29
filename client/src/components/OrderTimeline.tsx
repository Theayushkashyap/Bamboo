import { Check, Circle, X } from 'lucide-react';
import type { FulfillmentStatus } from '@shared/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface OrderTimelineProps {
  status: FulfillmentStatus;
  createdAt: string;
}

const statuses: FulfillmentStatus[] = [
  'PLACED',
  'CONFIRMED',
  'PACKED',
  'SHIPPED',
  'DELIVERED',
];

const statusColors: Record<FulfillmentStatus, string> = {
  PLACED: 'bg-blue-600',
  CONFIRMED: 'bg-indigo-600',
  PACKED: 'bg-purple-600',
  SHIPPED: 'bg-orange-600',
  DELIVERED: 'bg-green-600',
  CANCELLED: 'bg-red-600',
};

const statusLabels: Record<FulfillmentStatus, string> = {
  PLACED: 'Order Placed',
  CONFIRMED: 'Confirmed',
  PACKED: 'Packed',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export default function OrderTimeline({ status, createdAt }: OrderTimelineProps) {
  if (status === 'CANCELLED') {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
          <X className="h-5 w-5" />
        </div>
        <div>
          <p className="font-semibold text-destructive">Order Cancelled</p>
          <p className="text-sm text-muted-foreground">This order has been cancelled</p>
        </div>
      </div>
    );
  }

  const currentIndex = statuses.indexOf(status);

  return (
    <div className="space-y-1" data-testid="timeline-order">
      {statuses.map((s, index) => {
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={s} className="flex items-center gap-3">
            <div className="relative flex flex-col items-center">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors',
                  isCompleted
                    ? `${statusColors[s]} border-transparent text-white`
                    : 'border-border bg-background text-muted-foreground'
                )}
                data-testid={`status-${s}`}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Circle className="h-3 w-3" />
                )}
              </div>
              {index < statuses.length - 1 && (
                <div
                  className={cn(
                    'h-8 w-0.5',
                    isCompleted ? statusColors[s] : 'bg-border'
                  )}
                />
              )}
            </div>
            <div className="flex-1 pb-8">
              <p
                className={cn(
                  'font-medium',
                  isCompleted ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                {statusLabels[s]}
              </p>
              {isCurrent && (
                <Badge variant="secondary" className="mt-1">
                  Current Status
                </Badge>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
