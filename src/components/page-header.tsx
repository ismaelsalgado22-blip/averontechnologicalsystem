import type { ReactNode } from "react";
import { useState } from 'react';
import { Settings2 } from 'lucide-react';
import { useCurrentModule } from '@/hooks/use-module-configuration';
import { ModuleSettingsPanel } from '@/components/module-settings-panel';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  const module = useCurrentModule();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">{module && <><Button variant="outline" size="icon" title="Configurar módulo" aria-label="Configurar módulo" onClick={() => setOpen(true)}><Settings2/></Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-w-4xl"><DialogHeader><DialogTitle>Configurar módulo</DialogTitle></DialogHeader>{open && <ModuleSettingsPanel initialModule={module}/>}</DialogContent></Dialog></>}{actions}</div>
    </div>
  );
}

export function StatusPill({ label, tone }: { label: string; tone: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}
    >
      {label}
    </span>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="surface-panel flex flex-col items-center gap-1 px-6 py-14 text-center">
      <p className="font-display text-base font-semibold">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}
