import BasicForm from '@/components/form/basicForm';
import DeadlineNotice from '@/components/deadlineNotice';
import type { Actor } from '@/types/actor';
import { cn } from '@/utils/styles';

// 배우에게 쓰기 페이지 (공용) — /giro, /bli ... (constants/actors.ts 의 id)
export default function ActorPage({ actor }: { actor: Actor }) {
  return (
    <section className="m-auto flex flex-col gap-4 items-center w-full h-full">
      <figure className="aspect-15/14 w-full ">
        <img
          src={`/actors/${actor.id}-port.jpg`}
          alt=""
          className="rounded-br-[10%]"
        />
      </figure>

      {/* 상단 타이틀 */}
      <article
        className={cn('max-w-7xl w-full flex justify-between items-end px-4')}
      >
        {actor.id === 'review' ? (
          <>
            <h1 className="text-xl">
              <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
                {actor.name}
              </span>
              <span>소중한 한마디</span>
            </h1>
          </>
        ) : (
          <>
            <h1 className="text-xl">
              <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
                {actor.name}
              </span>
              에게 한마디!
            </h1>
            <span className="text-[#aaa]">CAST. {actor.cast}</span>
          </>
        )}
      </article>

      {/* form */}
      <article className="max-w-7xl w-full mb-6">
        <BasicForm actor={actor} />
      </article>

      {/* 진입 안내 팝업 (배우 페이지마다 key로 재마운트 → 다시 열림, /admin 에서 on/off) */}
      <DeadlineNotice code={actor.production} />
    </section>
  );
}
