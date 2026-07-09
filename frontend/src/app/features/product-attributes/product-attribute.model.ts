export interface ProductAttributeRecord {
  id?: number;
  attributeCode: string;
  attributeName: string;
  inputType: string;
  description?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
}
