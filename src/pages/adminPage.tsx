import { Navigate, NavLink, useParams } from 'react-router';
import AuthGate from '@/components/admin/authGate';
import MessageTable from '@/components/admin/messageTable';
import { supabase } from '@/utils/supabase';
import { isProductionCode, PRODUCTIONS } from '@/constants/productions';

// 관리자 페이지 (/admin/:production) — Supabase Auth 관리자 로그인 후 표시
// 왼쪽 메뉴의 작품명을 누르면 해당 작품 코드(production_code)의 메세지만 표시
export default function AdminPage() {
  const { production } = useParams();
  // 없는 작품 코드면 01 로
  if (!isProductionCode(production)) {
    return <Navigate to="/admin/01" replace />;
  }

  return (
    <AuthGate>
      <section className="flex flex-col">
        <nav className="w-full p-2 h-12.5 flex items-center">
          <figure>
            <img src="/frei_logo.png" alt="" />
          </figure>

          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="ml-auto border rounded-md px-3 py-1 text-sm cursor-pointer"
          >
            로그아웃
          </button>
        </nav>
        <section className="grid grid-cols-[250px_1fr] h-screen ">
          <menu className="bg-gray-700 text-white">
            {/* 작품별 메뉴 (constants/productions.ts 순서대로) — 01: 드림스 컴트루 클럽, 02: 주찬이 살피는 미련한 중생들 */}
            {Object.values(PRODUCTIONS).map((item) => (
              <div className="" key={item.code}>
                <NavLink
                  to={`/admin/${item.code}`}
                  className="p-2 block w-full h-30px bg-gray-500"
                >
                  [ADMIN] {item.title}
                </NavLink>
                <ul className="ml-4 mt-2">
                  <li>- 전체 메세지 데이터 보기</li>
                </ul>
              </div>
            ))}
          </menu>
          <article className="p-2">
            <div>
              {/* key: 작품을 바꾸면 표를 새로 마운트 (선택·검색 초기화 후 다시 조회) */}
              <MessageTable key={production} productionCode={production} />
            </div>
          </article>
        </section>
      </section>
    </AuthGate>
  );
}
