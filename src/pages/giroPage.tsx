import BasicForm from '@/components/form/basicForm';
import { cn } from '@/utils/styles';

export default function GiroPage() {
  return (
    <section className="m-auto flex flex-col gap-4 items-center w-full h-full">
      <figure className="aspect-15/14 w-full ">
        <img src="/actors/giro-port.jpg" alt="" className="rounded-br-[10%]" />
      </figure>

      {/* 상단 타이틀 */}
      <article
        className={cn('max-w-7xl w-full flex justify-between items-end px-4')}
      >
        <h1 className="text-xl">
          <span className={cn(`text-4xl font-black text-[#F3ADB6] mr-1`)}>
            기로
          </span>
          에게 한마디!
        </h1>
        <span className="text-[#aaa]">CAST. 맹구</span>
      </article>

      {/* form */}
      <article className="max-w-7xl w-full mb-6">
        <BasicForm />
      </article>
    </section>
  );
}
