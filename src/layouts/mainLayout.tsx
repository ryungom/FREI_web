import { cn } from '@/utils/styles';
import { Link, Outlet } from 'react-router';
import {
  getProductionHome,
  getProductionLogo,
  PRODUCTIONS,
} from '@/constants/productions';
import { useCurrentProduction } from '@/hooks/useCurrentProduction';

// 공통 레이아웃 (/admin 제외 모든 페이지에 적용)
export default function MainLayout() {
  // 주소 첫 경로로 작품 판단 → 로고 이미지·링크를 작품별로 (01: / + title.png, 02: /02 + title-02.png)
  const production = useCurrentProduction();
  console.log(PRODUCTIONS[production]);

  return (
    <main
      className={cn(
        //7xl이 1280px
        'w-full h-full min-w-screen min-h-screen m-auto max-w-5xl',
        // 60px은 안내문구가 없을경우
        'grid grid-rows-[80px_auto_90px]',
        // 'grid grid-rows-[100px_auto_90px]'
        production === '02' ? 'bg-[#1a2227]' : 'bg-white'
      )}
    >
      <header className="m-auto flex flex-col items-center gap-2">
        <figure className="aspect-square w-full max-w-18">
          <Link to={getProductionHome(production)}>
            <img
              src={getProductionLogo(production)}
              alt={`${PRODUCTIONS[production].title} 로고입니다.`}
              className="w-full h-full object-contain"
            />
          </Link>
        </figure>
        {/* <h1 className="text-red-600 animate-warning">
          * 12월 14일 23시 59분까지 작성이 가능합니다.
        </h1> */}
      </header>
      <Outlet />
      <footer className="flex flex-col items-center justify-center border-t border-[#ccc]">
        <h5 className="text-[12px] text-[#ccc] mb-[10px]">
          PROJECT FREI ⓒ 2026. {PRODUCTIONS[production].engTit}
        </h5>
        <figure>
          <img src="/frei_logo.png" alt="프레이 로고입니다." />
        </figure>
      </footer>
    </main>
  );
}
