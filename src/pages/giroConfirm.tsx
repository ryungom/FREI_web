import { useState } from "react";
import PasswordGate from "@/components/common/passwordGate";
import MessageCardList from "@/components/confirm/messageCardList";
import type { IFormInput } from "@/types/formInput";
import { fetchActorMessages } from "@/utils/supabase/actorMessages";
import { cn } from "@/utils/styles";

const ACTOR_ID = "giro";

export default function GiroPage() {
  const [messages, setMessages] = useState<IFormInput[]>([]);

  // 비밀번호는 DB(actor_access)에서 검증 — 맞으면 giro 메세지(최신순)를 받아옴
  const verify = async (password: string) => {
    const result = await fetchActorMessages(ACTOR_ID, password);
    if (!result) return false;
    setMessages(result);
    return true;
  };

  return (
    <PasswordGate verify={verify}>
      <main className="m-auto flex flex-col gap-4 justify-center items-center p-4 bg-gray-800 h-screen">
        <section className="max-w-7xl w-full flex flex-col justify-center bg-white border border-amber-200 rounded-xl p-2">
          <h1 className="text-2xl">
            <span className={cn(`text-4xl`, `font-bold`)}>기로</span> 확인페이지
          </h1>
        </section>

        <section className="max-w-7xl w-full">
          <MessageCardList messages={messages} />
        </section>
      </main>
    </PasswordGate>
  );
}
