import { useState } from 'react';
import FilterBar from '../FilterBar';
import type { FilterState } from '@shared/types';

export default function FilterBarExample() {
  const [filters, setFilters] = useState<FilterState>({
    speciesIds: [],
    grades: [],
    priceRange: [0, 1000],
    radiusKm: 200,
    searchQuery: '',
  });

  return (
    <div className="max-w-xs">
      <FilterBar filters={filters} onFiltersChange={setFilters} />
    </div>
  );
}
