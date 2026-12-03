import { supabase } from './supabase';

/** Keep the public profile row in sync with Supabase Auth user metadata. */
export const saveProfileName = async (userId: string, fullName: string) => {
  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: userId,
      full_name: fullName,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'id' });

  return error;
};
