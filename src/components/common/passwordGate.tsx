import { useState, type FormEvent, type ReactNode } from "react";

interface PasswordGateProps {
  // 입력값 검증 함수. true 면 잠금 해제, false 면 비밀번호 오류, throw 하면 기타 오류
  // (서버 검증 예: Supabase RPC 호출 / 간단 잠금 예: (v) => v === "1234")
  verify: (input: string) => boolean | Promise<boolean>;
  children: ReactNode;
}

// 비밀번호를 맞게 입력해야 children을 보여주는 잠금 화면
export default function PasswordGate({ verify, children }: PasswordGateProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [checking, setChecking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setChecking(true);
    setErrorMessage(null);

    try {
      if (await verify(input)) {
        setUnlocked(true);
        return;
      }
      setErrorMessage("비밀번호가 올바르지 않습니다.");
    } catch (error) {
      console.error("[PasswordGate verify error]", error);
      setErrorMessage("확인 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setChecking(false);
    }
    setInput("");
  };

  if (unlocked) return <>{children}</>;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 w-72 rounded-xl bg-white p-6">
        <label htmlFor="gate_password" className="font-bold">
          기로 확인용 비밀번호
        </label>
        <input
          type="password"
          id="gate_password"
          autoFocus
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setErrorMessage(null);
          }}
          placeholder="비밀번호를 입력해주세요"
          className="border rounded-xl p-3"
        />
        {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
        <button type="submit" disabled={checking} className="rounded-xl py-3 bg-black text-white cursor-pointer disabled:opacity-50">
          {checking ? "확인 중..." : "확인"}
        </button>
      </form>
    </div>
  );
}
