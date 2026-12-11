import type { IFormInput } from '@/types/formInput';

interface MessageCardListProps {
  messages: IFormInput[];
}

const formatDate = (value?: string) =>
  value ? new Date(value).toLocaleString('ko-KR') : '';

// 메세지 카드 목록 (전달받은 순서 그대로 표시 — 최신순 정렬은 DB 함수에서 처리)
export default function MessageCardList({ messages }: MessageCardListProps) {
  if (messages.length === 0) {
    return (
      <p className="text-center text-white py-10">
        아직 기로에게 도착한 메세지가 없다능 '-^
      </p>
    );
  }

  return (
    <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {messages.map((message) => (
        <li
          key={message.id}
          className="flex flex-col gap-2 rounded-xl bg-white p-4"
        >
          <p className="font-bold text-lg break-all">
            {message.user_title || '제목 없음'}
          </p>
          <p className="whitespace-pre-wrap break-all flex-1">
            {message.user_context}
          </p>
          <div className="flex justify-between items-end gap-2 text-sm text-gray-500">
            <span className="break-all">
              from. {message.user_name || '익명'}
            </span>
            <span className="whitespace-nowrap">
              {formatDate(message.created_at)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
