import BasicForm from '@/components/form/basicForm';
import DeadlineNotice from '@/components/deadlineNotice';
import type { Actor } from '@/types/actor';
import { getActorImageId } from '@/constants/productions';
import { cn } from '@/utils/styles';

// 배우에게 쓰기 페이지 (공용) — /giro, /bli ... (constants/actors.ts 의 id)
export default function ActorPage({ actor }: { actor: Actor }) {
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
      <article className={cn('w-full flex justify-between items-end px-4')}>
        {actor.id === 'review' ? (
          <>
            <h1 className="text-xl">
              <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
                {actor.name}
              </span>
              {actor.production === '02' ? (
                <span className="text-white">소중한 한마디</span>
              ) : (
                <span>소중한 한마디</span>
              )}
            </h1>
          </>
        ) : (
          <>
            <h1 className="text-xl">
              <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
                {actor.name}
              </span>
              {actor.production === '02' ? (
                <span className="text-white">에게 한마디!</span>
              ) : (
                <span>에게 한마디!</span>
              )}
            </h1>
            <span className="text-[#aaa]">CAST. {actor.cast}</span>
          </>
        )}
      </article>

      {/* form */}
      <article className="w-full mb-6 px-1">
        <BasicForm actor={actor} />
      </article>

      {/* 진입 안내 팝업 (배우 페이지마다 key로 재마운트 → 다시 열림, /admin 에서 on/off) */}
      <DeadlineNotice code={actor.production} />
    </section>
  );
}
