import type { ComponentType } from "react";
import GiroPage from "@/pages/giroPage";
import GiroConfirm from "@/pages/giroConfirm";

interface PageRoute {
  path: string; // 대소문자 혼합 6글자 난수
  Component: ComponentType;
}

// 페이지 추가 시 여기에 { path, Component } 한 줄씩 추가
export const PAGE_ROUTES: PageRoute[] = [
  { path: "giro", Component: GiroPage }, // 기로에게 쓰기 페이지
  { path: "ChiQxF", Component: GiroConfirm }, // 기로 확인 페이지
];
