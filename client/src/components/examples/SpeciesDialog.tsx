import { useState } from 'react';
import SpeciesDialog from '../SpeciesDialog';
import { Button } from '@/components/ui/button';
import { mockSpecies, mockProducts, mockSuppliers } from '@/lib/mock-data';

export default function SpeciesDialogExample() {
  const [open, setOpen] = useState(false);
  const species = mockSpecies[0];
  const products = mockProducts
    .filter(p => p.speciesId === species.id)
    .slice(0, 5)
    .map(product => ({
      product,
      supplier: mockSuppliers.find(s => s.id === product.supplierId)!
    }));

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        Open Species Dialog
      </Button>
      <SpeciesDialog
        species={species}
        products={products}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
