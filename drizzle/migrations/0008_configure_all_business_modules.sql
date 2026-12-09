ALTER TABLE public.module_fields DROP CONSTRAINT module_fields_module_check;
ALTER TABLE public.module_fields ADD CONSTRAINT module_fields_module_check CHECK(module IN ('clients','equipment','budgets','work_orders','technical_reports','warranties','appointments','services','products','payments'));
ALTER TABLE public.module_fields ADD COLUMN pdf_visible boolean NOT NULL DEFAULT true;
CREATE TABLE public.module_settings (
 owner_id uuid NOT NULL DEFAULT auth.uid(), module text NOT NULL CHECK(module IN ('clients','equipment','budgets','work_orders','technical_reports','warranties','appointments','services','products','payments')),
 fields jsonb NOT NULL DEFAULT '{}'::jsonb, list_preferences jsonb NOT NULL DEFAULT '{}'::jsonb, pdf_preferences jsonb NOT NULL DEFAULT '{}'::jsonb,
 PRIMARY KEY(owner_id,module)
);
GRANT SELECT,INSERT,UPDATE ON public.module_settings TO authenticated;
GRANT ALL ON public.module_settings TO service_role;
ALTER TABLE public.module_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY module_settings_read ON public.module_settings FOR SELECT TO authenticated USING(owner_id=(select auth.uid()) AND (select public.subscription_is_active()));
CREATE POLICY module_settings_create ON public.module_settings FOR INSERT TO authenticated WITH CHECK(owner_id=(select auth.uid()) AND (select public.subscription_is_active()));
CREATE POLICY module_settings_update ON public.module_settings FOR UPDATE TO authenticated USING(owner_id=(select auth.uid()) AND (select public.subscription_is_active())) WITH CHECK(owner_id=(select auth.uid()) AND (select public.subscription_is_active()));
CREATE FUNCTION public.guard_module_settings() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
IF jsonb_typeof(NEW.fields)<>'object' OR jsonb_typeof(NEW.list_preferences)<>'object' OR jsonb_typeof(NEW.pdf_preferences)<>'object' OR octet_length(NEW.fields::text||NEW.list_preferences::text||NEW.pdf_preferences::text)>65536 THEN RAISE EXCEPTION 'Configurações inválidas'; END IF;
IF NOT public.has_role(auth.uid(),'administrador') AND (CASE WHEN TG_OP='INSERT' THEN NEW.fields<>'{}'::jsonb OR NEW.pdf_preferences<>'{}'::jsonb ELSE NEW.fields IS DISTINCT FROM OLD.fields OR NEW.pdf_preferences IS DISTINCT FROM OLD.pdf_preferences END) THEN RAISE EXCEPTION 'Somente administradores podem alterar campos e documentos'; END IF;
RETURN NEW; END $$;
CREATE TRIGGER module_settings_guard BEFORE INSERT OR UPDATE ON public.module_settings FOR EACH ROW EXECUTE FUNCTION public.guard_module_settings();
CREATE TABLE public.module_access (
 user_id uuid NOT NULL, module text NOT NULL CHECK(module IN ('clients','equipment','budgets','work_orders','technical_reports','warranties','appointments','services','products','payments')),
 can_view boolean NOT NULL DEFAULT true, can_create boolean NOT NULL DEFAULT true, can_edit boolean NOT NULL DEFAULT true, can_delete boolean NOT NULL DEFAULT true,
 PRIMARY KEY(user_id,module)
);
GRANT SELECT,INSERT,UPDATE ON public.module_access TO authenticated;
GRANT ALL ON public.module_access TO service_role;
ALTER TABLE public.module_access ENABLE ROW LEVEL SECURITY;
CREATE POLICY module_access_read ON public.module_access FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'administrador')));
CREATE POLICY module_access_create ON public.module_access FOR INSERT TO authenticated WITH CHECK((select public.has_role((select auth.uid()),'administrador')) AND (select public.subscription_is_active()));
CREATE POLICY module_access_update ON public.module_access FOR UPDATE TO authenticated USING((select public.has_role((select auth.uid()),'administrador')) AND (select public.subscription_is_active())) WITH CHECK((select public.has_role((select auth.uid()),'administrador')) AND (select public.subscription_is_active()));
CREATE FUNCTION public.module_can(p_module text,p_action text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT auth.uid() IS NOT NULL AND public.subscription_is_active() AND (public.has_role(auth.uid(),'administrador') OR coalesce((SELECT can_view AND CASE p_action WHEN 'view' THEN true WHEN 'create' THEN can_create WHEN 'edit' THEN can_edit WHEN 'delete' THEN can_delete ELSE false END FROM public.module_access WHERE user_id=auth.uid() AND module=p_module),p_action IN ('view','create','edit','delete')));
$$;
REVOKE ALL ON FUNCTION public.module_can(text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.module_can(text,text) TO authenticated,service_role;
CREATE FUNCTION public.module_access_directory() RETURNS TABLE(user_id uuid,full_name text,roles text[]) LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$ BEGIN
IF NOT public.has_role(auth.uid(),'administrador') OR NOT public.subscription_is_active() THEN RAISE EXCEPTION 'Somente administradores podem gerenciar permissões'; END IF;
RETURN QUERY SELECT p.id,p.full_name,coalesce(array_agg(r.role::text) FILTER(WHERE r.role IS NOT NULL),'{}'::text[]) FROM public.profiles p LEFT JOIN public.user_roles r ON r.user_id=p.id GROUP BY p.id,p.full_name ORDER BY p.full_name;
END $$;
REVOKE ALL ON FUNCTION public.module_access_directory() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.module_access_directory() TO authenticated,service_role;
ALTER TABLE public.equipment ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.budgets ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.work_orders ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.warranties ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.appointments ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.guest_appointments ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.services ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.products ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.payments ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
CREATE OR REPLACE FUNCTION public.validate_module_values() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE f public.module_fields; v text; previous text; m text:=CASE WHEN TG_TABLE_NAME='guest_appointments' THEN 'appointments' ELSE TG_TABLE_NAME END; BEGIN
IF jsonb_typeof(NEW.custom_values)<>'object' OR octet_length(NEW.custom_values::text)>65536 THEN RAISE EXCEPTION 'Campos personalizados inválidos'; END IF;
IF TG_OP='UPDATE' THEN NEW.custom_values:=OLD.custom_values||NEW.custom_values; END IF;
FOR f IN SELECT * FROM public.module_fields WHERE owner_id=NEW.owner_id AND module=m LOOP
v:=trim(coalesce(NEW.custom_values->>f.id::text,'')); previous:=CASE WHEN TG_OP='UPDATE' THEN trim(coalesce(OLD.custom_values->>f.id::text,'')) ELSE '' END;
IF NOT f.visible THEN IF TG_OP='UPDATE' AND OLD.custom_values ? f.id::text THEN NEW.custom_values:=jsonb_set(NEW.custom_values,ARRAY[f.id::text],OLD.custom_values->f.id::text); END IF; CONTINUE; END IF;
IF f.required AND v='' AND (TG_OP='INSERT' OR previous<>'') AND pg_trigger_depth()=1 THEN RAISE EXCEPTION 'Preencha o campo %',f.label; END IF;
IF v<>'' THEN IF length(v)>4000 THEN RAISE EXCEPTION 'Campo % excede 4000 caracteres',f.label; END IF;
IF f.field_type='number' AND v !~ '^-?[0-9]+([.][0-9]+)?$' THEN RAISE EXCEPTION 'Número inválido em %',f.label; END IF;
IF f.field_type='email' AND v !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' THEN RAISE EXCEPTION 'E-mail inválido em %',f.label; END IF;
IF f.field_type='date' THEN IF v !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN RAISE EXCEPTION 'Data inválida em %',f.label; END IF; PERFORM v::date; END IF;
END IF; END LOOP; RETURN NEW; END $$;
CREATE FUNCTION public.validate_native_module_fields() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE cfg jsonb; entry record; current_row jsonb:=to_jsonb(NEW); old_row jsonb:='{}'::jsonb; m text:=CASE WHEN TG_TABLE_NAME='guest_appointments' THEN 'appointments' ELSE TG_TABLE_NAME END; v text; previous text; BEGIN
IF TG_OP='UPDATE' THEN old_row:=to_jsonb(OLD); END IF;
SELECT fields INTO cfg FROM public.module_settings WHERE owner_id=NEW.owner_id AND module=m;
FOR entry IN SELECT key,value FROM jsonb_each(coalesce(cfg,'{}'::jsonb)) LOOP
IF entry.key IN ('id','owner_id','created_at','updated_at','created_by','number','custom_values','client_id','equipment_id','budget_id','work_order_id','technician_id','kind','name','type','title','scheduled_at','service_date','inspection_date','issue_date','due_date','amount','days','start_date','stock','min_stock','cost','price','total','status','contact_name','contact_phone','category','unit','active','photos','photos_before','photos_during','photos_after','signature','signed_at') OR NOT current_row ? entry.key THEN CONTINUE; END IF;
v:=trim(coalesce(current_row->>entry.key,'')); previous:=trim(coalesce(old_row->>entry.key,''));
IF entry.value->>'visible'='false' THEN IF TG_OP='UPDATE' THEN current_row:=jsonb_set(current_row,ARRAY[entry.key],old_row->entry.key); END IF;
ELSIF entry.value->>'required'='true' AND v='' AND (TG_OP='INSERT' OR previous<>'') AND pg_trigger_depth()=1 THEN RAISE EXCEPTION 'Preencha o campo %',coalesce(entry.value->>'label',entry.key); END IF;
END LOOP;
NEW:=jsonb_populate_record(NEW,current_row); RETURN NEW; END $$;
DO $$ DECLARE t text; m text; BEGIN
FOREACH t IN ARRAY ARRAY['clients','equipment','budgets','work_orders','technical_reports','warranties','appointments','guest_appointments','services','products','payments'] LOOP
m:=CASE WHEN t='guest_appointments' THEN 'appointments' ELSE t END;
IF t NOT IN ('clients','technical_reports') THEN EXECUTE format('CREATE TRIGGER custom_module_values BEFORE INSERT OR UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.validate_module_values()',t); END IF;
EXECUTE format('CREATE TRIGGER native_module_fields BEFORE INSERT OR UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.validate_native_module_fields()',t);
EXECUTE format('CREATE POLICY module_view ON public.%I AS RESTRICTIVE FOR SELECT TO authenticated USING ((select public.module_can(%L,''view'')))',t,m);
EXECUTE format('CREATE POLICY module_create ON public.%I AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK ((select public.module_can(%L,''create'')))',t,m);
EXECUTE format('CREATE POLICY module_edit ON public.%I AS RESTRICTIVE FOR UPDATE TO authenticated USING ((select public.module_can(%L,''edit''))) WITH CHECK ((select public.module_can(%L,''edit'')))',t,m,m);
EXECUTE format('CREATE POLICY module_delete ON public.%I AS RESTRICTIVE FOR DELETE TO authenticated USING ((select public.module_can(%L,''delete'')))',t,m);
END LOOP;
FOREACH t IN ARRAY ARRAY['budget_items','work_order_items','inventory_movements'] LOOP
m:=CASE t WHEN 'budget_items' THEN 'budgets' WHEN 'work_order_items' THEN 'work_orders' ELSE 'products' END;
EXECUTE format('CREATE POLICY module_view ON public.%I AS RESTRICTIVE FOR SELECT TO authenticated USING ((select public.module_can(%L,''view'')))',t,m);
EXECUTE format('CREATE POLICY module_write ON public.%I AS RESTRICTIVE FOR ALL TO authenticated USING ((select public.module_can(%L,''view''))) WITH CHECK ((select public.module_can(%L,''create'') OR public.module_can(%L,''edit'')))',t,m,m,m);
END LOOP;
END $$;
CREATE FUNCTION public.guard_module_item_write() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ DECLARE m text:=CASE TG_TABLE_NAME WHEN 'budget_items' THEN 'budgets' WHEN 'work_order_items' THEN 'work_orders' ELSE 'products' END; BEGIN
IF pg_trigger_depth()=1 AND NOT (public.module_can(m,'create') OR public.module_can(m,'edit')) THEN RAISE EXCEPTION 'Sem permissão para alterar itens'; END IF;
IF TG_OP='DELETE' THEN RETURN OLD; END IF; RETURN NEW; END $$;
CREATE TRIGGER budget_item_access BEFORE INSERT OR UPDATE OR DELETE ON public.budget_items FOR EACH ROW EXECUTE FUNCTION public.guard_module_item_write();
CREATE TRIGGER work_order_item_access BEFORE INSERT OR UPDATE OR DELETE ON public.work_order_items FOR EACH ROW EXECUTE FUNCTION public.guard_module_item_write();
CREATE TRIGGER inventory_item_access BEFORE INSERT OR UPDATE OR DELETE ON public.inventory_movements FOR EACH ROW EXECUTE FUNCTION public.guard_module_item_write();
DO $$ DECLARE d text; BEGIN
SELECT pg_get_functiondef('public.save_work_order_internal(uuid,jsonb,jsonb)'::regprocedure) INTO d;
d:=replace(d,'tests,notes,status','tests,notes,status,custom_values,other_tests');
d:=replace(d,'r.tests,r.notes,coalesce(r.status,''aberta'')','r.tests,r.notes,coalesce(r.status,''aberta''),coalesce(r.custom_values,''{}''::jsonb),r.other_tests');
d:=replace(d,'tests=r.tests,notes=r.notes,status=r.status','tests=r.tests,notes=r.notes,status=r.status,custom_values=coalesce(r.custom_values,''{}''::jsonb),other_tests=r.other_tests');
EXECUTE d;
SELECT pg_get_functiondef('public.save_budget(jsonb,jsonb,uuid)'::regprocedure) INTO d;
d:=replace(d,'notes,status,owner_id)','notes,status,owner_id,custom_values)');
d:=replace(d,'r.notes,''rascunho'',auth.uid())','r.notes,''rascunho'',auth.uid(),coalesce(r.custom_values,''{}''::jsonb))');
d:=replace(d,'deadline=r.deadline,notes=r.notes','deadline=r.deadline,notes=r.notes,custom_values=coalesce(r.custom_values,''{}''::jsonb)');
EXECUTE d;
END $$;