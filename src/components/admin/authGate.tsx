import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/utils/supabase';

interface AuthGateProps {
  children: ReactNode;
}

// app_metadata 는 사용자가 직접 수정할 수 없으므로 관리자 판별에 사용 (RLS 정책과 동일 기준)
const isAdmin = (session: Session | null) =>
  session?.user.app_metadata?.role === 'admin';

// Supabase Auth 로그인 + 관리자 권한 확인 후 children 표시
export default function AuthGate({ children }: AuthGateProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // 저장된 로그인 세션 복원
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });

    // 로그인 / 로그아웃 / 토큰 갱신 반영
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('[Supabase auth error]', error);
      setErrorMessage('이메일 또는 비밀번호가 올바르지 않습니다.');
      setPassword('');
    }
    setSubmitting(false);
  };

  if (checking) return null;

  if (isAdmin(session)) return <>{children}</>;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      {session ? (
        // 로그인은 됐지만 관리자 계정이 아닌 경우
        <div className="flex flex-col gap-3 w-72 rounded-xl bg-white p-6">
          <p className="font-bold">관리자 권한이 없는 계정입니다.</p>
          <p className="text-sm text-gray-500 break-all">
            {session.user.email}
          </p>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="rounded-xl py-3 bg-black text-white cursor-pointer"
          >
            로그아웃
          </button>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-3 w-72 rounded-xl bg-white p-6"
        >
          <p className="font-bold">관리자 로그인</p>
          <label htmlFor="admin_email" className="text-sm">
            이메일
          </label>
          <input
            type="email"
            id="admin_email"
            autoComplete="username"
            autoFocus
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력해주세요"
            className="border rounded-xl p-3"
          />
          <label htmlFor="admin_password" className="text-sm">
            비밀번호
          </label>
          <input
            type="password"
            id="admin_password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호를 입력해주세요"
            className="border rounded-xl p-3"
          />
          {errorMessage && (
            <p className="text-sm text-red-500">{errorMessage}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl py-3 bg-black text-white cursor-pointer disabled:opacity-50"
          >
            {submitting ? '로그인 중...' : '로그인'}
          </button>
        </form>
      )}
    </div>
  );
}
