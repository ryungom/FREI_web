// CSV 다운로드 컬럼 정의: 헤더 이름 + 행에서 값을 꺼내는 함수
export interface CsvColumn<T> {
  header: string;
  value: (row: T) => string | number | boolean | null | undefined;
}
