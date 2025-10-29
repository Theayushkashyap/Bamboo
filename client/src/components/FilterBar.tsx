import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SlidersHorizontal, X } from 'lucide-react';
import type { FilterState } from '@shared/types';
import { mockSpecies } from '@/lib/mock-data';

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const grades = ['A+', 'A', 'B+', 'B', 'C'];

  const toggleSpecies = (id: string) => {
    const newSpeciesIds = filters.speciesIds.includes(id)
      ? filters.speciesIds.filter((sid) => sid !== id)
      : [...filters.speciesIds, id];
    onFiltersChange({ ...filters, speciesIds: newSpeciesIds });
  };

  const toggleGrade = (grade: string) => {
    const newGrades = filters.grades.includes(grade)
      ? filters.grades.filter((g) => g !== grade)
      : [...filters.grades, grade];
    onFiltersChange({ ...filters, grades: newGrades });
  };

  const clearFilters = () => {
    onFiltersChange({
      speciesIds: [],
      grades: [],
      priceRange: [0, 1000],
      radiusKm: 200,
      searchQuery: '',
    });
  };

  const activeFilterCount =
    filters.speciesIds.length + filters.grades.length + (filters.searchQuery ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <Label className="mb-3 block">Species</Label>
        <div className="flex flex-wrap gap-2">
          {mockSpecies.map((species) => (
            <Badge
              key={species.id}
              variant={filters.speciesIds.includes(species.id) ? 'default' : 'outline'}
              className="cursor-pointer hover-elevate"
              onClick={() => toggleSpecies(species.id)}
              data-testid={`badge-species-${species.id}`}
            >
              {species.name}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-3 block">Grade</Label>
        <div className="flex flex-wrap gap-2">
          {grades.map((grade) => (
            <Badge
              key={grade}
              variant={filters.grades.includes(grade) ? 'default' : 'outline'}
              className="cursor-pointer hover-elevate"
              onClick={() => toggleGrade(grade)}
              data-testid={`badge-grade-${grade}`}
            >
              {grade}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-3 block">
          Price Range: ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
        </Label>
        <Slider
          min={0}
          max={1000}
          step={50}
          value={filters.priceRange}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, priceRange: value as [number, number] })
          }
          data-testid="slider-price"
        />
      </div>

      <div>
        <Label className="mb-3 block">Radius: {filters.radiusKm}km</Label>
        <Slider
          min={10}
          max={300}
          step={10}
          value={[filters.radiusKm]}
          onValueChange={([value]) => onFiltersChange({ ...filters, radiusKm: value })}
          data-testid="slider-radius"
        />
      </div>

      {activeFilterCount > 0 && (
        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={clearFilters}
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      <div className="hidden md:block">
        <div className="sticky top-20 space-y-4 rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Filters</h3>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" data-testid="badge-active-filters">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          <FilterContent />
        </div>
      </div>

      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className="gap-2"
              data-testid="button-filters-mobile"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge variant="secondary">{activeFilterCount}</Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[90vh] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filter Products</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
