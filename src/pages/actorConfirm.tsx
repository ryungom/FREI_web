import { useEffect, useRef, useState } from 'react';
import MessageCardList from '@/components/confirm/messageCardList';
import type { Actor } from '@/types/actor';
import { getActorImageId } from '@/constants/productions';
import type { IFormInput } from '@/types/formInput';
import { fetchPublicActorMessages } from '@/utils/supabase/actorMessages';
import { cn } from '@/utils/styles';

// 무한스크롤: 한 번에 불러오는 메세지 수
const PAGE_SIZE = 10;

// 이미 받은 메세지와 id 가 겹치는 행은 제외하고 뒤에 붙임
// (스크롤 중 새 메세지가 들어오면 페이지 경계가 밀려 같은 행이 다시 올 수 있음)
const appendUnique = (prev: IFormInput[], next: IFormInput[]) => {
  const ids = new Set(prev.map((m) => m.id));
  return [...prev, ...next.filter((m) => !ids.has(m.id))];
};

// 배우 확인 페이지 (공용) — constants/actors.ts 의 confirmPath (예: /ChiQxF)
export default function ActorConfirm({ actor }: { actor: Actor }) {
  const [messages, setMessages] = useState<IFormInput[]>([]);
  const [offset, setOffset] = useState(0); // 다음에 불러올 시작 위치 (지금까지 받은 행 수)
  const [hasMore, setHasMore] = useState(true); // 더 불러올 메세지가 남았는지
  const [initialized, setInitialized] = useState(false); // 첫 페이지 로딩 완료 여부
  const sentinelRef = useRef<HTMLDivElement>(null); // 목록 맨 아래 감지용 요소

  // 비밀번호 없이 공개 — 페이지 진입 시 첫 페이지(최신 PAGE_SIZE개) 조회
  useEffect(() => {
    let ignore = false;

    fetchPublicActorMessages(actor.production, actor.id, 0, PAGE_SIZE - 1)
      .then((result) => {
        if (ignore) return;
        setMessages(result);
        setOffset(result.length);
        setHasMore(result.length === PAGE_SIZE);
      })
      .catch((error) => {
        console.error('[Supabase select error]', error);
        if (!ignore) setHasMore(false);
      })
      .finally(() => {
        if (!ignore) setInitialized(true);
      });

    return () => {
      ignore = true;
    };
  }, [actor.production, actor.id]);

  // 다음 페이지: 감지용 요소가 화면 아래 200px 안으로 들어오면 불러옴
  // 불러온 뒤 offset 이 바뀌면 다시 등록 → 아직 화면에 보이면 한 페이지 더 (화면이 찰 때까지)
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!initialized || !hasMore || !sentinel) return;

    let ignore = false;
    let fetching = false; // 응답 전 중복 요청 방지

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || fetching) return;
        fetching = true;

        fetchPublicActorMessages(
          actor.production,
          actor.id,
          offset,
          offset + PAGE_SIZE - 1
        )
          .then((result) => {
            if (ignore) return;
            setMessages((prev) => appendUnique(prev, result));
            setOffset(offset + result.length);
            setHasMore(result.length === PAGE_SIZE);
          })
          .catch((error) => {
            console.error('[Supabase select error]', error);
            // 실패 시 무한 재시도 방지를 위해 추가 로딩 중단
            if (!ignore) setHasMore(false);
          });
      },
      { rootMargin: '0px 0px 200px 0px' }
    );

    observer.observe(sentinel);
    return () => {
      ignore = true;
      observer.disconnect();
    };
  }, [actor.production, actor.id, initialized, hasMore, offset]);

  return (
    <section className="m-auto flex flex-col gap-4 items-center max-w-5xl w-full h-full">
      <figure
        className={cn(
          actor.production === '02' ? `aspect-square` : `aspect-15/14`,
          `w-full max-w-5xl`
        )}
      >
        <img
          src={`/actors/${getActorImageId(actor)}-port.jpg`}
          alt=""
          className="rounded-br-[10%]"
        />
      </figure>

      {/* 상단 타이틀 */}
      {actor.id === 'review' ? (
        <article
          className={cn('max-w-7xl w-full flex justify-between items-end px-4')}
        >
          <h1 className="text-xl">
            <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
              {actor.name}
            </span>
            {actor.production === '02' ? (
              <span className="text-white">에 남겨진 말들</span>
            ) : (
              <span>에 남겨진 말들</span>
            )}
          </h1>
        </article>
      ) : (
        <article className={cn('w-full flex justify-between items-end px-4')}>
          <h1 className="text-xl">
            <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
              {actor.name}
            </span>
            {actor.production === '02' ? (
              <span className="text-white">에게 남겨진 말들</span>
            ) : (
              <span>에게 남겨진 말들</span>
            )}
          </h1>
          <span className="text-[#aaa]">CAST. {actor.cast}</span>
        </article>
      )}

      <article className="min-h-30 w-full mb-6">
        {/* 첫 로딩 전에는 "메세지 없음" 문구가 잠깐 보이지 않도록 대기 */}
        {initialized && (
          <MessageCardList
            messages={messages}
            actorId={getActorImageId(actor)}
            actorName={actor.name}
            actorProduction={actor.production}
          />
        )}

        {/* 무한스크롤 감지용 — 더 불러올 메세지가 있을 때만 표시 */}
        {hasMore && (
          <div ref={sentinelRef} className="py-6 text-center text-[#aaa]">
            불러오는 중...
          </div>
        )}
      </article>
    </section>
  );
}
