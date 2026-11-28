import { cn } from "../../utils/styles";
// import { useForm, SubmitHandler } from "react-hook-form";

interface BasicForm {
  colorWhite: boolean;
}

interface IFormInput {
  id?: number;
  created_at?: string;
  actor_id: string;
  production_code: string;
  user_name?: string;
  user_title?: string;
  user_context?: string;
  user_sns_twitter?: boolean;
  user_sns_insta?: boolean;
  user_sns_twitter_id?: string;
  user_sns_insta_id?: string;
}

export default function BasicForm({ colorWhite }: BasicForm) {
  // const { register, handleSubmit } = useForm<IFormInput>();
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  //   setError,
  //   reset,
  // } = useForm<UserForm>();
  return (
    <form>
      <div className={cn(colorWhite === true ? `text-white` : `text-black`, "max-w-[95%] m-auto")}>
        <input type="hidden" name="actor_id" value="giro" />
        <input type="hidden" name="production_code" value="01" />

        <div className="grid grid-cols-[80px_1fr] gap-y-2">
          <label htmlFor="user_name">이름</label>
          <input type="text" id="user_name" placeholder="이름을 입력해주세요" className="border rounded-xl border-white p-3" />

          <label htmlFor="user_title">제목</label>
          <input type="text" id="user_title" placeholder="제목을 입력해주세요" className="border rounded-xl border-white p-3" />

          <label htmlFor="user_context">내용</label>
          <textarea maxLength={500} className="h-50 border rounded-xl border-white p-3" id="user_context" placeholder="혐오발언 및 부적절한 단어는 사용하지 말아주세요. 배우들에게 상처를 주는 발언은 관리자가 삭제조취할 수 있습니다" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 justify-center mt-6">
        <button className="border rounded-xl px-2 py-4 border-white text-white cursor-pointer">초기화</button>
        <button className="border rounded-xl px-2 py-4 bg-white text-black cursor-pointer" type="submit">
          메세지 보내기
        </button>
      </div>
    </form>
  );
}
