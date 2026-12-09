import type { ReactNode } from 'react';
import { useCurrentModule, useModuleAccess } from '@/hooks/use-module-configuration';
import { MODULE_CATALOG } from '@/lib/module-catalog';

export function ModuleBoundary({ children }: { children: ReactNode }) {
  const module = useCurrentModule(); const access = useModuleAccess();
  if (!module) return children;
  if (access.error) return <p role="alert" className="text-destructive">Não foi possível verificar suas permissões. Tente novamente.</p>;
  if (!access.ready) return <p className="text-muted-foreground">Carregando permissões…</p>;
  if (!access.can(module, 'view')) return <div className="space-y-2"><h1 className="text-2xl font-bold">{MODULE_CATALOG[module].label}</h1><p className="text-muted-foreground">Acesso não autorizado para sua conta.</p></div>;
  return children;
}