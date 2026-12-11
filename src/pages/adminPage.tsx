import AuthGate from '@/components/admin/authGate';
import MessageTable from '@/components/admin/messageTable';
import { supabase } from '@/utils/supabase';

// 관리자 페이지 (/admin) — Supabase Auth 관리자 로그인 후 표시
export default function AdminPage() {
  return (
    <AuthGate>
      <section className="flex flex-col">
        <nav className="p-2 h-12.5 flex items-center">
          <span className="font-extrabold text-4xl mr-2">FREI</span>
          <span className="mt-4">ADMIN</span>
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
            <div className="">
              <span className="p-2 block w-full h-30px bg-gray-500">
                드림스 컴 트루 클럽
              </span>
              <ul className="ml-4 mt-2">
                <li>- 전체 메세지 데이터 보기</li>
              </ul>
            </div>
          </menu>
          <article className="p-2">
            <div>
              <MessageTable />
            </div>
          </article>
        </section>
      </section>
    </AuthGate>
  );
}
