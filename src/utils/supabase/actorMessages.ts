import type { IFormInput } from '@/types/formInput';
import { supabase, FORM_TABLE } from '@/utils/supabase';

// 공개 조회 시 가져오는 컬럼 (basic_data.sql 의 anon 컬럼 GRANT 와 동일하게 유지)
const PUBLIC_COLUMNS =
  'id, created_at, actor_id, user_name, user_title, user_context';

// 공개된 배우의 메세지를 최신순으로 조회 (로그인 불필요). 오류는 throw
export async function fetchPublicActorMessages(
  actorId: string
): Promise<IFormInput[]> {
  const { data, error } = await supabase
    .from(FORM_TABLE)
    .select(PUBLIC_COLUMNS)
    .eq('actor_id', actorId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as IFormInput[];
}
