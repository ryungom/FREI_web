import { useEffect, useState } from 'react';
import MessageCardList from '@/components/confirm/messageCardList';
import type { Actor } from '@/types/actor';
import type { IFormInput } from '@/types/formInput';
import { fetchPublicActorMessages } from '@/utils/supabase/actorMessages';
import { cn } from '@/utils/styles';

// 배우 확인 페이지 (공용) — constants/actors.ts 의 confirmPath (예: /ChiQxF)
export default function ActorConfirm({ actor }: { actor: Actor }) {
  const [messages, setMessages] = useState<IFormInput[]>([]);

  // 비밀번호 없이 공개 — 페이지 진입 시 해당 배우 메세지(최신순) 조회
  useEffect(() => {
    let ignore = false;

    fetchPublicActorMessages(actor.id)
      .then((result) => {
        if (!ignore) setMessages(result);
      })
      .catch((error) => console.error('[Supabase select error]', error));

    return () => {
      ignore = true;
    };
  }, [actor.id]);

  return (
    <section className="m-auto flex flex-col gap-4 justify-center items-center p-4 bg-gray-800 h-full">
      <article className="max-w-7xl w-full flex flex-col justify-center bg-white border border-amber-200 rounded-xl p-2">
        <h1 className="text-2xl">
          <span className={cn(`text-4xl`, `font-bold`)}>{actor.name}</span>{' '}
          확인페이지
        </h1>
      </article>

      <article className="max-w-7xl w-full">
        <MessageCardList messages={messages} />
      </article>
    </section>
  );
}
