// CSV 만들기 / 다운로드 (구글 시트: 파일 > 가져오기, 엑셀: 바로 열기)

import type { CsvColumn } from '@/types/csv';

// 셀 하나를 CSV 규칙에 맞게 변환
// - 쉼표·따옴표·줄바꿈이 있으면 "..." 로 감싸고 " 는 "" 로
// - =, +, -, @ 로 시작하면 시트에서 수식으로 실행될 수 있어 앞에 ' 를 붙임 (수식 주입 방지)
function toCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (/[",\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toCsv<T>(rows: T[], columns: CsvColumn<T>[]): string {
  const header = columns.map((col) => toCell(col.header)).join(',');
  const body = rows.map((row) =>
    columns.map((col) => toCell(col.value(row))).join(',')
  );
  return [header, ...body].join('\r\n');
}

// 브라우저에서 파일로 저장
// 앞에 BOM(\uFEFF)을 붙여야 엑셀에서 한글이 깨지지 않음
export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
