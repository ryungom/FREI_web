import type { IFormInput } from "@/types/formInput";
import { supabase } from "@/utils/supabase";

// 비밀번호 오류 시 DB 함수가 던지는 에러 코드 (actor_access.sql 참고)
const INVALID_PASSWORD_CODE = "28P01";

// 비밀번호가 맞으면 해당 배우의 메세지(최신순), 틀리면 null. 그 외 오류는 throw
export async function fetchActorMessages(actorId: string, password: string): Promise<IFormInput[] | null> {
  const { data, error } = await supabase.rpc("get_actor_messages", { p_actor_id: actorId, p_password: password });

  if (error) {
    if (error.code === INVALID_PASSWORD_CODE) return null;
    throw error;
  }
  return (data ?? []) as IFormInput[];
}
