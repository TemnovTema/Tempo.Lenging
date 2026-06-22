import { Nav } from "@/components/hero/nav";
import { BackgroundBlur } from "@/components/ui/background-blur";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <div className="z-1 relative grid w-full place-items-center p-8">
      <BackgroundBlur className="-top-20 md:-top-10" />
      <Nav />
      <div className="mt-14 flex flex-col items-center gap-4">
        <Pill className="border border-black/8 bg-white/65 px-4 py-2 backdrop-blur-md">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6D20] shadow-[0_0_0_4px_rgba(255,109,32,0.12)]" />
          <p className="text-muted-foreground text-xs font-medium sm:text-sm">Задачи · состояние · паузы</p>
        </Pill>
        <h1 className="text-center text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.98] font-medium tracking-tight">
          Рабочий день
          <span className="block">в вашем ритме</span>
        </h1>
        <p className="max-w-[48rem] text-center text-[clamp(1.25rem,2.2vw,1.5rem)] leading-[1.35] tracking-tight text-black/78">
          Темпо помогает вести задачи, отслеживать ресурс и встраивать паузы в расписание без перегруза и хаоса.
        </p>
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            className="w-fit border-transparent bg-[#FF6D20] text-white shadow-lg shadow-[0_14px_32px_rgba(255,109,32,0.28)] hover:bg-[#f0621a]"
            size="lg"
            asChild
          >
            <Link href="/#practices">Собрать свой ритм</Link>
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
        <div className="mt-4 w-full max-w-6xl">
          <div className="relative mx-auto flex max-w-[980px] items-end justify-center px-2 pb-2 pt-6 sm:px-4">
            <div className="pointer-events-none absolute inset-x-10 bottom-4 h-40 rounded-full bg-[#7B9FAD]/10 blur-3xl" />

            <div className="hidden md:block md:w-[30%] md:max-w-[260px] md:translate-x-8 md:translate-y-6 md:rotate-[-10deg]">
              <Image
                src="/tempo-app/state-checkin.png"
                alt=""
                width={879}
                height={1832}
                sizes="260px"
                className="h-auto w-full drop-shadow-[0_24px_48px_rgba(20,22,31,0.14)]"
              />
            </div>

            <div className="relative z-[1] w-full max-w-[360px] sm:max-w-[390px] md:max-w-[400px]">
              <Image
                src="/tempo-app/home.png"
                alt="Главный экран приложения Темпо"
                width={879}
                height={1832}
                sizes="(max-width: 768px) 78vw, 400px"
                className="h-auto w-full drop-shadow-[0_26px_60px_rgba(20,22,31,0.18)]"
                priority
              />
            </div>

            <div className="hidden md:block md:w-[30%] md:max-w-[260px] md:-translate-x-8 md:translate-y-10 md:rotate-[10deg]">
              <Image
                src="/tempo-app/calendar-month.png"
                alt=""
                width={879}
                height={1832}
                sizes="260px"
                className="h-auto w-full drop-shadow-[0_24px_48px_rgba(20,22,31,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
