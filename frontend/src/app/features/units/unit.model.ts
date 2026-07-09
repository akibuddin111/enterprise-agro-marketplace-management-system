export interface UnitRecord {
  id?: number;
  unitCode: string;
  unitName: string;
  shortName?: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'DELETED';
}
