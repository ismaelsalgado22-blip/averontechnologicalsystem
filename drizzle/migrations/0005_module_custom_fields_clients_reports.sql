CREATE TABLE public.module_fields (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), owner_id uuid NOT NULL DEFAULT auth.uid(), module text NOT NULL CHECK(module IN ('clients','technical_reports')), label text NOT NULL CHECK(length(trim(label)) BETWEEN 1 AND 120), field_type text NOT NULL DEFAULT 'text' CHECK(field_type IN ('text','textarea','number','date','email')), required boolean NOT NULL DEFAULT false, visible boolean NOT NULL DEFAULT true, position integer NOT NULL DEFAULT 0, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT,INSERT,UPDATE,DELETE ON public.module_fields TO authenticated; GRANT ALL ON public.module_fields TO service_role;
ALTER TABLE public.module_fields ENABLE ROW LEVEL SECURITY;
CREATE POLICY module_fields_read ON public.module_fields FOR SELECT TO authenticated USING(owner_id=(select auth.uid()) AND (select public.subscription_is_active()));
CREATE POLICY module_fields_create ON public.module_fields FOR INSERT TO authenticated WITH CHECK(owner_id=(select auth.uid()) AND (select public.has_role((select auth.uid()),'administrador')) AND (select public.subscription_is_active()));
CREATE POLICY module_fields_edit ON public.module_fields FOR UPDATE TO authenticated USING(owner_id=(select auth.uid()) AND (select public.has_role((select auth.uid()),'administrador')) AND (select public.subscription_is_active())) WITH CHECK(owner_id=(select auth.uid()) AND (select public.has_role((select auth.uid()),'administrador')));
CREATE INDEX module_fields_owner_module_position ON public.module_fields(owner_id,module,position,id);
ALTER TABLE public.clients ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.technical_reports ADD COLUMN custom_values jsonb NOT NULL DEFAULT '{}'::jsonb;
CREATE FUNCTION public.validate_module_values() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ DECLARE f public.module_fields; v text; previous text; BEGIN
IF jsonb_typeof(NEW.custom_values)<>'object' OR octet_length(NEW.custom_values::text)>65536 THEN RAISE EXCEPTION 'Campos personalizados inválidos'; END IF;
FOR f IN SELECT * FROM public.module_fields WHERE owner_id=NEW.owner_id AND module=TG_TABLE_NAME LOOP
v:=trim(coalesce(NEW.custom_values->>f.id::text,'')); previous:=CASE WHEN TG_OP='UPDATE' THEN trim(coalesce(OLD.custom_values->>f.id::text,'')) ELSE '' END;
IF NOT f.visible THEN IF TG_OP='UPDATE' AND OLD.custom_values ? f.id::text THEN NEW.custom_values:=jsonb_set(NEW.custom_values,ARRAY[f.id::text],OLD.custom_values->f.id::text); END IF; CONTINUE; END IF;
IF f.required AND v='' AND (TG_OP='INSERT' OR previous<>'') THEN RAISE EXCEPTION 'Preencha o campo %',f.label; END IF;
IF v<>'' THEN IF length(v)>4000 THEN RAISE EXCEPTION 'Campo % excede 4000 caracteres',f.label; END IF;
IF f.field_type='number' AND v !~ '^-?[0-9]+([.][0-9]+)?$' THEN RAISE EXCEPTION 'Número inválido em %',f.label; END IF;
IF f.field_type='email' AND v !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$' THEN RAISE EXCEPTION 'E-mail inválido em %',f.label; END IF;
IF f.field_type='date' THEN IF v !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN RAISE EXCEPTION 'Data inválida em %',f.label; END IF; PERFORM v::date; END IF;
END IF; END LOOP; RETURN NEW; END $$;
CREATE TRIGGER clients_custom_values BEFORE INSERT OR UPDATE ON public.clients FOR EACH ROW EXECUTE FUNCTION public.validate_module_values();
CREATE TRIGGER reports_custom_values BEFORE INSERT OR UPDATE ON public.technical_reports FOR EACH ROW EXECUTE FUNCTION public.validate_module_values();