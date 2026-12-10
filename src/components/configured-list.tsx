import { useEffect, useState, type ReactNode } from 'react';
import { ListFilter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useModuleConfiguration, useSaveModuleConfiguration } from '@/hooks/use-module-configuration';
import { useModuleFields } from '@/hooks/use-module-fields';
import { MODULE_CATALOG, type BusinessModule } from '@/lib/module-catalog';
import { configureRecords, recordValue, EMPTY_CONFIGURATION, type ListPreference } from '@/lib/module-configuration';
import { brl, dateBR, dateTimeBR } from '@/lib/format';

export function ConfiguredList<T extends Record<string, any>>({ module, records, children, actions }: { module: BusinessModule; records: T[]; children: (rows: T[]) => ReactNode; actions?: (row: T) => ReactNode }) {
  const { data, error } = useModuleConfiguration(module); const save = useSaveModuleConfiguration(module);
  const [preferences, setPreferences] = useState<ListPreference>({}); const [expanded, setExpanded] = useState(false);
  const { data: customFields } = useModuleFields(module);
  useEffect(() => { if (data) setPreferences(data.list_preferences); }, [data]);
  const columns = [...MODULE_CATALOG[module].columns, ...(customFields ?? []).filter(f => f.visible).map(f => ({ key: `custom_values.${f.id}`, label: f.label }))];
  const selected = preferences.columns?.length ? preferences.columns : columns.slice(0, 5).map(c => c.key);
  const rows = configureRecords(module, records, preferences);
  const change = (next: Partial<ListPreference>) => setPreferences(p => ({ ...p, ...next }));
  const display = (row: T, key: string) => {
    const value = recordValue(row, key);
    if (value == null || value === '') return '—';
    if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
    if (['total','amount','price','cost','labor_price','discount','travel_fee'].includes(key)) return brl(Number(value));
    if (key === 'scheduled_at') return dateTimeBR(String(value));
    if (key.includes('date') || key === 'valid_until') return dateBR(String(value));
    return String(value);
  };
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center gap-2"><Button variant="outline" size="sm" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}><ListFilter className="size-4"/>Lista e filtros</Button>{error && <p role="alert" className="text-xs text-destructive">Falha ao carregar as preferências da lista.</p>}</div>
    {expanded && <div className="space-y-3 border-y border-border py-4">
      <div className="flex flex-wrap gap-2">
        <Select value={preferences.view ?? 'original'} onValueChange={v => change({ view: v === 'table' ? 'table' : 'original' })}><SelectTrigger className="w-40" aria-label="Visualização da lista"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="original">Padrão</SelectItem><SelectItem value="table">Tabela</SelectItem></SelectContent></Select>
        <Select value={preferences.sort || 'default'} onValueChange={v => change({ sort: v === 'default' ? '' : v })}><SelectTrigger className="w-52" aria-label="Ordenar lista"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="default">Ordem padrão</SelectItem>{columns.map(c => <SelectItem key={c.key} value={c.key}>{c.label}</SelectItem>)}</SelectContent></Select>
        <Select value={preferences.descending ? 'desc' : 'asc'} onValueChange={v => change({ descending: v === 'desc' })}><SelectTrigger className="w-40" aria-label="Sentido da ordem"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="asc">Crescente</SelectItem><SelectItem value="desc">Decrescente</SelectItem></SelectContent></Select>
        <Select value={preferences.filterField || 'none'} onValueChange={v => change({ filterField: v === 'none' ? '' : v })}><SelectTrigger className="w-52" aria-label="Campo do filtro"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="none">Sem filtro adicional</SelectItem>{columns.map(c => <SelectItem key={c.key} value={c.key}>{c.label}</SelectItem>)}</SelectContent></Select>
        <Input className="w-52" aria-label="Valor do filtro" placeholder="Valor do filtro" value={preferences.filterValue ?? ''} onChange={e => change({ filterValue: e.target.value })}/>
        <div className="space-y-1"><label className="text-xs text-muted-foreground">De</label><Input aria-label="Data inicial da lista" type="date" className="w-40" value={preferences.dateFrom ?? ''} onChange={e => change({ dateFrom: e.target.value })}/></div>
        <div className="space-y-1"><label className="text-xs text-muted-foreground">Até</label><Input aria-label="Data final da lista" type="date" className="w-40" value={preferences.dateTo ?? ''} onChange={e => change({ dateTo: e.target.value })}/></div>
      </div>
      <Button size="sm" disabled={save.isPending || Boolean(error)} onClick={() => save.mutate({ ...(data ?? EMPTY_CONFIGURATION), list_preferences: preferences })}>Salvar lista e filtros</Button>
    </div>}
    {preferences.view !== 'table' ? children(rows) : rows.length ? <div className="max-w-full overflow-x-auto border-y border-border"><table className="w-full text-left text-sm"><thead><tr>{selected.map(key => <th key={key} className="border-b border-border px-3 py-3 font-medium">{columns.find(c => c.key === key)?.label ?? key}</th>)}<th className="border-b border-border px-3 py-3">Ações</th></tr></thead><tbody>{rows.map(row => <tr key={row['id']}>{selected.map(key => <td key={key} className="max-w-72 whitespace-pre-wrap break-words border-b border-border px-3 py-3">{display(row, key)}</td>)}<td className="border-b border-border px-3 py-3"><div className="flex flex-wrap gap-2">{actions?.(row)}</div></td></tr>)}</tbody></table></div> : <p className="py-8 text-center text-muted-foreground">Nenhum registro encontrado.</p>}
  </div>;
}