import { useState } from 'react';
import BasicForm from '@/components/form/basicForm';
import Popup from '@/components/Popup';
import type { Actor } from '@/types/actor';
import { cn } from '@/utils/styles';
import {
  isWriteClosed,
  WRITE_CLOSED_MESSAGE,
  WRITE_DEADLINE_LABEL,
} from '@/constants/deadline';
import { useGoBack } from '@/hooks/useGoBack';

// 배우에게 쓰기 페이지 (공용) — /giro, /bli ... (constants/actors.ts 의 id)
export default function ActorPage({ actor }: { actor: Actor }) {
  // 페이지 진입 시 작성 마감 안내 팝업 (배우 페이지마다 key로 재마운트 → 다시 열림)
  const [noticeOpen, setNoticeOpen] = useState(true);
  // 진입 시점에 마감 여부 고정 (팝업 문구용)
  const [closed] = useState(isWriteClosed);
  const goBack = useGoBack();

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

      {/* 진입 안내 팝업: 오늘 23시 59분까지 작성 가능 */}
      <Popup
        open={noticeOpen}
        // 마감 후에는 닫기 대신 뒤로가기 버튼만
        confirmText={closed ? '뒤로가기' : '확인'}
        onConfirm={closed ? goBack : () => setNoticeOpen(false)}
      >
        {closed ? (
          <p className="text-center py-6 text-lg">{WRITE_CLOSED_MESSAGE}</p>
        ) : (
          <p className="text-center py-6 text-lg">
            '드림스 컴 트루 클럽' 멤버에게, <br />
            그리고 공연후기로 남기는 메세지는 <br />
            <span className="font-semibold text-red-600 text-xl">
              오늘({WRITE_DEADLINE_LABEL})<br />
            </span>
            까지 작성 가능합니다.
          </p>
        )}
      </Popup>
    </section>
  );
}
