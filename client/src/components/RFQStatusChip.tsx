import { Badge } from '@/components/ui/badge';
import type { RFQStatus } from '@shared/types';

interface RFQStatusChipProps {
  status: RFQStatus;
}

const statusConfig: Record<RFQStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  OPEN: { label: 'Open', variant: 'default' },
  QUOTED: { label: 'Quoted', variant: 'secondary' },
  ACCEPTED: { label: 'Accepted', variant: 'default' },
  REJECTED: { label: 'Rejected', variant: 'destructive' },
  EXPIRED: { label: 'Expired', variant: 'outline' },
};

export default function RFQStatusChip({ status }: RFQStatusChipProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
