import { useForm, type SubmitHandler } from 'react-hook-form';
import type { BasicForm, IFormInput } from '@/types/formInput';
import { cn } from '@/utils/styles';
import { supabase, FORM_TABLE } from '@/utils/supabase';
import SendingOverlay from '@/components/form/sendingOverlay';

// alert()은 화면 갱신을 막으므로, 직전 상태 변경이 그려질 때까지 한 프레임 대기
const waitForPaint = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => setTimeout(resolve))
  );

const DEFAULT_VALUES: IFormInput = {
  actor_id: 'giro',
  production_code: '01',
  user_name: '',
  user_title: '',
  user_context: '',
};

export default function BasicForm({ colorWhite }: BasicForm) {
  // React Compiler가 register() 결과를 메모이즈하면 reset() 후 입력란이 비워지지 않으므로 이 컴포넌트는 컴파일 제외
  'use no memo';
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<IFormInput>({
    defaultValues: DEFAULT_VALUES,
  });

  // Create: 폼 데이터를 Supabase 테이블에 insert
  const onSubmit: SubmitHandler<IFormInput> = async (formData) => {
    const { error } = await supabase.from(FORM_TABLE).insert(formData);

    if (error) {
      console.error('[Supabase insert error]', error);
      alert('메세지 전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
      return;
    }

    // 입력란을 먼저 비우고, 화면에 반영(paint)된 뒤 alert 표시
    await waitForPaint();
    alert('메세지가 전송되었습니다.');
    reset(DEFAULT_VALUES);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <SendingOverlay open={isSubmitting} />
      <div
        className={cn(
          colorWhite === true ? `text-white` : `text-black`,
          'max-w-[95%] m-auto'
        )}
      >
        <input type="hidden" {...register('actor_id')} />
        <input type="hidden" {...register('production_code')} />

        <div className="grid grid-cols-[minmax(40px,_80px)_3fr] gap-y-2">
          <label htmlFor="user_name">이름</label>
          <input
            type="text"
            id="user_name"
            placeholder="이름을 입력해주세요"
            className="border rounded-xl border-white p-3"
            {...register('user_name')}
          />

          <label htmlFor="user_title">제목</label>
          <input
            type="text"
            id="user_title"
            placeholder="제목을 입력해주세요"
            className="border rounded-xl border-white p-3"
            {...register('user_title')}
          />

          <label htmlFor="user_context">내용</label>
          <textarea
            maxLength={500}
            className="h-50 border rounded-xl border-white p-3"
            id="user_context"
            placeholder="혐오발언 및 부적절한 단어는 사용하지 말아주세요. 배우들에게 상처를 주는 발언은 관리자가 삭제조취할 수 있습니다"
            {...register('user_context')}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 justify-center mt-6">
        <button
          type="button"
          onClick={() => reset(DEFAULT_VALUES)}
          className="border rounded-xl px-2 py-4 border-white text-white cursor-pointer"
        >
          초기화
        </button>
        <button
          className="border rounded-xl px-2 py-4 bg-white text-black cursor-pointer"
          type="submit"
          disabled={isSubmitting}
        >
          메세지 보내기
        </button>
      </div>
    </form>
  );
}
