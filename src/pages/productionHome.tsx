import { Link } from 'react-router';
import { getActors } from '@/constants/actors';
import {
  // PRODUCTIONS,
  getWritePath,
} from '@/constants/productions';
import type { ProductionCode } from '@/types/production';

// 작품 홈 (02 → /02) — 해당 작품 배우 쓰기 페이지 링크 목록 (텍스트만, 스타일은 추후 작업)
// 01 홈은 기존 pages/home.tsx ('/') 그대로 사용
export default function ProductionHome({ code }: { code: ProductionCode }) {
  return (
    <nav className="m-auto flex flex-col gap-10 my-10">
      <div className="px-4">
        <span className="mb-3 inline-block font-semibold text-white">
          공연후기 남기기
        </span>
        <ul className="m-auto grid grid-cols-1 md:grid-cols-2 gap-5 justify-items-center content-center ">
          <li className="rounded-2xl w-75 h-25 shadow-lg">
            <Link to="/02/review" className="w-full h-full block">
              <img src="/review-02-banner.png" alt="" />
            </Link>
          </li>
        </ul>
      </div>

      <div className="w-full h-[0.5px] bg-[#ddd]"></div>

      <div className="px-4">
        <span className="mb-3 inline-block font-semibold text-white">
          배우들에게 후기 남기기
        </span>
        {/* <div>
          <span className="font-semibold">{PRODUCTIONS[code].title}</span>
          <br />
        </div> */}
        <ul className="m-auto grid grid-cols-1 md:grid-cols-2 gap-5 justify-items-center content-center">
          {getActors(code)
            .filter((actor) => actor.id !== 'review')
            .map((actor) => (
              <li key={actor.id}>
                <Link to={getWritePath(actor)}>
                  <img src={`/actors/${actor.id}-banner.png`} alt="" />
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );
}
