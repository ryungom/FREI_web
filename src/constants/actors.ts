import type { Actor } from '@/types/actor';

// 배우 페이지 목록 — 여기만 수정하면 쓰기 페이지(/id)와 확인 페이지(/confirmPath)가 함께 생성됨
// 이미지 규칙 (public/actors/):
//   - 쓰기 페이지 상단 이미지: /actors/{id}-port.jpg
//   - 전송 완료 팝업 이미지:   /actors/{id}-cha.png
// 확인 페이지에 메세지가 보이려면 basic_data.sql 공개 조회 정책의 actor_id 목록에도 추가해야 함
export const ACTORS: Actor[] = [
  { id: 'swimmer', name: '수영선수', cast: '니다', confirmPath: 'xZqDOM' }, // 수영선수 확인 페이지
  { id: 'teacher', name: '교사', cast: '추추', confirmPath: 'bWgWDI' }, // 교사 확인 페이지
  { id: 'dragqueen', name: '드랙퀸', cast: '소보로', confirmPath: 'ScTYtx' }, // 드랙퀸 확인 페이지
  { id: 'papa', name: '사장', cast: '탓짱', confirmPath: 'SUkCFX' }, // 사장 확인 페이지
  { id: 'giro', name: '기로', cast: '맹구', confirmPath: 'ChiQxF' }, // 기로 확인 페이지
  { id: 'coach', name: '코치', cast: '고가을', confirmPath: 'MtgDbo' }, // 코치 확인 페이지
  { id: 'student', name: '제자', cast: '동건', confirmPath: 'VXUFKb' }, // 제자 확인 페이지
  { id: 'friend', name: '친구', cast: '라이노', confirmPath: 'THMpKf' }, // 친구 확인 페이지
  { id: 'sun', name: '아들', cast: '리태', confirmPath: 'WovFtl' }, // 아들 확인 페이지
  // TODO: review 의 배역 이름(name)·CAST(cast) 미정 — 확인 페이지 없음
  { id: 'review', name: '공연관람평', cast: '', confirmPath: 'ZAFfsQ' },
];
