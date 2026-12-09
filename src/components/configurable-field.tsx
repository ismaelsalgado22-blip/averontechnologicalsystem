import type { ReactNode } from 'react';
import { Label } from '@/components/ui/label';
import { useCurrentModule, useModuleConfiguration } from '@/hooks/use-module-configuration';
import { EMPTY_CONFIGURATION, nativePreference } from '@/lib/module-configuration';

export function ConfigurableField({ label, fieldKey, children }: { label: string; fieldKey?: string; children: ReactNode }) {
  const module = useCurrentModule();
  const { data, error } = useModuleConfiguration(module);
  const preference = module && fieldKey ? nativePreference(module, fieldKey, data ?? EMPTY_CONFIGURATION) : null;
  if (preference?.visible === false) return null;
  const text = preference ? `${preference.label}${label.includes('*') || preference.required ? ' *' : ''}` : label;
  return <div className="min-w-0 space-y-1.5"><Label className="text-xs uppercase tracking-wide text-muted-foreground">{text}</Label>{children}{error && <p role="alert" className="text-xs text-destructive">Não foi possível carregar a configuração deste campo.</p>}</div>;
}