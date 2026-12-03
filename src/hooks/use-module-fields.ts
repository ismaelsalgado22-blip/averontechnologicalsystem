import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useSession } from '@/hooks/use-auth';
export type CustomModule = 'clients' | 'technical_reports';
export function useModuleFields(module: CustomModule) {
  const { user } = useSession();
  return useQuery({ queryKey: ['module_fields', user?.id, module], enabled: Boolean(user), queryFn: async () => {
    const { data, error } = await supabase.from('module_fields').select('*').eq('module', module).order('position').order('id');
    if (error) throw error;
    return data;
  }});
}