import { MODULE_CATALOG, type BusinessModule } from './module-catalog';
import type { ModuleConfiguration } from './module-configuration';
const aliases: Record<string, string> = {
  'Problema relatado pelo cliente': 'reported_problem', 'Problema relatado': 'reported_problem', 'Diagnóstico técnico': 'diagnosis', 'Diagnóstico': 'diagnosis', 'Corrente do compressor': 'compressor_current', 'Gás refrigerante': 'refrigerant', 'Quantidade de gás': 'refrigerant_amount', 'Estado geral': 'general_condition', 'Corrente elétrica': 'current_reading', 'Estado do fluido refrigerante': 'refrigerant_state', 'Recomendação técnica': 'recommendation', 'Causa provável do problema': 'probable_cause', 'Data do serviço': 'service_date', 'Início da garantia': 'start_date', 'Prazo': 'days', 'Condições': 'conditions', 'Validade do orçamento': 'valid_until', 'Local da inspeção': 'location', 'Tipo de atendimento': 'service_type',
};
export function pdfField(module: BusinessModule, label: string, config?: ModuleConfiguration) {
  const field = MODULE_CATALOG[module].fields.find(f => f.label === label);
  let key = field?.key ?? aliases[label];
  if (module === 'budgets' && label === 'Problema relatado') key = 'problem_description';
  if (module === 'technical_reports' && label === 'Técnico responsável') key = 'technician_name';
  const preference = key ? config?.fields[key] : undefined;
  return { visible: preference?.pdf !== false, label: preference?.label?.trim() || label };
}
export function pdfSectionVisible(config: ModuleConfiguration | undefined, section: string) { return config?.pdf_preferences.sections?.[section] !== false; }