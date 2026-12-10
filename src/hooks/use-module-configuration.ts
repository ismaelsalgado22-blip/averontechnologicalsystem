import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouterState } from '@tanstack/react-router';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useSession, useProfile } from '@/hooks/use-auth';
import { moduleFromPath, type BusinessModule } from '@/lib/module-catalog';
import { EMPTY_CONFIGURATION, allowedAction, type AccessAction, type ModuleAccess, type ModuleConfiguration } from '@/lib/module-configuration';
import type { Json } from '@/integrations/supabase/types';

export function useCurrentModule() { return useRouterState({ select: s => moduleFromPath(s.location.pathname) }); }
export function useModuleConfiguration(module: BusinessModule | null) {
  const { user } = useSession();
  return useQuery({ queryKey: ['module_settings', user?.id, module], enabled: Boolean(user && module), queryFn: async () => {
    if (!module || !user) throw new Error('Entre novamente');
    const { data, error } = await supabase.from('module_settings').select('*').eq('owner_id', user.id).eq('module', module).maybeSingle();
    if (error) throw error;
    return data ? { fields: data.fields, list_preferences: data.list_preferences, pdf_preferences: data.pdf_preferences } as unknown as ModuleConfiguration : EMPTY_CONFIGURATION;
  }});
}
export function useSaveModuleConfiguration(module: BusinessModule) {
  const { user } = useSession(); const qc = useQueryClient();
  return useMutation({ mutationFn: async (configuration: ModuleConfiguration) => {
    if (!user) throw new Error('Entre novamente');
    const { error } = await supabase.from('module_settings').upsert({ owner_id: user.id, module, fields: configuration.fields as NonNullable<Json>, list_preferences: configuration.list_preferences as NonNullable<Json>, pdf_preferences: configuration.pdf_preferences as NonNullable<Json> }).select('module').single();
    if (error) throw error;
  }, onSuccess: () => { qc.invalidateQueries({ queryKey: ['module_settings'] }); toast.success('Configuração salva'); }, onError: e => toast.error(e.message) });
}
export function useModuleAccess() {
  const { user } = useSession(); const profile = useProfile();
  const query = useQuery({ queryKey: ['module_access', user?.id], enabled: Boolean(user), refetchInterval: 30000, queryFn: async () => {
    if (!user) throw new Error('Entre novamente');
    const { data, error } = await supabase.from('module_access').select('*').eq('user_id', user.id);
    if (error) throw error;
    return Object.fromEntries((data ?? []).map(row => [row.module, row])) as Record<string, ModuleAccess>;
  }});
  return { ...query, ready: Boolean(query.isSuccess && profile.isSuccess), can: (module: BusinessModule | null, action: AccessAction) => !module || (query.isSuccess && profile.isSuccess && allowedAction(query.data[module], action, profile.data?.isAdmin)) };
}