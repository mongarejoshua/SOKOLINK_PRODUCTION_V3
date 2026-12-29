export type AttributeType =
  | 'text'
  | 'number'
  | 'decimal'
  | 'boolean'
  | 'single-selection'
  | 'multiple-selection'
  | 'date'
  | 'measurement'
  | 'structured-specifications';

export type CategoryRestriction =
  | 'allowed'
  | 'restricted'
  | 'approval-required'
  | 'prohibited'
  | 'under-review';

export interface Category {
  id: string;
  parentId: string | null;
  slug: string;
  nameEn: string;
  nameSw: string;
  icon: string;
  order: number;
  active: boolean;
  restriction: CategoryRestriction;
  complianceNotes?: string;
}

export interface ProductAttributeOption {
  value: string;
  labelEn: string;
  labelSw: string;
}

export interface ProductAttributeDefinition {
  id: string;
  categoryIds: readonly string[];
  key: string;
  labelEn: string;
  labelSw: string;
  type: AttributeType;
  required: boolean;
  searchable: boolean;
  filterable: boolean;
  unitId?: string;
  options?: readonly ProductAttributeOption[];
  minimum?: number;
  maximum?: number;
  helpText?: string;
  helpTextSw?: string;
}
