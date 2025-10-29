'use client';

import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import type { FilterState } from '@shared/types';
import { mockSpecies } from '@/lib/mock-data';

const grades = ['A+', 'A', 'B+', 'B', 'C'];

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const handleSpeciesToggle = (speciesId: string) => {
    const newSpeciesIds = filters.speciesIds.includes(speciesId)
      ? filters.speciesIds.filter((id) => id !== speciesId)
      : [...filters.speciesIds, speciesId];
    onFiltersChange({ ...filters, speciesIds: newSpeciesIds });
  };

  const handleGradeToggle = (grade: string) => {
    const newGrades = filters.grades.includes(grade)
      ? filters.grades.filter((g) => g !== grade)
      : [...filters.grades, grade];
    onFiltersChange({ ...filters, grades: newGrades });
  };

  return (
    <div className="space-y-6">
      <div>
        <Label className="text-sm font-medium">Species</Label>
        <div className="mt-3 space-y-2">
          {mockSpecies.map((species) => (
            <div key={species.id} className="flex items-center gap-2">
              <Checkbox
                id={`species-${species.id}`}
                checked={filters.speciesIds.includes(species.id)}
                onCheckedChange={() => handleSpeciesToggle(species.id)}
                data-testid={`checkbox-species-${species.id}`}
              />
              <label
                htmlFor={`species-${species.id}`}
                className="text-sm cursor-pointer flex-1"
              >
                {species.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">Grade</Label>
        <div className="mt-3 space-y-2">
          {grades.map((grade) => (
            <div key={grade} className="flex items-center gap-2">
              <Checkbox
                id={`grade-${grade}`}
                checked={filters.grades.includes(grade)}
                onCheckedChange={() => handleGradeToggle(grade)}
                data-testid={`checkbox-grade-${grade}`}
              />
              <label
                htmlFor={`grade-${grade}`}
                className="text-sm cursor-pointer flex-1"
              >
                Grade {grade}
              </label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">
          Price Range (₹{filters.priceRange[0]} - ₹{filters.priceRange[1]})
        </Label>
        <div className="mt-4">
          <Slider
            min={0}
            max={1000}
            step={50}
            value={filters.priceRange}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, priceRange: value as [number, number] })
            }
            data-testid="slider-price-range"
          />
        </div>
      </div>

      <Separator />

      <div>
        <Label className="text-sm font-medium">
          Delivery Radius ({filters.radiusKm}km)
        </Label>
        <div className="mt-4">
          <Slider
            min={10}
            max={300}
            step={10}
            value={[filters.radiusKm]}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, radiusKm: value[0] })
            }
            data-testid="slider-radius"
          />
        </div>
      </div>
    </div>
  );
}
