import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useModuleFields, type CustomModule } from '@/hooks/use-module-fields';
import { useProfile } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import type { Database } from '@/integrations/supabase/types';
type Row = Database['public']['Tables']['module_fields']['Row'];
function FieldRow({ row, disabled, onSave, move }: { row: Row; disabled: boolean; onSave: (row: Row) => void; move: (direction: number) => void }) {
  const [draft,setDraft] = useState(row);
  return <div className="flex flex-wrap items-center gap-2 border-b border-border py-3"><Input aria-label="Nome do campo" className="w-48" value={draft.label} disabled={disabled} onChange={e => setDraft({...draft,label:e.target.value})}/><Select value={draft.field_type} disabled={disabled} onValueChange={v => setDraft({...draft,field_type:v})}><SelectTrigger className="w-36" aria-label="Tipo do campo"><SelectValue/></SelectTrigger><SelectContent>{Object.entries({text:'Texto',textarea:'Texto longo',number:'Número',date:'Data',email:'E-mail'}).map(([k,v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent></Select><Switch aria-label={`Obrigatório: ${row.label}`} checked={draft.required} disabled={disabled} onCheckedChange={v => setDraft({...draft,required:v})}/><span className="text-xs">Obrigatório</span><Button variant="ghost" size="icon" title={draft.visible ? 'Ocultar campo' : 'Mostrar campo'} disabled={disabled} onClick={() => { const next={...draft,visible:!draft.visible};setDraft(next);onSave(next); }}>{draft.visible ? <Eye className="size-4"/> : <EyeOff className="size-4"/>}</Button><Button variant="ghost" size="icon" title="Mover acima" disabled={disabled} onClick={() => move(-1)}><ArrowUp className="size-4"/></Button><Button variant="ghost" size="icon" title="Mover abaixo" disabled={disabled} onClick={() => move(1)}><ArrowDown className="size-4"/></Button><Button variant="outline" size="icon" title="Salvar campo" disabled={disabled} onClick={() => onSave(draft)}><Save className="size-4"/></Button></div>;
}
export function ModuleFieldSettings() {
  const [module,setModule]=useState<CustomModule>('clients');const [label,setLabel]=useState('');
  const {data: fields,error}=useModuleFields(module);const {data: me}=useProfile();const qc=useQueryClient();
  const save=useMutation({mutationFn:async (row: Partial<Row>) => {
    if (!me?.isAdmin) throw new Error('Somente administradores podem alterar campos');
    const result=row.id ? await supabase.from('module_fields').update(row).eq('id',row.id).select('id').single() : await supabase.from('module_fields').insert({module,label:label.trim(),position:(fields?.length ?? 0)*10}).select('id').single();
    if(result.error) throw result.error;
  },onSuccess:()=>{setLabel('');qc.invalidateQueries({queryKey:['module_fields']});toast.success('Campo salvo');},onError:(e)=>toast.error(e.message)});
  return <section className="space-y-3"><h2 className="text-base font-semibold">Campos personalizados</h2><Select value={module} onValueChange={v => setModule(v as CustomModule)}><SelectTrigger className="w-52" aria-label="Módulo dos campos"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="clients">Clientes</SelectItem><SelectItem value="technical_reports">Laudos técnicos</SelectItem></SelectContent></Select>{error && <p role="alert" className="text-destructive">Falha ao carregar configurações</p>}{fields?.map((f,i)=><FieldRow key={`${f.id}-${f.label}-${f.position}-${f.visible}`} row={f} disabled={!me?.isAdmin || save.isPending} onSave={row=>save.mutate(row)} move={direction=>{const other=fields[i+direction];if(other) {save.mutate({...f,position:other.position + direction});}}}/>)}{me?.isAdmin && <div className="flex gap-2"><Input aria-label="Novo campo personalizado" placeholder="Nome do novo campo" maxLength={120} value={label} onChange={e=>setLabel(e.target.value)}/><Button disabled={!label.trim() || save.isPending} onClick={()=>save.mutate({})}><Plus className="size-4"/>Adicionar</Button></div>}</section>;
}