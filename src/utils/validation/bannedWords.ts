// 메세지 내용(user_context) 금지 단어 목록
export const BANNED_WORDS = [
  '똥꼬충',
  '병신',
  '개새끼',
  '호구',
  '씨발년',
  '시발년',
  '씨발',
  '시발',
  '새끼',
];

// 공백을 제거한 뒤 검사 → "병 신"처럼 띄어 써도 걸러짐
export const hasBannedWord = (text: string) => {
  const compact = text.replace(/\s/g, '');
  return BANNED_WORDS.some((word) => compact.includes(word));
};
