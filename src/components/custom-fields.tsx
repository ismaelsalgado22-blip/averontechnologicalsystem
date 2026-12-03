import { useModuleFields, type CustomModule } from '@/hooks/use-module-fields';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
export function CustomFields({ module, values, onChange }: { module: CustomModule; values: Record<string,string>; onChange: (values: Record<string,string>) => void }) {
  const { data, error } = useModuleFields(module);
  if (error) return <p role="alert" className="text-destructive">Não foi possível carregar os campos personalizados.</p>;
  return <div className="grid gap-3 sm:grid-cols-2">{data?.filter(f => f.visible).map(f => <div key={f.id} className="space-y-1.5"><Label htmlFor={`custom-${f.id}`}>{f.label}{f.required ? ' *' : ''}</Label>{f.field_type === 'textarea' ? <Textarea id={`custom-${f.id}`} value={values[f.id] ?? ''} maxLength={4000} onChange={e => onChange({...values,[f.id]:e.target.value})}/> : <Input id={`custom-${f.id}`} type={f.field_type === 'text' ? 'text' : f.field_type} value={values[f.id] ?? ''} maxLength={4000} onChange={e => onChange({...values,[f.id]:e.target.value})}/>}</div>)}</div>;
}
export function CustomValues({ module, values }: { module: CustomModule; values: unknown }) {
  const { data } = useModuleFields(module);
  const map = values && typeof values === 'object' ? values as Record<string,unknown> : {};
  return <dl className="space-y-1 text-xs">{data?.filter(f => f.visible && String(map[f.id] ?? '').trim()).map(f => <div key={f.id} className="break-words"><dt className="text-muted-foreground">{f.label}</dt><dd>{String(map[f.id])}</dd></div>)}</dl>;
}