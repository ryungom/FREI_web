import { useEffect, useState } from 'react';
import type { IFormInput } from '@/types/formInput';
import { supabase, FORM_TABLE } from '@/utils/supabase';
import MessageEditModal from '@/components/admin/messageEditModal';
import type { CsvColumn } from '@/types/csv';
import { downloadCsv, toCsv } from '@/utils/export/csv';
import type { ProductionCode } from '@/types/production';

const formatDate = (value?: string) =>
  value ? new Date(value).toLocaleString('ko-KR') : '-';

const formatSns = (enabled?: boolean, id?: string) =>
  enabled ? `O${id ? ` (${id})` : ''}` : 'X';

// CSV 다운로드 컬럼 (SNS는 동의 여부와 아이디를 따로 나눔)
const CSV_COLUMNS: CsvColumn<IFormInput>[] = [
  { header: 'id', value: (row) => row.id },
  { header: '작성일', value: (row) => formatDate(row.created_at) },
  { header: 'actor_id', value: (row) => row.actor_id },
  { header: 'production_code', value: (row) => row.production_code },
  { header: '이름', value: (row) => row.user_name },
  { header: '제목', value: (row) => row.user_title },
  { header: '내용', value: (row) => row.user_context },
  { header: '트위터 동의', value: (row) => (row.user_sns_twitter ? 'O' : 'X') },
  { header: '트위터 아이디', value: (row) => row.user_sns_twitter_id },
  { header: '인스타 동의', value: (row) => (row.user_sns_insta ? 'O' : 'X') },
  { header: '인스타 아이디', value: (row) => row.user_sns_insta_id },
];

// 파일명용 현재 시각: 20261214_2359
const fileTimestamp = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`;
};

// basic_data 전체 조회 테이블 (최신순, actor_id 검색, 체크박스 선택 삭제 / 1건 수정)
export default function MessageTable({
  productionCode,
}: {
  productionCode: ProductionCode;
}) {
  const [rows, setRows] = useState<IFormInput[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actorKeyword, setActorKeyword] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [editingRow, setEditingRow] = useState<IFormInput | null>(null);

  useEffect(() => {
    let ignore = false;

    supabase
      .from(FORM_TABLE)
      .select('*')
      .eq('production_code', productionCode) // 선택한 작품의 메세지만
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (ignore) return;
        if (error) {
          console.error('[Supabase select error]', error);
          setErrorMessage(error.message);
        } else {
          setRows(data ?? []);
        }
        setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [productionCode]);

  const keyword = actorKeyword.trim().toLowerCase();
  const filteredRows = keyword
    ? rows.filter((row) => row.actor_id.toLowerCase().includes(keyword))
    : rows;
  const visibleIds = filteredRows
    .map((row) => row.id)
    .filter((id): id is number => id !== undefined);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));

  const toggleRow = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // 현재 화면(검색 결과)에 보이는 행 전체 선택 / 해제
  const toggleAllVisible = () => {
    setSelectedIds(allVisibleSelected ? new Set() : new Set(visibleIds));
  };

  // Update: 정확히 1건 선택했을 때만 수정 가능
  const selectedRowForEdit =
    selectedIds.size === 1
      ? rows.find((row) => row.id !== undefined && selectedIds.has(row.id))
      : undefined;

  const onSaved = (updated: IFormInput) => {
    setRows((prev) =>
      prev.map((row) => (row.id === updated.id ? updated : row))
    );
    setEditingRow(null);
  };

  // 선택한 행을 CSV로 다운로드 (표에 보이는 순서 그대로)
  const onDownloadCsv = () => {
    const selectedRows = filteredRows.filter(
      (row) => row.id !== undefined && selectedIds.has(row.id)
    );
    if (selectedRows.length === 0) return;
    downloadCsv(
      `messages_${productionCode}_${fileTimestamp()}.csv`,
      toCsv(selectedRows, CSV_COLUMNS)
    );
  };

  // Delete: 선택한 행 삭제
  const onDelete = async () => {
    const ids = [...selectedIds];
    if (ids.length === 0) return;
    if (
      !confirm(`선택한 ${ids.length}건을 삭제하시겠습니까?
삭제한 데이터는 복구할 수 없습니다.`)
    )
      return;

    setDeleting(true);
    // RLS에 막히면 에러 없이 0건 삭제되므로, 실제 삭제된 id를 돌려받아 확인
    const { data, error } = await supabase
      .from(FORM_TABLE)
      .delete()
      .in('id', ids)
      .select('id');
    setDeleting(false);

    if (error) {
      console.error('[Supabase delete error]', error);
      alert(`삭제에 실패했습니다: ${error.message}`);
      return;
    }

    const deletedIds = new Set((data ?? []).map((row) => row.id as number));
    setRows((prev) =>
      prev.filter((row) => row.id === undefined || !deletedIds.has(row.id))
    );
    setSelectedIds(new Set());

    if (deletedIds.size !== ids.length) {
      alert(
        `${ids.length}건 중 ${deletedIds.size}건만 삭제되었습니다. 권한을 확인해주세요.`
      );
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <label htmlFor="actor_filter">actor_id 검색</label>
        <input
          type="text"
          id="actor_filter"
          value={actorKeyword}
          onChange={(e) => {
            setActorKeyword(e.target.value);
            setSelectedIds(new Set()); // 검색 조건이 바뀌면 보이지 않는 행이 삭제되지 않도록 선택 초기화
          }}
          placeholder="예: giro"
          className="border rounded-md px-2 py-1"
        />
        <span className="text-sm text-gray-500">
          {filteredRows.length} / {rows.length}건
        </span>
        <button
          type="button"
          onClick={() =>
            selectedRowForEdit && setEditingRow(selectedRowForEdit)
          }
          disabled={!selectedRowForEdit || deleting}
          className="ml-auto border rounded-md px-3 py-1 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          선택 수정
        </button>
        <button
          type="button"
          onClick={onDownloadCsv}
          disabled={selectedIds.size === 0 || deleting}
          className="border rounded-md px-3 py-1 text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          CSV 다운로드 ({selectedIds.size})
        </button>
        <button
          type="button"
          onClick={onDelete}
          disabled={selectedIds.size === 0 || deleting}
          className="border rounded-md px-3 py-1 text-sm text-red-600 border-red-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {deleting ? '삭제 중...' : `선택 삭제 (${selectedIds.size})`}
        </button>
      </div>

      {loading && <p>불러오는 중입니다...</p>}
      {errorMessage && (
        <p className="text-red-500">
          데이터를 불러오지 못했습니다: {errorMessage}
        </p>
      )}

      {!loading && !errorMessage && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 w-8">
                  <input
                    type="checkbox"
                    aria-label="전체 선택"
                    checked={allVisibleSelected}
                    onChange={toggleAllVisible}
                    disabled={visibleIds.length === 0}
                  />
                </th>
                {[
                  'id',
                  '작성일',
                  'actor_id',
                  'production_code',
                  '이름',
                  '제목',
                  '내용',
                  '트위터',
                  '인스타',
                ].map((head) => (
                  <th
                    key={head}
                    className="border px-2 py-1 text-left whitespace-nowrap"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={10}
                    className="border px-2 py-4 text-center text-gray-500"
                  >
                    데이터가 없습니다.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className={
                      row.id !== undefined && selectedIds.has(row.id)
                        ? 'bg-red-50'
                        : undefined
                    }
                  >
                    <td className="border px-2 py-1 text-center">
                      {row.id !== undefined && (
                        <input
                          type="checkbox"
                          aria-label={`${row.id}번 선택`}
                          checked={selectedIds.has(row.id)}
                          onChange={() => toggleRow(row.id as number)}
                        />
                      )}
                    </td>
                    <td className="border px-2 py-1">{row.id}</td>
                    <td className="border px-2 py-1 whitespace-nowrap">
                      {formatDate(row.created_at)}
                    </td>
                    <td className="border px-2 py-1">{row.actor_id}</td>
                    <td className="border px-2 py-1">{row.production_code}</td>
                    <td className="border px-2 py-1">{row.user_name || '-'}</td>
                    <td className="border px-2 py-1">
                      {row.user_title || '-'}
                    </td>
                    <td className="border px-2 py-1 whitespace-pre-wrap">
                      {row.user_context || '-'}
                    </td>
                    <td className="border px-2 py-1">
                      {formatSns(row.user_sns_twitter, row.user_sns_twitter_id)}
                    </td>
                    <td className="border px-2 py-1">
                      {formatSns(row.user_sns_insta, row.user_sns_insta_id)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {editingRow && (
        <MessageEditModal
          row={editingRow}
          onClose={() => setEditingRow(null)}
          onSaved={onSaved}
        />
      )}
    </div>
  );
}
