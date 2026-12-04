DROP FUNCTION public.save_budget(jsonb, jsonb);

CREATE FUNCTION public.save_budget(payload jsonb, items jsonb, budget_id uuid DEFAULT NULL)
RETURNS uuid
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
DECLARE
  r public.budgets;
  saved uuid;
  it jsonb;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Autenticação necessária';
  END IF;
  IF jsonb_typeof(items) <> 'array' OR jsonb_array_length(items) = 0 THEN
    RAISE EXCEPTION 'Adicione pelo menos um item ao orçamento';
  END IF;

  r := jsonb_populate_record(NULL::public.budgets, payload - 'id' - 'owner_id' - 'number' - 'status');
  IF r.client_id IS NULL OR r.issue_date IS NULL OR r.total < 0 THEN
    RAISE EXCEPTION 'Informe cliente, data e itens válidos';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.clients c WHERE c.id = r.client_id AND c.owner_id = auth.uid()) THEN
    RAISE EXCEPTION 'Cliente inválido';
  END IF;
  IF r.equipment_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.equipment e WHERE e.id = r.equipment_id AND e.client_id = r.client_id AND e.owner_id = auth.uid()) THEN
    RAISE EXCEPTION 'Equipamento inválido para o cliente';
  END IF;

  IF budget_id IS NULL THEN
    INSERT INTO public.budgets(client_id,equipment_id,issue_date,valid_until,problem_description,discount,travel_fee,labor_total,items_total,total,payment_conditions,deadline,notes,status,owner_id)
    VALUES(r.client_id,r.equipment_id,r.issue_date,r.valid_until,r.problem_description,r.discount,r.travel_fee,r.labor_total,r.items_total,r.total,r.payment_conditions,r.deadline,r.notes,'rascunho',auth.uid())
    RETURNING id INTO saved;
  ELSE
    UPDATE public.budgets
    SET client_id=r.client_id,equipment_id=r.equipment_id,issue_date=r.issue_date,valid_until=r.valid_until,
        problem_description=r.problem_description,discount=r.discount,travel_fee=r.travel_fee,
        labor_total=r.labor_total,items_total=r.items_total,total=r.total,
        payment_conditions=r.payment_conditions,deadline=r.deadline,notes=r.notes
    WHERE id=budget_id AND owner_id=auth.uid()
    RETURNING id INTO saved;
    IF saved IS NULL THEN
      RAISE EXCEPTION 'Orçamento não encontrado ou sem permissão';
    END IF;
    DELETE FROM public.budget_items WHERE budget_id=saved AND owner_id=auth.uid();
  END IF;

  FOR it IN SELECT * FROM jsonb_array_elements(items) LOOP
    IF coalesce(trim(it->>'description'),'')='' OR (it->>'quantity')::numeric<=0 OR (it->>'unit_price')::numeric<0 THEN
      RAISE EXCEPTION 'Descrição, quantidade ou preço do item inválido';
    END IF;
    INSERT INTO public.budget_items(budget_id,kind,description,quantity,unit_price,total,product_id,service_id,owner_id)
    VALUES(saved,it->>'kind',it->>'description',(it->>'quantity')::numeric,(it->>'unit_price')::numeric,
           (it->>'quantity')::numeric*(it->>'unit_price')::numeric,
           nullif(it->>'product_id','')::uuid,nullif(it->>'service_id','')::uuid,auth.uid());
  END LOOP;
  RETURN saved;
END
$function$;

REVOKE ALL ON FUNCTION public.save_budget(jsonb, jsonb, uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.save_budget(jsonb, jsonb, uuid) TO authenticated, service_role;