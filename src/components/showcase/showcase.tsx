import { CalendarCheck2Icon, CirclePauseIcon, GaugeIcon, RefreshCwIcon } from "lucide-react";

const flow = [
  {
    label: "Задача",
    title: "План на день",
    icon: <CalendarCheck2Icon className="h-4 w-4" />,
    tone: "bg-[#FF6D20]/12 text-[#FF6D20]",
  },
  {
    label: "Состояние",
    title: "Быстрый чек-ин",
    icon: <GaugeIcon className="h-4 w-4" />,
    tone: "bg-slate-300/35 text-slate-600",
  },
  {
    label: "Пауза",
    title: "Короткая практика или перенос",
    icon: <CirclePauseIcon className="h-4 w-4" />,
    tone: "bg-[#7B9FAD]/16 text-[#7B9FAD]",
  },
  {
    label: "Расписание",
    title: "Мягкая адаптация дня",
    icon: <RefreshCwIcon className="h-4 w-4" />,
    tone: "bg-[#7B9FAD]/12 text-[#4f7380]",
  },
];

export function Showcase() {
  return (
    <section className="mx-auto mt-5 mb-7 w-full max-w-6xl px-6 md:px-8">
      <div className="rounded-[2rem] border border-black/6 bg-white/60 p-7 shadow-[0_10px_30px_rgba(18,24,40,0.06)] backdrop-blur-sm md:p-9">
        <div className="hidden md:block">
          <div className="bg-border relative mb-6 h-px w-full">
            <div className="absolute top-0 left-0 h-px w-1/4 bg-[#FF6D20]/65" />
            <div className="absolute top-0 left-1/2 h-px w-1/4 bg-[#7B9FAD]/35" />
          </div>
          <div className="grid grid-cols-4 gap-6">
            {flow.map((item) => (
              <article key={item.label} className="min-w-0">
                <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-full ${item.tone}`}>{item.icon}</div>
                <p className="text-muted-foreground text-[11px] tracking-[0.08em] uppercase">{item.label}</p>
                <p className="mt-1 text-base leading-snug font-semibold">{item.title}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-4 md:hidden">
          {flow.map((item, index) => (
            <article key={item.label} className="relative flex items-start gap-3 pl-1">
              {index < flow.length - 1 && <div className="bg-border absolute top-8 left-4 h-[calc(100%+8px)] w-px" />}
              <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.tone}`}>{item.icon}</div>
              <div>
                <p className="text-muted-foreground text-[11px] tracking-[0.08em] uppercase">{item.label}</p>
                <p className="mt-1 text-base leading-snug font-semibold">{item.title}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="text-muted-foreground mt-6 text-center text-sm leading-6">
          Tempo связывает план, состояние и восстановление в один рабочий сценарий.
        </p>
      </div>
    </section>
  );
}
