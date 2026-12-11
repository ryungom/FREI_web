import { useForm, type SubmitHandler } from 'react-hook-form';
import type { IFormInput } from '@/types/formInput';
import { supabase, FORM_TABLE } from '@/utils/supabase';

// 수정 가능한 필드 (id, created_at 제외)
type EditableFields = Omit<IFormInput, 'id' | 'created_at'>;

interface MessageEditModalProps {
  row: IFormInput;
  onClose: () => void;
  onSaved: (updated: IFormInput) => void;
}

const inputClass = 'border rounded-md px-2 py-1';

// Update: 선택한 1건 수정 모달
export default function MessageEditModal({
  row,
  onClose,
  onSaved,
}: MessageEditModalProps) {
  // React Compiler가 register() 결과를 메모이즈하면 react-hook-form이 오동작하므로 컴파일 제외
  'use no memo';

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EditableFields>({
    defaultValues: {
      actor_id: row.actor_id,
      production_code: row.production_code,
      user_name: row.user_name ?? '',
      user_title: row.user_title ?? '',
      user_context: row.user_context ?? '',
      user_sns_twitter: row.user_sns_twitter ?? false,
      user_sns_twitter_id: row.user_sns_twitter_id ?? '',
      user_sns_insta: row.user_sns_insta ?? false,
      user_sns_insta_id: row.user_sns_insta_id ?? '',
    },
  });

  const onSubmit: SubmitHandler<EditableFields> = async (values) => {
    // RLS에 막히면 에러 없이 0건 수정되므로, 수정된 행을 돌려받아 확인
    const { data, error } = await supabase
      .from(FORM_TABLE)
      .update(values)
      .eq('id', row.id)
      .select();

    if (error) {
      console.error('[Supabase update error]', error);
      alert(`수정에 실패했습니다: ${error.message}`);
      return;
    }
    if (!data || data.length === 0) {
      alert('수정된 데이터가 없습니다. 권한을 확인해주세요.');
      return;
    }

    onSaved(data[0] as IFormInput);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 text-sm"
      >
        <p className="font-bold text-base">메세지 수정 (id: {row.id})</p>

        <div className="grid grid-cols-[110px_1fr] items-center gap-2">
          <label htmlFor="edit_actor_id">actor_id</label>
          <input
            type="text"
            id="edit_actor_id"
            className={inputClass}
            {...register('actor_id', {
              required: true,
            })}
          />

          <label htmlFor="edit_production_code">production_code</label>
          <input
            type="text"
            id="edit_production_code"
            className={inputClass}
            {...register('production_code', {
              required: true,
            })}
          />

          <label htmlFor="edit_user_name">이름</label>
          <input
            type="text"
            id="edit_user_name"
            className={inputClass}
            {...register('user_name')}
          />

          <label htmlFor="edit_user_title">제목</label>
          <input
            type="text"
            id="edit_user_title"
            className={inputClass}
            {...register('user_title')}
          />

          <label htmlFor="edit_user_context" className="self-start pt-1">
            내용
          </label>
          <textarea
            id="edit_user_context"
            maxLength={500}
            className={`${inputClass} h-32`}
            {...register('user_context')}
          />

          <label htmlFor="edit_user_sns_twitter">트위터</label>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="edit_user_sns_twitter"
              {...register('user_sns_twitter')}
            />
            <input
              type="text"
              aria-label="트위터 아이디"
              placeholder="트위터 아이디"
              className={`${inputClass} flex-1`}
              {...register('user_sns_twitter_id')}
            />
          </div>

          <label htmlFor="edit_user_sns_insta">인스타</label>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="edit_user_sns_insta"
              {...register('user_sns_insta')}
            />
            <input
              type="text"
              aria-label="인스타 아이디"
              placeholder="인스타 아이디"
              className={`${inputClass} flex-1`}
              {...register('user_sns_insta_id')}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="border rounded-md py-2 cursor-pointer disabled:opacity-40"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md py-2 bg-black text-white cursor-pointer disabled:opacity-40"
          >
            {isSubmitting ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </div>
  );
}
