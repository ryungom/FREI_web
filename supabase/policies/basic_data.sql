-- basic_data 테이블 권한 / RLS 정책
-- Supabase 대시보드 > SQL Editor 에서 전체 실행 (여러 번 실행해도 안전)
--
--   방문자(anon) + 로그인 사용자(authenticated) : INSERT 가능 (메세지 보내기)
--   관리자(authenticated + app_metadata.role = 'admin') : SELECT / UPDATE / DELETE 가능
--   누구나(anon + authenticated) : 확인 페이지가 있는 배우(actor_id in (...)) 메세지 조회 가능
--     └ anon 은 카드에 쓰는 컬럼(id, created_at, actor_id, user_name, user_title, user_context)만 조회 가능
--       production_code, SNS 관련 컬럼은 관리자만
--   ※ 같은 브라우저에서 관리자 로그인 상태로 폼 전송 시 authenticated 로 요청되므로
--     authenticated 에도 INSERT 를 허용해야 함 (없으면 permission denied for table basic_data)

-- 1) 테이블 권한(GRANT)
revoke all on table public.basic_data from anon, authenticated;
grant insert on table public.basic_data to anon, authenticated;
grant select, update, delete on table public.basic_data to authenticated;
-- 공개 조회용: anon 은 일부 컬럼만 (컬럼 단위 GRANT)
--   production_code: 작품별로 같은 actor_id(예: review)를 구분해 조회하기 위해 추가 (2026-12-19)
grant select (id, created_at, actor_id, production_code, user_name, user_title, user_context) on table public.basic_data to anon;

-- id 가 시퀀스(serial) 기반일 때 필요 (identity 컬럼이면 없어도 무방)
grant usage on all sequences in schema public to anon, authenticated;

-- 2) RLS 활성화
alter table public.basic_data enable row level security;

-- 3) 정책 (재실행 대비 기존 정책 삭제 후 생성)
drop policy if exists "anon can insert basic_data" on public.basic_data; -- 이전 버전 정책명
drop policy if exists "public can insert basic_data" on public.basic_data;
drop policy if exists "admin can select basic_data" on public.basic_data;
drop policy if exists "public can select giro basic_data" on public.basic_data; -- 이전 버전 정책명 (giro 전용)
drop policy if exists "public can select actor basic_data" on public.basic_data;
drop policy if exists "admin can update basic_data" on public.basic_data;
drop policy if exists "admin can delete basic_data" on public.basic_data;

-- 방문자 / 로그인 사용자: 메세지 작성
-- 작품별 마감: 화면은 src/constants/productions.ts 의 writeClosed (true/false)
--   서버에서도 막으려면 아래 목록에서 마감한 작품 코드를 빼고 재실행 (예: 01 마감 → ('02'))
--   (2026-12-15: 시간 조건 제거 / 2026-12-18: 작품 코드 목록 방식으로 변경)
create policy "public can insert basic_data"
  on public.basic_data
  for insert
  to anon, authenticated
  with check (production_code in ('01', '02'));

-- 누구나: 확인 페이지가 있는 배우 메세지 조회
-- src/constants/actors.ts 에서 confirmPath 가 있는 배우 id 와 같게 유지 (2026-12-12 review 추가, 2026-12-18 02 작품 5명 추가)
create policy "public can select actor basic_data"
  on public.basic_data
  for select
  to anon, authenticated
  using (actor_id in (
    -- 01: 드림스 컴트루 클럽
    'giro', 'dragqueen', 'friend', 'teacher', 'student', 'papa', 'son', 'swimmer', 'coach', 'review',
    -- 02: 주찬이 살피는 미련한 중생들
    'summer', 'siwoo', 'juchan', 'purem', 'san'
  ));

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
