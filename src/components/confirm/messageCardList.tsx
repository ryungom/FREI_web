import type { IFormInput } from '@/types/formInput';

interface MessageCardListProps {
  messages: IFormInput[];
  actorId: string;
  actorName: string;
  actorProduction: string;
}
// 메세지 카드 목록 (전달받은 순서 그대로 표시 — 최신순 정렬은 DB 함수에서 처리)
export default function MessageCardList({
  messages,
  actorName,
  actorId,
  actorProduction,
}: MessageCardListProps) {
  if (messages.length === 0) {
    return (
      <div className="relative">
        <p className="text-[#666] text-center py-10 absolute top-[50%] left-[50%] translate-x-[-50%]">
          <span className="text-xl font-black">{actorName}</span>
          에게 도착한 메세지가 아직 없어요 '-^
        </p>
        <figure className="flex justify-center">
          <img
            src={`/actors/${actorId}-cha.png`}
            alt=""
            className="max-w-75 mt-5 opacity-20"
          />
        </figure>
      </div>
    );
  }

  return (
    <section>
      <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 px-4 ">
        {messages.map((message) => (
          <li
            key={message.id}
            className="flex flex-col gap-2 rounded-xl border border-[#ccc] p-4"
          >
            {actorProduction === '02' ? (
              <>
                <span className="text-white font-bold pb-2 text-xl border-b border-[#ccc]">
                  {message.user_name || '익명'}
                </span>
                <p className="mt-2 p-1 text-[#aaa] h-35 overflow-y-auto">
                  {message.user_context}
                </p>
              </>
            ) : (
              <>
                <span className="text-[#141F3F] font-bold pb-2 text-xl border-b border-[#ccc]">
                  {message.user_name || '익명'}
                </span>
                <p className="mt-2 p-1 text-[#555] h-35 overflow-y-auto">
                  {message.user_context}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
      <figure className="flex justify-center">
        <img
          src={`/actors/${actorId}-cha.png`}
          alt=""
          className="max-w-75 mt-5"
        />
      </figure>
    </section>
  );
}
