import type { ProductionCode } from '@/types/production';

// 배우(캐릭터) 페이지 설정
export interface Actor {
  id: string; // url 경로 겸 basic_data.actor_id (예: giro → /giro). 작품이 달라도 겹치면 안 됨
  production: ProductionCode; // 작품 코드 → 전송 시 production_code, 쓰기 페이지 주소 앞부분
  name: string; // 배역 이름 (예: 기로) → "OO에게 한마디!"
  cast: string; // 배우 이름 (예: 맹구) → "CAST. OO"
  confirmPath?: string; // 확인 페이지 경로 (대소문자 6글자 난수). 없으면 확인 페이지 없음
}
