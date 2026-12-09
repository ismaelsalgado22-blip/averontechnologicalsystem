import { MODULE_CATALOG, type BusinessModule } from './module-catalog';

export type FieldPreference = { label?: string; visible?: boolean; required?: boolean; pdf?: boolean };
export type ListPreference = { view?: 'original' | 'table'; columns?: string[]; sort?: string; descending?: boolean; filterField?: string; filterValue?: string; dateFrom?: string; dateTo?: string };
export type PdfPreference = { sections?: Record<string, boolean>; notes?: string; payment?: string; terms?: string };
export type ModuleConfiguration = { fields: Record<string, FieldPreference>; list_preferences: ListPreference; pdf_preferences: PdfPreference };
export const EMPTY_CONFIGURATION: ModuleConfiguration = { fields: {}, list_preferences: {}, pdf_preferences: {} };
export type AccessAction = 'view' | 'create' | 'edit' | 'delete';
export type ModuleAccess = { can_view: boolean; can_create: boolean; can_edit: boolean; can_delete: boolean };
export function allowedAction(access: ModuleAccess | undefined, action: AccessAction, administrator = false) {
  if (administrator) return true;
  if (!access) return true;
  return access.can_view && access[`can_${action}`];
}
export function recordValue(record: Record<string, unknown>, key: string): unknown {
  let value: unknown = record;
  for (const part of key.split('.')) {
    if (!value || typeof value !== 'object') return undefined;
    value = (value as Record<string, unknown>)[part];
  }
  return value;
}
export function configureRecords<T extends Record<string, unknown>>(module: BusinessModule, rows: T[], preferences: ListPreference): T[] {
  const dateKey = MODULE_CATALOG[module].date;
  const result = rows.filter(row => {
    const date = String(recordValue(row, dateKey) ?? '').slice(0, 10);
    if (preferences.dateFrom && date < preferences.dateFrom) return false;
    if (preferences.dateTo && date > preferences.dateTo) return false;
    if (preferences.filterField && preferences.filterValue && !String(recordValue(row, preferences.filterField) ?? '').toLocaleLowerCase('pt-BR').includes(preferences.filterValue.toLocaleLowerCase('pt-BR'))) return false;
    return true;
  });
  if (!preferences.sort) return result;
  const key = preferences.sort;
  return result.sort((a, b) => {
    const x = recordValue(a, key); const y = recordValue(b, key);
    const compared = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'pt-BR', { numeric: true });
    return (preferences.descending ? -1 : 1) * compared;
  });
}
export function nativePreference(module: BusinessModule, key: string, config: ModuleConfiguration) {
  const field = MODULE_CATALOG[module].fields.find(f => f.key === key);
  const preference = config.fields[key] ?? {};
  return { label: preference.label?.trim() || field?.label || key, visible: field?.locked ? true : preference.visible !== false, required: preference.required === true, pdf: preference.pdf !== false };
}