import { useState } from 'react';
import MapPanel from '../MapPanel';
import { mockSuppliers } from '@/lib/mock-data';

export default function MapPanelExample() {
  const [selected, setSelected] = useState<string>();

  return (
    <div className="h-96 w-full">
      <MapPanel
        suppliers={mockSuppliers}
        onMarkerClick={setSelected}
        selectedSupplierId={selected}
      />
    </div>
  );
}
