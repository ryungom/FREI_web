import { cn } from '@/utils/styles';
import { Outlet } from 'react-router';

// 공통 레이아웃 (/admin 제외 모든 페이지에 적용)
export default function MainLayout() {
  return (
    <main
      className={cn(
        'w-full h-screen m-auto max-w-7xl bg-amber-300',
        'grid grid-rows-[60px_auto_90px]'
      )}
    >
      <header className="bg-blue-400">헤더</header>
      <Outlet />
      <footer className="bg-gray-500">푸터</footer>
    </main>
  );
}
