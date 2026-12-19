import type { IFormInput } from '@/types/formInput';
import type { ProductionCode } from '@/types/production';
import { supabase, FORM_TABLE } from '@/utils/supabase';

// 공개 조회 시 가져오는 컬럼 (basic_data.sql 의 anon 컬럼 GRANT 와 동일하게 유지)
// production_code 는 조회 조건(필터)에만 쓰지만 anon GRANT 에 포함되어 있어야 함
const PUBLIC_COLUMNS =
  'id, created_at, actor_id, user_name, user_title, user_context';

// 공개된 배우의 메세지를 최신순으로 from~to 번째(0부터, to 포함)만 조회 — 무한스크롤용. 오류는 throw
// 작품이 달라도 actor_id 가 같을 수 있어(예: review) 작품 코드까지 함께 조건으로 걸음
export async function fetchPublicActorMessages(
  productionCode: ProductionCode,
  actorId: string,
  from: number,
  to: number
): Promise<IFormInput[]> {
  const { data, error } = await supabase
    .from(FORM_TABLE)
    .select(PUBLIC_COLUMNS)
    .eq('production_code', productionCode)
    .eq('actor_id', actorId)
    .order('created_at', { ascending: false })
    // 작성 시각이 같은 행끼리 순서가 바뀌어 페이지 사이에 중복/누락되지 않도록 id 로 한 번 더 정렬
    .order('id', { ascending: false })
    .range(from, to);

  if (error) throw error;
  return (data ?? []) as IFormInput[];
}
