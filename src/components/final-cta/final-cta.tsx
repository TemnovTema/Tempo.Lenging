import { Button } from "@/components/ui/button";
import Link from "next/link";

export function FinalCta() {
  return (
    <section id="prototype" className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <div className="rounded-4xl border border-black/7 bg-white/72 px-6 py-10 text-center backdrop-blur-sm md:px-10">
        <h2 className="mx-auto max-w-3xl text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
          Соберите день, в котором есть место работе и паузам
        </h2>
        <p className="text-muted-foreground mx-auto mt-4 max-w-3xl text-base leading-7 tracking-tight sm:text-lg">
          Посмотрите, как Темпо помогает планировать задачи, учитывать состояние и мягко перестраивать расписание.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            className="w-fit border-transparent bg-[#FF6D20] text-white shadow-lg shadow-[0_14px_32px_rgba(255,109,32,0.28)] hover:bg-[#f0621a]"
            size="lg"
            asChild
          >
            <Link href="/pricing">Посмотреть прототип</Link>
          </Button>
          <Button
            className="w-fit border border-[#FF6D20]/45 bg-white/55 text-[#FF6D20] hover:bg-[#FF6D20]/8"
            size="lg"
            variant="secondary"
            asChild
          >
            <Link href="/#how-it-works">Как это работает</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
