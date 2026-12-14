import { cn } from '@/utils/styles';
import { Link, Outlet } from 'react-router';

// 공통 레이아웃 (/admin 제외 모든 페이지에 적용)
export default function MainLayout() {
  return (
    <main
      className={cn(
        //7xl이 1280px
        'w-full h-screen m-auto max-w-5xl',
        // 60px은 안내문구가 없을경우
        'grid grid-rows-[60px_auto_90px]'
        // 'grid grid-rows-[100px_auto_90px]'
      )}
    >
      <header className="m-auto flex flex-col items-center gap-2">
        <figure>
          <Link to="/">
            <img src="/title.png" alt="드림스 컴 트루 클럽 로고입니다." />
          </Link>
        </figure>
        {/* <h1 className="text-red-600 animate-warning">
          * 12월 14일 23시 59분까지 작성이 가능합니다.
        </h1> */}
      </header>
      <Outlet />
      <footer className="flex flex-col items-center justify-center border-t border-[#ccc]">
        <h5 className="text-[12px] text-[#ccc] mb-[10px]">
          PROJECT FREI ⓒ 2026. DREAMS COME TRUE CLUB
        </h5>
        <figure>
          <img src="/frei_logo.png" alt="프레이 로고입니다." />
        </figure>
      </footer>
    </main>
  );
}
