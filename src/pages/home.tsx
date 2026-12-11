import { Link } from 'react-router';
import { ACTORS } from '@/constants/actors';

// 메인 index 페이지 — 배우에게 쓰기 페이지(actorPage) 링크 목록 (확인 페이지는 제외)
// 공통 header/footer는 layouts/mainLayout.tsx 에서 표시
export default function Home() {
  return (
    <nav className="m-auto flex flex-col gap-10 my-10">
      <div className="px-4">
        <span className="mb-3 inline-block font-semibold">공연후기 남기기</span>
        <ul className="m-auto grid grld-cols-1 md:grid-cols-2 gap-5 justify-items-center content-center ">
          <li>
            <li className="rounded-2xl w-75 h-25 shadow-lg">
              <Link to="/review" className="w-full h-full block">
                {/* {actor.name || actor.id} */}
                <img src={`/actors/review-banner.png`} alt="" />
              </Link>
            </li>
          </li>
        </ul>
      </div>

      <div className="w-full h-[0.5px] bg-[#ddd]"></div>

      <div className="px-4">
        <span className="mb-3 inline-block font-semibold">
          드림스 컴트루 클럽 멤버에게 후기 남기기
        </span>
        <ul className="m-auto grid grld-cols-1 md:grid-cols-2 gap-5 justify-items-center content-center ">
          {/* review 는 홈 목록에서 제외 (페이지 /review 자체는 그대로 접속 가능) */}
          {ACTORS.filter((actor) => actor.id !== 'review').map((actor) => (
            <li key={actor.id} className="rounded-2xl w-75 h-25 shadow-lg">
              {/* 배역 이름이 아직 없는 경우(review) id 로 표시 */}
              <Link to={`/${actor.id}`} className="w-full h-full block">
                {/* {actor.name || actor.id} */}
                <img src={`/actors/${actor.id}-banner.png`} alt="" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
