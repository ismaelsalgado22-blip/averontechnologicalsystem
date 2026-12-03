CREATE OR REPLACE FUNCTION public.next_doc_number(p_prefix text) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE y int:=extract(year from now())::int; v int; o uuid:=auth.uid(); candidate text; BEGIN
IF o IS NULL THEN RAISE EXCEPTION 'Entre novamente'; END IF;
PERFORM pg_advisory_xact_lock(hashtext('averon-doc-number-'||p_prefix||'-'||y::text));
LOOP
INSERT INTO public.doc_counters(owner_id,prefix,year,last_value) VALUES(o,p_prefix,y,1) ON CONFLICT(owner_id,prefix,year) DO UPDATE SET last_value=public.doc_counters.last_value+1 RETURNING last_value INTO v;
candidate:=p_prefix||'-'||y::text||'-'||lpad(v::text,4,'0');
EXIT WHEN NOT EXISTS(SELECT 1 FROM public.budgets WHERE number=candidate) AND NOT EXISTS(SELECT 1 FROM public.work_orders WHERE number=candidate) AND NOT EXISTS(SELECT 1 FROM public.technical_reports WHERE number=candidate) AND NOT EXISTS(SELECT 1 FROM public.warranties WHERE number=candidate);
END LOOP; RETURN candidate; END $$;
REVOKE EXECUTE ON FUNCTION public.next_doc_number(text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.next_doc_number(text) TO authenticated,service_role;