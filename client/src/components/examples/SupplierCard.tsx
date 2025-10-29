import SupplierCard from '../SupplierCard';
import { mockSuppliers } from '@/lib/mock-data';

export default function SupplierCardExample() {
  return (
    <div className="max-w-lg">
      <SupplierCard supplier={mockSuppliers[0]} distance={15.3} />
    </div>
  );
}
