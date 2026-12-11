import '@/App.css';
import { Route, Routes } from 'react-router';
import MainLayout from '@/layouts/mainLayout';
import Home from '@/pages/home';
import AdminPage from '@/pages/adminPage';
import { PAGE_ROUTES } from '@/routes';

function App() {
  return (
    <Routes>
      {/* 공통 레이아웃을 쓰는 페이지들 (path 없는 레이아웃 라우트 → 주소에는 영향 없음) */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        {PAGE_ROUTES.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>

      {/* 관리자 페이지는 공통 레이아웃 밖 → adminPage.tsx 자체 레이아웃만 사용 */}
      <Route path="admin" element={<AdminPage />} />
    </Routes>
  );
}

export default App;
