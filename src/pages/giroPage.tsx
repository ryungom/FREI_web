import BasicForm from '@/components/form/basicForm';
import { cn } from '@/utils/styles';

export default function GiroPage() {
  return (
    <section className="m-auto flex flex-col gap-4 justify-center items-center p-4 bg-gray-800 h-full">
      <article className="max-w-7xl w-full flex flex-col justify-center bg-white border border-amber-200 rounded-xl p-2">
        <h1 className="text-2xl">
          <span className={cn(`text-4xl`, `font-bold`)}>기로</span>
          에게 한마디!
        </h1>
      </article>

      <article className="max-w-7xl w-full">
        <BasicForm colorWhite={true} />
      </article>
    </section>
  );
}
