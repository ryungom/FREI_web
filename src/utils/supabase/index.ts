import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 환경변수가 설정되지 않았습니다. (.env.local 확인)'
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// 폼 데이터를 저장할 테이블 이름
export const FORM_TABLE = import.meta.env.VITE_SUPABASE_FORM_TABLE;
