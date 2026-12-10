import { useModuleFields } from "@/hooks/use-module-fields";
import { ConfiguredList } from "@/components/configured-list";
import { useModuleAccess, useModuleConfiguration } from "@/hooks/use-module-configuration";
import { CustomFields, CustomValues } from "@/components/custom-fields";
import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FileDown, Pencil, Plus, Search, Trash2, Wrench } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, StatusPill, EmptyState } from "@/components/page-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Field } from "./clientes.index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BUDGET_STATUS, addDays, brl, dateBR, num, today } from "@/lib/format";
import { budgetPdf } from "@/lib/pdf";
import { useCompany, FALLBACK_COMPANY, companyLogo } from "@/hooks/use-company";
import { usePdfViewer } from "@/components/pdf-view";
import { DeleteButton } from "@/components/delete-button";

export const Route = createFileRoute("/_authenticated/orcamentos")({
  head: () => ({
    meta: [
      { title: "Orçamentos | Averon" },
      { name: "description", content: "Crie orçamentos numerados com peças, mão de obra, taxa de deslocamento e envio por WhatsApp." },
      { property: "og:title", content: "Orçamentos | Averon" },
      { property: "og:description", content: "Orçamentos profissionais em PDF com aprovação e conversão em ordem de serviço." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BudgetsPage,
});

type Item = {
  kind: "servico" | "peca";
  description: string;
  quantity: string;
  unit_price: string;
  product_id?: string | null;
  service_id?: string | null;
};

const emptyForm = {
  client_id: "",
  equipment_id: "",
  issue_date: today(),
  valid_until: addDays(today(), 15),
  problem_description: "",
  discount: "0",
  travel_fee: "0",
  payment_conditions: "",
  deadline: "",
  notes: "",
};

function BudgetsPage() {
  const qc = useQueryClient();
  const { data: customFields } = useModuleFields("budgets");
  const access = useModuleAccess();
  const { data: moduleConfiguration } = useModuleConfiguration("budgets");
  const [customValues, setCustomValues] = useState<Record<string,string>>({});

  const { data: company } = useCompany();
  const pdf = usePdfViewer();
  const [manualTotal, setManualTotal] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("todos");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [items, setItems] = useState<Item[]>([]);

  const { data: budgets } = useQuery({
    queryKey: ["budgets"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("budgets")
        .select("*, clients(name, phone, whatsapp), equipment(type, brand, model)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: clients } = useQuery({
    queryKey: ["clients"],
    queryFn: async () => (await supabase.from("clients").select("id, name, phone, whatsapp").order("name")).data ?? [],
  });
  const { data: equipment } = useQuery({
    queryKey: ["equipment", "all"],
    queryFn: async () => (await supabase.from("equipment").select("id, client_id, type, brand, model")).data ?? [],
  });
  const { data: services } = useQuery({
    queryKey: ["services", "active"],
    queryFn: async () =>
      (await supabase.from("services").select("id, name, labor_price").eq("active", true).order("name")).data ?? [],
  });
  const { data: products } = useQuery({
    queryKey: ["products", "list"],
    queryFn: async () => (await supabase.from("products").select("id, name, price, unit").order("name")).data ?? [],
  });

  const laborTotal = items
    .filter((i) => i.kind === "servico")
    .reduce((a, i) => a + num(i.quantity) * num(i.unit_price), 0);
  const itemsTotal = items
    .filter((i) => i.kind === "peca")
    .reduce((a, i) => a + num(i.quantity) * num(i.unit_price), 0);
  const computedTotal = Math.max(0, laborTotal + itemsTotal + num(form.travel_fee) - num(form.discount));
  const total = manualTotal.trim() !== "" ? num(manualTotal) : computedTotal;

  const save = useMutation({
    mutationFn: async () => {
      if (!form.client_id) throw new Error("Selecione o cliente");
      if (!items.length) throw new Error("Adicione pelo menos um item ao orçamento");
      const { data, error } = await supabase.rpc('save_budget', {
        ...(editId ? { budget_id: editId } : {}),
        payload: { custom_values: customValues, client_id: form.client_id, equipment_id: form.equipment_id || null, issue_date: form.issue_date, valid_until: form.valid_until || null, problem_description: form.problem_description || null, discount: num(form.discount), travel_fee: num(form.travel_fee), labor_total: laborTotal, items_total: itemsTotal, total, payment_conditions: form.payment_conditions || null, deadline: form.deadline || null, notes: form.notes || null },
        items: items.map(i => ({ kind: i.kind, description: i.description, quantity: num(i.quantity), unit_price: num(i.unit_price), product_id: i.product_id || null, service_id: i.service_id || null })),
      });
      if (error) throw error;
      if (!data) throw new Error("Não foi possível salvar o orçamento");
    },
    onSuccess: () => {
      toast.success(editId ? "Orçamento atualizado" : "Orçamento criado");
      setOpen(false);
      setForm(emptyForm); setCustomValues({});
      setItems([]);
      setManualTotal("");
      setEditId(null);
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
    onError: (e: any) => toast.error(e.message ?? "Falha ao salvar orçamento"),
  });

  const changeStatus = useMutation({
    mutationFn: async ({ id, value }: { id: string; value: string }) => {
      const { error } = await supabase.from("budgets").update({ status: value as any }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Status atualizado");
      qc.invalidateQueries({ queryKey: ["budgets"] });
    },
    onError: () => toast.error("Falha ao atualizar status"),
  });

  const convert = useMutation({
    mutationFn: async (budget: any) => {
      const { error } = await supabase.rpc('convert_budget', { budget: budget.id });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Ordem de serviço gerada a partir do orçamento");
      qc.invalidateQueries({ queryKey: ["work_orders"] });
    },
    onError: (e: any) => toast.error(e.message ?? "Falha ao converter orçamento"),
  });

  const buildPdf = async (budget: any) => {
    const { data: bItems, error: itemsError } = await supabase.from("budget_items").select("*").eq("budget_id", budget.id);
    if (itemsError) throw itemsError;
    const { data: client, error: clientError } = await supabase.from("clients").select("*").eq("id", budget.client_id).maybeSingle();
    if (clientError) throw clientError;
    const eq = budget.equipment_id
      ? (await supabase.from("equipment").select("*").eq("id", budget.equipment_id).maybeSingle()).data
      : null;
    return await budgetPdf({
      configuration: moduleConfiguration,
      customFields: customFields ?? [],
      company: company ?? FALLBACK_COMPANY,
      logo: await companyLogo(company),
      budget,
      items: bItems ?? [],
      client,
      equipment: eq,
    });
  };

  const downloadPdf = (item: any) => pdf.show(() => buildPdf(item));

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (budgets ?? []).filter((b: any) => {
      const okStatus = status === "todos" || b.status === status;
      const okTerm =
        !term ||
        [b.number, b.clients?.name, b.problem_description]
          .filter(Boolean)
          .some((v: string) => String(v).toLowerCase().includes(term));
      return okStatus && okTerm;
    });
  }, [budgets, q, status]);

  const set = (k: keyof typeof emptyForm, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const clientEquip = (equipment ?? []).filter((e: any) => e.client_id === form.client_id);

  const openEdit = async (budget: any) => {
    const { data, error } = await supabase.from("budget_items").select("*").eq("budget_id", budget.id);
    if (error) {
      toast.error("Não foi possível carregar os itens do orçamento");
      return;
    }
    setForm({
      client_id: budget.client_id,
      equipment_id: budget.equipment_id ?? "",
      issue_date: budget.issue_date,
      valid_until: budget.valid_until ?? "",
      problem_description: budget.problem_description ?? "",
      discount: String(budget.discount ?? 0),
      travel_fee: String(budget.travel_fee ?? 0),
      payment_conditions: budget.payment_conditions ?? "",
      deadline: budget.deadline ?? "",
      notes: budget.notes ?? "",
    });
    const nextItems: Item[] = (data ?? []).map((item: any) => ({
      kind: item.kind === "peca" ? "peca" : "servico",
      description: item.description,
      quantity: String(item.quantity),
      unit_price: String(item.unit_price),
      product_id: item.product_id,
      service_id: item.service_id,
    }));
    setItems(nextItems);
    const calculated = Math.max(0, nextItems.reduce((sum, item) => sum + num(item.quantity) * num(item.unit_price), 0) + num(budget.travel_fee) - num(budget.discount));
    setManualTotal(Math.abs(Number(budget.total) - calculated) > 0.005 ? String(budget.total) : "");
    setCustomValues(budget.custom_values ?? {});
    setEditId(budget.id);
    setOpen(true);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Orçamentos"
        description="Monte propostas com peças e mão de obra, envie por WhatsApp e converta em OS."
        actions={
          <Button disabled={!access.can("budgets", "create")}
            onClick={() => {
              setForm(emptyForm); setCustomValues({});
              setItems([]);
              setManualTotal("");
              setEditId(null);
              setOpen(true);
            }}
          >
            <Plus className="size-4" />
            Novo orçamento
          </Button>
        }
      />

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por número, cliente ou problema"
            className="pl-9"
            maxLength={80}
          />
        </div>
        <Select value={status ?? ""} onValueChange={setStatus}>
          <SelectTrigger className="sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os status</SelectItem>
            {Object.entries(BUDGET_STATUS).map(([k, v]) => (
              <SelectItem key={k} value={k}>
                {v.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ConfiguredList module="budgets" records={filtered} actions={row => <><Button size="sm" variant="outline" disabled={!access.can("budgets", "edit")} onClick={() => openEdit(row)}>Editar</Button><Button size="sm" variant="outline" onClick={() => downloadPdf(row)}>PDF</Button><DeleteButton table="budgets" id={row.id} what="Registro" invalidate={["budgets"]}/></>}>{configured => <>
      {configured.length === 0 ? (
        <EmptyState title="Nenhum orçamento encontrado" description="Crie o primeiro orçamento para começar." />
      ) : (
        <div className="space-y-3">
          {configured.map((b: any) => (
            <div key={b.id} className="surface-panel p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base font-bold">{b.number}</span>
                    <StatusPill label={BUDGET_STATUS[b.status]?.label ?? b.status} tone={BUDGET_STATUS[b.status]?.tone ?? ""} />
                  </div>
                  <p className="text-sm font-semibold">{b.clients?.name}</p><CustomValues module="budgets" values={b.custom_values}/>
                  <p className="text-xs text-muted-foreground">
                    Emitido {dateBR(b.issue_date)}
                    {b.valid_until ? ` • válido até ${dateBR(b.valid_until)}` : ""}
                    {b.equipment ? ` • ${b.equipment.type}` : ""}
                  </p>
                  {b.problem_description && (
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{b.problem_description}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="kpi-label">Total</p>
                  <p className="font-display text-lg font-bold text-primary">{brl(b.total)}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Select value={b.status ?? ""} onValueChange={(value) => changeStatus.mutate({ id: b.id, value })}>
                  <SelectTrigger className="h-8 w-44 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(BUDGET_STATUS).map(([k, v]) => (
                      <SelectItem key={k} value={k}>
                        {v.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button size="sm" variant="secondary" onClick={() => openEdit(b)}>
                  <Pencil className="size-4" />
                  Editar
                </Button>
                <Button size="sm" variant="outline" onClick={() => downloadPdf(b)}>
                  <FileDown className="size-4" />
                  PDF
                </Button>
                <WhatsAppButton
                  phone={b.clients?.whatsapp ?? b.clients?.phone}
                  template="orcamento"
                  vars={{
                    nome: b.clients?.name,
                    documento: b.number,
                    valor: brl(b.total),
                    data: b.valid_until ? dateBR(b.valid_until) : "",
                    equipamento: b.equipment ? `${b.equipment.type} ${b.equipment.brand ?? ""}` : "",
                  }}
                />
                <Button size="sm" variant="outline" onClick={() => convert.mutate(b)} disabled={convert.isPending}>
                  <Wrench className="size-4" />
                  Gerar OS
                </Button>
                <DeleteButton
                  table="budgets"
                  id={b.id}
                  what="Orçamento"
                  name={b.number}
                  invalidate={["budgets", "dashboard"]}
                  withLabel
                />
              </div>
            </div>
          ))}
        </div>
      )}
      </>}</ConfiguredList>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editId ? "Editar orçamento" : "Novo orçamento"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Cliente *" fieldKey="client_id">
                <Select value={form.client_id ?? ""} onValueChange={(v) => setForm((f) => ({ ...f, client_id: v, equipment_id: "" }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {(clients ?? []).map((c: any) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Equipamento" fieldKey="equipment_id">
                <Select value={form.equipment_id ?? ""} onValueChange={(v) => set("equipment_id", v)}>
                  <SelectTrigger>
                    <SelectValue placeholder={clientEquip.length ? "Selecione" : "Nenhum equipamento do cliente"} />
                  </SelectTrigger>
                  <SelectContent>
                    {clientEquip.map((e: any) => (
                      <SelectItem key={e.id} value={e.id}>
                        {[e.type, e.brand, e.model].filter(Boolean).join(" ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Data de emissão" fieldKey="issue_date">
                <Input type="date" value={form.issue_date} onChange={(e) => set("issue_date", e.target.value)} />
              </Field>
              <Field label="Validade" fieldKey="valid_until">
                <Input type="date" value={form.valid_until} onChange={(e) => set("valid_until", e.target.value)} />
              </Field>
            </div>
            <Field label="Problema relatado / escopo" fieldKey="problem_description">
              <Textarea
                value={form.problem_description}
                rows={3}
                maxLength={1200}
                onChange={(e) => set("problem_description", e.target.value)}
              />
            </Field>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="kpi-label">Itens do orçamento</h3>
                <div className="flex gap-2">
                  <Select
                    value=""
                    onValueChange={(id) => {
                      const s = (services ?? []).find((x: any) => x.id === id);
                      if (s)
                        setItems((prev) => [
                          ...prev,
                          {
                            kind: "servico",
                            description: s.name,
                            quantity: "1",
                            unit_price: String(s.labor_price),
                            service_id: s.id,
                          },
                        ]);
                    }}
                  >
                    <SelectTrigger className="h-8 w-40 text-xs">
                      <SelectValue placeholder="+ Serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      {(services ?? []).map((s: any) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value=""
                    onValueChange={(id) => {
                      const p = (products ?? []).find((x: any) => x.id === id);
                      if (p)
                        setItems((prev) => [
                          ...prev,
                          {
                            kind: "peca",
                            description: p.name,
                            quantity: "1",
                            unit_price: String(p.price),
                            product_id: p.id,
                          },
                        ]);
                    }}
                  >
                    <SelectTrigger className="h-8 w-40 text-xs">
                      <SelectValue placeholder="+ Peça" />
                    </SelectTrigger>
                    <SelectContent>
                      {(products ?? []).map((p: any) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setItems((prev) => [...prev, { kind: "servico", description: "", quantity: "1", unit_price: "0" }])
                    }
                  >
                    Item livre
                  </Button>
                </div>
              </div>

              {items.length === 0 ? (
                <p className="rounded-md border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                  Adicione serviços e peças ao orçamento.
                </p>
              ) : (
                <div className="space-y-2">
                  {items.map((it, idx) => (
                    <div key={idx} className="grid gap-2 rounded-md border border-border p-2 sm:grid-cols-[1fr_5rem_7rem_6rem_2.5rem]">
                      <Input
                        value={it.description}
                        maxLength={160}
                        placeholder="Descrição"
                        onChange={(e) =>
                          setItems((p) => p.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)))
                        }
                      />
                      <Input
                        inputMode="decimal"
                        value={it.quantity}
                        onChange={(e) =>
                          setItems((p) => p.map((x, i) => (i === idx ? { ...x, quantity: e.target.value } : x)))
                        }
                      />
                      <Input
                        inputMode="decimal"
                        value={it.unit_price}
                        onChange={(e) =>
                          setItems((p) => p.map((x, i) => (i === idx ? { ...x, unit_price: e.target.value } : x)))
                        }
                      />
                      <div className="flex items-center text-sm font-semibold">
                        {brl(num(it.quantity) * num(it.unit_price))}
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              <Field label="Taxa de deslocamento" fieldKey="travel_fee">
                <Input inputMode="decimal" value={form.travel_fee} onChange={(e) => set("travel_fee", e.target.value)} />
              </Field>
              <Field label="Desconto" fieldKey="discount">
                <Input inputMode="decimal" value={form.discount} onChange={(e) => set("discount", e.target.value)} />
              </Field>
              <Field label="Valor total (manual)">
                <Input
                  inputMode="decimal"
                  placeholder={computedTotal.toFixed(2)}
                  value={manualTotal}
                  onChange={(e) => setManualTotal(e.target.value)}
                />
              </Field>
              <Field label="Prazo de execução" fieldKey="deadline">
                <Input value={form.deadline} maxLength={80} onChange={(e) => set("deadline", e.target.value)} />
              </Field>
              <Field label="Condições de pagamento" fieldKey="payment_conditions">
                <Input
                  value={form.payment_conditions}
                  maxLength={140}
                  onChange={(e) => set("payment_conditions", e.target.value)}
                />
              </Field>
            </div>

            <Field label="Observações" fieldKey="notes">
              <Textarea value={form.notes} rows={2} maxLength={800} onChange={(e) => set("notes", e.target.value)} />
            </Field>

            <div className="flex flex-wrap justify-end gap-6 rounded-md bg-muted p-4 text-sm">
              <span>Mão de obra: <strong>{brl(laborTotal)}</strong></span>
              <span>Peças: <strong>{brl(itemsTotal)}</strong></span>
              <span className="font-display text-base">
                Total: <strong className="text-primary">{brl(total)}</strong>
              </span>
            </div>
          </div>
          <CustomFields module="budgets" values={customValues} onChange={setCustomValues}/>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => save.mutate()} disabled={save.isPending || !access.can("budgets", editId ? "edit" : "create")}>
              {editId ? "Salvar alterações" : "Salvar orçamento"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {pdf.viewer}
    </div>
  );
}
