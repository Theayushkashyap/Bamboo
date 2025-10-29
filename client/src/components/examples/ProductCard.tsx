import ProductCard from '../ProductCard';
import { mockProducts, mockSuppliers, mockSpecies } from '@/lib/mock-data';

export default function ProductCardExample() {
  const product = mockProducts[0];
  const supplier = mockSuppliers.find((s) => s.id === product.supplierId)!;
  const species = mockSpecies.find((s) => s.id === product.speciesId)!;

  return (
    <div className="max-w-sm">
      <ProductCard product={product} supplier={supplier} species={species} distance={15.3} />
    </div>
  );
}
