// 배우(캐릭터) 페이지 설정
export interface Actor {
  id: string; // url 경로 겸 basic_data.actor_id (예: giro → /giro)
  name: string; // 배역 이름 (예: 기로) → "OO에게 한마디!"
  cast: string; // 배우 이름 (예: 맹구) → "CAST. OO"
  confirmPath?: string; // 확인 페이지 경로 (대소문자 6글자 난수). 없으면 확인 페이지 없음
}
