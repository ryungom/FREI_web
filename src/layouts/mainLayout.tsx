import { cn } from '@/utils/styles';
import { Link, Outlet } from 'react-router';

// 공통 레이아웃 (/admin 제외 모든 페이지에 적용)
export default function MainLayout() {
  return (
    <main
      className={cn(
        //7xl이 1280px
        'w-full h-screen m-auto max-w-5xl',
        'grid grid-rows-[60px_auto_90px]'
      )}
    >
      <header className="m-auto">
        <figure>
          <Link to="/">
            <img src="/title.png" alt="드림스 컴 트루 클럽 로고입니다." />
          </Link>
        </figure>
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
