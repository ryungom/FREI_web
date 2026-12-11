import { Link } from 'react-router';
import { ACTORS } from '@/constants/actors';

// 메인 index 페이지 — 배우에게 쓰기 페이지(actorPage) 링크 목록 (확인 페이지는 제외)
// 공통 header/footer는 layouts/mainLayout.tsx 에서 표시
export default function Home() {
  return (
    <ul className="grid grld-cols-1 md:grid-cols-2 gap-5 py-8 px-4">
      {ACTORS.map((actor) => (
        <li
          key={actor.id}
          className="border border-[#ccc] rounded-2xl w-full h-full"
        >
          {/* 배역 이름이 아직 없는 경우(review) id 로 표시 */}
          <Link to={`/${actor.id}`} className="w-full h-full block p-4">
            {actor.name || actor.id}
          </Link>
        </li>
      ))}
    </ul>
  );
}
