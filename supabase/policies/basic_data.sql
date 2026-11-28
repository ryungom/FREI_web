-- basic_data 테이블 권한 / RLS 정책
-- Supabase 대시보드 > SQL Editor 에서 전체 실행 (여러 번 실행해도 안전)
--
--   방문자(anon)        : INSERT 만 가능 (메세지 보내기)
--   관리자(authenticated + app_metadata.role = 'admin') : SELECT / UPDATE / DELETE 가능
--   그 외 로그인 사용자   : 아무 권한 없음

-- 1) 테이블 권한(GRANT)
revoke all on table public.basic_data from anon, authenticated;
grant insert on table public.basic_data to anon;
grant select, update, delete on table public.basic_data to authenticated;

-- id 가 시퀀스(serial) 기반일 때 필요 (identity 컬럼이면 없어도 무방)
grant usage on all sequences in schema public to anon;

-- 2) RLS 활성화
alter table public.basic_data enable row level security;

-- 3) 정책 (재실행 대비 기존 정책 삭제 후 생성)
drop policy if exists "anon can insert basic_data" on public.basic_data;
drop policy if exists "admin can select basic_data" on public.basic_data;
drop policy if exists "admin can update basic_data" on public.basic_data;
drop policy if exists "admin can delete basic_data" on public.basic_data;

-- 방문자: 메세지 작성
create policy "anon can insert basic_data"
  on public.basic_data
  for insert
  to anon
  with check (true);

-- 관리자: 조회
create policy "admin can select basic_data"
  on public.basic_data
  for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- 관리자: 수정
create policy "admin can update basic_data"
  on public.basic_data
  for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- 관리자: 삭제
create policy "admin can delete basic_data"
  on public.basic_data
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');


-- ─────────────────────────────────────────────────────────────
-- [관리자 계정 지정] 관리자 페이지 작업 시, 계정 생성 후 1회 실행
-- (Authentication > Users 에서 관리자 계정을 먼저 만든 뒤 이메일 바꿔서 실행)
--
-- update auth.users
--   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'
--   where email = '관리자이메일@example.com';
--
-- ※ 적용 후 해당 계정은 로그아웃 → 재로그인해야 토큰에 반영됩니다.
-- ─────────────────────────────────────────────────────────────
