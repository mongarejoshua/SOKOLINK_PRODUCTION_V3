import { describe, expect, it } from 'vitest';
import { counties } from '@/features/geography/data/counties';
import { towns, getTownsByCounty } from '@/features/geography/data/towns';
import { neighbourhoods } from '@/features/geography/data/neighbourhoods';
import { categories } from '@/features/categories/data/categories';
import { attributes } from '@/features/categories/data/attributes';
import { measurementUnits } from '@/features/categories/data/measurementUnits';
import { vehicleTypes } from '@/features/logistics/data/vehicleTypes';
import { deliveryMethods } from '@/features/logistics/data/deliveryMethods';

describe('F06 Kenyan reference data', () => {
  it('contains exactly 47 unique counties', () => {
    expect(counties).toHaveLength(47);
    expect(new Set(counties.map((county) => county.code)).size).toBe(47);
  });
  it('has towns for every county and valid parent identifiers', () => {
    const countyIds = new Set(counties.map((county) => county.id));
    expect(towns.length).toBeGreaterThanOrEqual(47);
    for (const county of counties)
      expect(getTownsByCounty(county.id).length).toBeGreaterThan(0);
    expect(towns.every((town) => countyIds.has(town.countyId))).toBe(true);
  });
  it('uses unique town and neighbourhood identifiers', () => {
    expect(new Set(towns.map((town) => town.id)).size).toBe(towns.length);
    expect(new Set(neighbourhoods.map((item) => item.id)).size).toBe(
      neighbourhoods.length,
    );
  });
  it('contains the 40 approved category families', () => {
    expect(
      categories.filter((category) => category.parentId === null),
    ).toHaveLength(40);
  });
  it('prevents duplicate category identifiers and slugs', () => {
    expect(new Set(categories.map((category) => category.id)).size).toBe(
      categories.length,
    );
    expect(new Set(categories.map((category) => category.slug)).size).toBe(
      categories.length,
    );
  });
  it('links category records and attributes safely', () => {
    const ids = new Set(categories.map((category) => category.id));
    expect(
      categories.every(
        (category) => category.parentId === null || ids.has(category.parentId),
      ),
    ).toBe(true);
    expect(
      attributes.every((attribute) =>
        attribute.categoryIds.every((id) => ids.has(id)),
      ),
    ).toBe(true);
  });
  it('includes central measurement, vehicle and delivery references', () => {
    expect(measurementUnits.length).toBeGreaterThanOrEqual(21);
    expect(vehicleTypes).toHaveLength(10);
    expect(deliveryMethods.length).toBeGreaterThanOrEqual(6);
  });
});
