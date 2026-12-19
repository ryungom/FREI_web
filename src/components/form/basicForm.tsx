import { useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router';
import {
  useForm,
  useWatch,
  type FieldErrors,
  type SubmitHandler,
} from 'react-hook-form';
import type { BasicFormProps, IFormInput } from '@/types/formInput';
import { cn } from '@/utils/styles';
import { supabase, FORM_TABLE } from '@/utils/supabase';
import Buttons from '@/components/Buttons';
import Checkbox from '@/components/Checkbox';
import Popup from '@/components/Popup';
import { hasBannedWord } from '@/utils/validation/bannedWords';
import { isWriteClosed, WRITE_CLOSED_MESSAGE } from '@/constants/deadline';
import { useGoBack } from '@/hooks/useGoBack';
import {
  getProductionHome,
  PRODUCTIONS,
  getActorImageId,
} from '@/constants/productions';

// 전송중 팝업 최소 노출 시간 (ms)
const SENDING_MIN_MS = 2000;

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// 전송 단계: 대기 → 확인(되묻기) → 전송중 → 완료
type SendStep = 'idle' | 'confirm' | 'sending' | 'done';

// actor_id, production_code 는 페이지(배우)마다 다르므로 props 로 받아서 채움
const getDefaultValues = (actor: BasicFormProps['actor']): IFormInput => ({
  actor_id: actor.id,
  production_code: actor.production, // 배우의 작품 코드 (01, 02 ...)
  user_name: '',
  user_title: '',
  user_context: '',
  user_sns_insta: false,
  user_sns_insta_id: '',
});

export default function BasicForm({ actor }: BasicFormProps) {
  // React Compiler가 register() 결과를 메모이즈하면 reset() 후 입력란이 비워지지 않으므로 이 컴포넌트는 컴파일 제외
  'use no memo';
  const DEFAULT_VALUES = getDefaultValues(actor);
  const { register, handleSubmit, reset, control, setValue } =
    useForm<IFormInput>({
      defaultValues: DEFAULT_VALUES,
    });
  const navigate = useNavigate();
  const productionHome = getProductionHome(actor.production);
  const goBack = useGoBack(productionHome);

  // 인스타 아이디 수집 동의 흐름
  // 체크 → 팝업 → 확인 시 user_sns_insta = true + 아이디 입력란 활성화
  // 취소 / 체크 해제 시 비활성화 + 입력값 비움
  const [instaPopupOpen, setInstaPopupOpen] = useState(false);
  const instaAgreed = useWatch({ control, name: 'user_sns_insta' }) === true;

  const onInstaCheck = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setInstaPopupOpen(true);
      return;
    }
    setValue('user_sns_insta', false);
    setValue('user_sns_insta_id', '');
  };

  const onInstaAgree = () => {
    setValue('user_sns_insta', true);
    setInstaPopupOpen(false);
  };

  const onInstaDisagree = () => {
    setInstaPopupOpen(false);
  };

  // 검증 실패 시 첫 번째 오류 메세지를 팝업으로 표시 (null 이면 닫힘)
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onInvalid = (errors: FieldErrors<IFormInput>) => {
    // 화면 순서(내용 → 이름)대로 먼저 걸린 오류 하나만 안내
    const message =
      errors.user_context?.message ?? errors.user_name?.message ?? null;
    setErrorMessage(message);
  };

  // 전송 흐름: 검증 통과 → "정말로 보내시겠습니까?" → 전송중(최소 2초) → 완료
  const [sendStep, setSendStep] = useState<SendStep>('idle');
  const [pendingData, setPendingData] = useState<IFormInput | null>(null);

  // 검증 통과 시 바로 보내지 않고 되묻기 팝업 표시
  const onSubmit: SubmitHandler<IFormInput> = (formData) => {
    // 마감 시각이 지났으면 전송 막기
    if (isWriteClosed(actor.production)) {
      setErrorMessage(WRITE_CLOSED_MESSAGE);
      return;
    }
    setPendingData(formData);
    setSendStep('confirm');
  };

  const onCancelSend = () => {
    setPendingData(null);
    setSendStep('idle');
  };

  // Create: 폼 데이터를 Supabase 테이블에 insert
  const onConfirmSend = async () => {
    if (!pendingData) return;
    // 되묻기 팝업을 띄워둔 사이 마감이 지난 경우도 막기
    if (isWriteClosed(actor.production)) {
      setPendingData(null);
      setSendStep('idle');
      setErrorMessage(WRITE_CLOSED_MESSAGE);
      return;
    }
    setSendStep('sending');

    // insert 와 2초 대기를 동시에 → 응답이 빨라도 전송중 팝업은 최소 2초 노출
    const [{ error }] = await Promise.all([
      supabase.from(FORM_TABLE).insert(pendingData),
      wait(SENDING_MIN_MS),
    ]);
    setPendingData(null);

    if (error) {
      console.error('[Supabase insert error]', error);
      setSendStep('idle');
      // 전송 도중 마감이 지나 서버(RLS)에서 거부된 경우 마감 안내
      setErrorMessage(
        isWriteClosed(actor.production)
          ? WRITE_CLOSED_MESSAGE
          : '메세지 전송에 실패했습니다. 잠시 후 다시 시도해주세요.'
      );
      return;
    }

    reset(DEFAULT_VALUES);
    setSendStep('done');
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
        <div className={cn('max-w-[95%] m-auto')}>
          <input type="hidden" {...register('actor_id')} />
          <input type="hidden" {...register('production_code')} />

          <div className="grid grid-cols-[auto_1fr] gap-2 text-[#aaa]">
            <label htmlFor="user_context" className="text-[#F3ADB6]">
              *
            </label>
            {actor.id === 'review' ? (
              <textarea
                maxLength={400}
                className="h-50 border rounded-xl border-[#ccc] p-3"
                id="user_context"
                placeholder={`공연을 보신 후 '${PRODUCTIONS[actor.production].title}'에 하고싶은 말씀을 남겨주세요. 혐오발언 및 부적절한 단어, 배우들에게 상처를 주는 문장들은 관리자에 의해 삭제될 수 있습니다.`}
                {...register('user_context', {
                  validate: {
                    // 공백만 입력한 경우도 빈칸으로 처리
                    required: (v) =>
                      (v ?? '').trim() !== '' || '메세지 내용을 입력해주세요.',
                    banned: (v) =>
                      !hasBannedWord(v ?? '') ||
                      '금지 단어가 포함되어 있습니다. 내용을 수정해주세요.',
                  },
                })}
              />
            ) : (
              <textarea
                maxLength={400}
                className="h-50 border rounded-xl border-[#ccc] p-3"
                id="user_context"
                placeholder={`${actor.name}에게 하고싶은 말씀을 남겨주세요. 혐오발언 및 부적절한 단어, 배우들에게 상처를 주는 문장들은 관리자에 의해 삭제될 수 있습니다.`}
                {...register('user_context', {
                  validate: {
                    // 공백만 입력한 경우도 빈칸으로 처리
                    required: (v) =>
                      (v ?? '').trim() !== '' || '메세지 내용을 입력해주세요.',
                    banned: (v) =>
                      !hasBannedWord(v ?? '') ||
                      '금지 단어가 포함되어 있습니다. 내용을 수정해주세요.',
                  },
                })}
              />
            )}

            <label htmlFor="user_name" className="text-[#F3ADB6]">
              *
            </label>
            <input
              type="text"
              id="user_name"
              placeholder="성함 혹은 닉네임을 입력해주세요"
              className="border rounded-xl border-[#ccc] p-3"
              {...register('user_name', {
                validate: (v) =>
                  (v ?? '').trim() !== '' || '성함 혹은 닉네임을 입력해주세요.',
              })}
            />
          </div>
        </div>

        {/* 인스타 아이디: 동의(팝업 확인) 후에만 입력 가능 */}
        {actor.production === '02' ? (
          <div className="py-5"></div>
        ) : (
          <div className="w-full bg-[#141F3F] px-3 py-5 flex flex-col items-center my-15">
            <Checkbox
              id="user_sns_insta"
              className="col-start-2 mb-2 text-white"
              label="SNS(인스타그램) 후기 이벤트 참여여부"
              checked={instaAgreed}
              onChange={onInstaCheck}
            />
            <input
              type="text"
              id="user_sns_insta_id"
              placeholder="인스타그램 아이디를 입력해주세요"
              className={cn(
                `col-start-2 border rounded-xl border-[#ccc] p-3 min-w-[300px]`,
                `bg-white disabled:bg-gray-700`
              )}
              {...register('user_sns_insta_id', { disabled: !instaAgreed })}
            />
          </div>
        )}

        <div className="flex gap-5 justify-center">
          <Buttons
            type="reset"
            text="초기화"
            onClick={() => reset(DEFAULT_VALUES)}
          />

          <Buttons
            type="submit"
            text="전송"
            className="border border-white"
            disabled={sendStep === 'sending'}
          />
        </div>

        <Popup
          open={instaPopupOpen}
          title="인스타그램 아이디 수집 동의"
          onConfirm={onInstaAgree}
          onCancel={onInstaDisagree}
        >
          {/* 내용이 길어지면 이 영역만 스크롤 (높이 제한이 있어야 overflow 가 동작) */}
          <article className="flex flex-col max-h-[60vh] overflow-y-auto overscroll-contain">
            {/* event 안내문구 */}
            <div className="flex flex-col gap-5 items-center border-b border-[#ccc] pb-6">
              <span>본 이벤트는</span>
              <figure>
                <img src="/stud.png" alt="" />
              </figure>
              <p className="text-center">
                STUD와 함께하는 이벤트로서
                <br />
                관람객분들의 수집된 SNS 아이디는
                <br /> 행사종료(26.12.31)이후 파기됌을
                <br />
                안내드립니다.
              </p>
            </div>
            <figure className="my-8">
              <img src="/stud_event.png" alt="" />
            </figure>
          </article>
        </Popup>
      </form>

      {/* 전송 되묻기 팝업 */}
      <Popup
        open={sendStep === 'confirm'}
        confirmText="전송"
        cancelText="취소"
        onConfirm={onConfirmSend}
        onCancel={onCancelSend}
      >
        {actor.id === 'review' ? (
          <p className="text-center pt-2 pb-6 text-lg">
            전송 이후에는 <br />
            수정할 수 없습니다.
            <br /> <span className="font-black text-2xl">전송</span>
            할까요?
          </p>
        ) : (
          <p className="text-center pt-2 pb-6 text-lg">
            전송 이후에는 <br />
            수정할 수 없습니다.
            <br />
            <br />
            {actor.name}에게 메세지를
            <br /> <span className="font-black text-2xl">전송</span>
            할까요?
          </p>
        )}
      </Popup>

      {/* 전송중 팝업: 버튼 없음 (onConfirm 미전달) */}
      <Popup open={sendStep === 'sending'}>
        <figure className="w-full">
          <img
            src="/frei_logo.png"
            alt=""
            className="block max-w-40 m-auto animate-bounce"
          />
        </figure>
        <p className="text-center pt-2 pb-6" role="status" aria-live="polite">
          전송중입니다
        </p>
      </Popup>

      {/* 전송 완료 팝업 */}
      <Popup
        open={sendStep === 'done'}
        confirmText="확인"
        // 확인 시 홈('/')으로 이동
        onConfirm={() => navigate(productionHome)}
      >
        <div className="flex flex-col items-center">
          <figure>
            <img src={`/actors/${getActorImageId(actor)}-cha.png`} alt="" />
          </figure>
          <p className="text-center text-lg pb-6">
            " 메세지 전송이 완료되었습니다. <br />
            감사합니다!! "
          </p>
        </div>
      </Popup>

      {/* 검증 오류 / 전송 실패 팝업 */}
      <Popup
        open={errorMessage !== null}
        // 마감 안내는 닫기 대신 뒤로가기 버튼만
        confirmText={
          errorMessage === WRITE_CLOSED_MESSAGE ? '뒤로가기' : '확인'
        }
        onConfirm={
          errorMessage === WRITE_CLOSED_MESSAGE
            ? goBack
            : () => setErrorMessage(null)
        }
      >
        <p className="text-center py-6">{errorMessage}</p>
      </Popup>
    </>
  );
}
