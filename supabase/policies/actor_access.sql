-- 배우별 확인 페이지 비밀번호 + 메세지 조회 함수
-- Supabase 대시보드 > SQL Editor 에서 전체 실행 (여러 번 실행해도 안전)
--
--   actor_access         : 배우별 비밀번호(해시) 저장. anon/authenticated 직접 접근 불가
--   get_actor_messages() : 비밀번호가 맞으면 해당 actor_id 메세지를 최신순으로 반환
--                          (security definer 로 RLS 우회 → basic_data 직접 조회 권한은 계속 관리자만)

-- 1) 비밀번호 해시용 확장 (Supabase 는 extensions 스키마에 설치됨)
create extension if not exists pgcrypto with schema extensions;

-- 2) 배우별 비밀번호 테이블
create table if not exists public.actor_access (
  actor_id text primary key,
  password_hash text not null
);

alter table public.actor_access enable row level security;
revoke all on table public.actor_access from anon, authenticated;
-- 정책을 만들지 않으므로 API 로는 누구도 조회/수정 불가 (SQL Editor 에서만 관리)

-- 3) 비밀번호 등록 / 변경 (배우 추가 시 이 구문을 복사해 actor_id, 비밀번호만 바꿔 실행)
insert into public.actor_access (actor_id, password_hash)
values ('giro', extensions.crypt('giro1234', extensions.gen_salt('bf')))
on conflict (actor_id) do update set password_hash = excluded.password_hash;

-- 4) 비밀번호 검증 + 메세지 조회 함수
create or replace function public.get_actor_messages(p_actor_id text, p_password text)
returns setof public.basic_data
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.actor_access a
    where a.actor_id = p_actor_id
      and a.password_hash = extensions.crypt(p_password, a.password_hash)
  ) then
    raise exception 'invalid password' using errcode = '28P01';
  end if;

  return query
    select *
    from public.basic_data b
    where b.actor_id = p_actor_id
    order by b.created_at desc;
end;
$$;

revoke execute on function public.get_actor_messages(text, text) from public;
grant execute on function public.get_actor_messages(text, text) to anon, authenticated;
