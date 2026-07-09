export interface ProductAttributeValueRecord {
  id?: number;
  attributeValueCode: string;
  attributeId?: number;
  attributeName?: string;
  value: string;
  sortOrder?: number;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
}
