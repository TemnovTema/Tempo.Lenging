"use client";

import { Badge } from "@/components/ui/badge";
import { useCallback, useEffect, useId, useState, type FocusEvent } from "react";

type VisualType = "tasks" | "state" | "recommendation" | "schedule";

type Step = {
  time: string;
  title: string;
  description: string;
  visualTitle: string;
  visualSubtitle: string;
  visualType: VisualType;
};

const steps: Step[] = [
  {
    time: "09:30",
    title: "Соберите задачи",
    description: "Добавьте рабочие и личные дела на день.",
    visualTitle: "План на день",
    visualSubtitle: "Темпо собирает задачи в один рабочий ритм.",
    visualType: "tasks",
  },
  {
    time: "10:00",
    title: "Отметьте состояние",
    description: "Быстро оцените фокус, усталость и уровень ресурса.",
    visualTitle: "Чек-ин состояния",
    visualSubtitle: "Короткая оценка помогает понять, насколько день готов к нагрузке.",
    visualType: "state",
  },
  {
    time: "12:20",
    title: "Получите рекомендацию",
    description: "Темпо предложит паузу, перенос или короткую практику.",
    visualTitle: "Рекомендация",
    visualSubtitle: "Если день перегружен, приложение предлагает более мягкий следующий шаг.",
    visualType: "recommendation",
  },
  {
    time: "14:00",
    title: "Продолжайте в новом ритме",
    description: "Расписание становится мягче, но не разваливается.",
    visualTitle: "Обновленное расписание",
    visualSubtitle: "Задачи, паузы и практики остаются в одном управляемом плане.",
    visualType: "schedule",
  },
];

const taskRows = [
  { time: "09:30", label: "Код-ревью проекта", dot: "bg-[#FF6D20]" },
  { time: "11:00", label: "Короткая прогулка", dot: "bg-[#7B9FAD]" },
  { time: "13:30", label: "Встреча с командой", dot: "bg-[#FF6D20]/60" },
  { time: "16:00", label: "Работа над документацией", dot: "bg-slate-400" },
];

const stateBars = [
  { label: "Фокус", value: 72, color: "bg-[#7B9FAD]" },
  { label: "Усталость", value: 58, color: "bg-[#FF6D20]/70" },
  { label: "Ресурс", value: 46, color: "bg-[#7B9FAD]/55" },
];

function StepVisual({ step }: { step: Step }) {
  switch (step.visualType) {
    case "tasks":
      return (
        <div className="flex min-h-0 w-full flex-1 flex-col gap-4">
          <div className="shrink-0 rounded-2xl border border-black/6 bg-white/90 px-4 py-3">
            <h4 className="text-base font-semibold tracking-tight">План на день</h4>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-2xl border border-black/6 bg-white/80 p-4">
            <div className="min-h-0 flex-1 space-y-2">
              {taskRows.map((row) => (
                <div key={row.label} className="flex items-center gap-3 text-sm">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${row.dot}`} />
                  <span className="text-muted-foreground w-12 shrink-0 tabular-nums">{row.time}</span>
                  <span className="min-w-0 font-medium">{row.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto shrink-0 border-t border-black/[0.06] pt-3">
              <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">Загрузка дня</p>
              <div className="flex h-2 overflow-hidden rounded-full bg-black/[0.06]">
                <div className="w-[72%] rounded-l-full bg-[#7B9FAD]/55" />
                <div className="w-[28%] rounded-r-full bg-[#FF6D20]/30" />
              </div>
              <p className="text-muted-foreground mt-2 text-xs leading-relaxed">Фокус и задачи · 72% · паузы и восстановление · 28%</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-white/60 px-3 py-2.5 text-xs">
            <span className="text-muted-foreground">Следующий чек-ин</span>
            <span className="font-semibold tabular-nums text-foreground">10:00</span>
          </div>
          <p className="text-muted-foreground shrink-0 text-center text-xs">5 задач · 2 паузы · день в одном списке</p>
        </div>
      );
    case "state":
      return (
        <div className="relative flex min-h-0 w-full flex-1 flex-col gap-4 overflow-hidden">
          <div className="pointer-events-none absolute -top-6 -right-10 h-32 w-32 rounded-full bg-[#7B9FAD]/20 blur-2xl" />
          <div className="pointer-events-none absolute top-20 -right-4 h-24 w-24 rounded-full bg-[#FF6D20]/10 blur-xl" />
          <div className="relative z-[1] shrink-0 rounded-2xl border border-black/6 bg-white/90 px-4 py-3">
            <h4 className="text-base font-semibold tracking-tight">Как вы сейчас?</h4>
          </div>
          <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-5">
            {stateBars.map((bar) => (
              <div key={bar.label} className="shrink-0">
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium">{bar.label}</span>
                  <span className="text-muted-foreground tabular-nums">{bar.value}%</span>
                </div>
                <div className="bg-border h-2 overflow-hidden rounded-full">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ease-out ${bar.color}`}
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="relative z-[1] mt-auto shrink-0 rounded-2xl border border-black/6 bg-white/75 p-4">
            <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">Сводка для дня</p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-[#7B9FAD]/25 bg-[#7B9FAD]/12 px-2.5 py-1 text-xs font-medium text-[#5c7a88]">
                Умеренная усталость
              </span>
              <span className="rounded-full border border-[#FF6D20]/25 bg-[#FF6D20]/10 px-2.5 py-1 text-xs font-medium text-[#c55a1f]">
                Фокус достаточен
              </span>
            </div>
            <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
              Повторный чек-ин предложат после полудня, если нагрузка вырастет.
            </p>
          </div>
        </div>
      );
    case "recommendation":
      return (
        <div className="flex min-h-0 w-full flex-1 flex-col gap-4">
          <div className="shrink-0 rounded-2xl border border-black/6 bg-white/90 px-4 py-3">
            <h4 className="text-base font-semibold tracking-tight">Рекомендовано сейчас</h4>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="shrink-0 rounded-2xl border border-[#7B9FAD]/25 bg-[#7B9FAD]/10 p-5">
              <p className="text-lg font-semibold">Дыхание 4–7–8</p>
              <p className="text-muted-foreground mt-1 text-sm">5 минут · быстрое снижение напряжения</p>
              <button
                type="button"
                tabIndex={-1}
                className="mt-4 w-full cursor-default rounded-full bg-[#FF6D20] py-2.5 text-sm font-medium text-white shadow-sm shadow-[#FF6D20]/25"
              >
                Выполнить практику
              </button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 text-sm">
              <p className="text-muted-foreground rounded-xl border border-black/6 bg-white/70 px-3 py-2">
                Перенести созвон на 30 минут
              </p>
              <p className="text-muted-foreground rounded-xl border border-black/6 bg-white/70 px-3 py-2">
                Добавить короткую прогулку
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-black/[0.06] bg-black/[0.03] px-3 py-2.5 text-xs leading-relaxed text-neutral-600">
              Практику можно начать без звука: на экране останется только таймер и короткая подсказка по шагам.
            </div>
          </div>
        </div>
      );
    case "schedule":
      return (
        <div className="flex min-h-0 w-full flex-1 flex-col gap-4">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h4 className="text-base font-semibold tracking-tight">День перестроен</h4>
            </div>
            <span className="rounded-full border border-[#7B9FAD]/30 bg-[#7B9FAD]/12 px-3 py-1 text-xs font-medium text-[#5c7a88]">
              мягкий режим
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-black/6 bg-white/80 p-4">
            <div className="min-h-0 flex-1 space-y-2">
              {[
                { time: "09:30", label: "Фокус-блок", kind: "work" },
                { time: "11:00", label: "Пауза", kind: "pause" },
                { time: "13:30", label: "Встреча", kind: "work" },
                { time: "15:00", label: "Практика", kind: "practice" },
                { time: "16:00", label: "Документация", kind: "work" },
              ].map((row) => (
                <div key={row.time} className="flex items-center gap-3 text-sm">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      row.kind === "pause"
                        ? "bg-[#7B9FAD]"
                        : row.kind === "practice"
                          ? "bg-[#FF6D20]/70"
                          : "bg-slate-400"
                    }`}
                  />
                  <span className="text-muted-foreground w-12 shrink-0 tabular-nums">{row.time}</span>
                  <span className="font-medium">{row.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto shrink-0 border-t border-black/[0.06] pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Рабочих блоков до вечера</span>
                <span className="font-semibold tabular-nums text-foreground">3</span>
              </div>
              <div className="mt-2 flex gap-1.5" aria-hidden>
                <span className="h-1.5 flex-1 rounded-full bg-[#7B9FAD]/40" />
                <span className="h-1.5 flex-1 rounded-full bg-[#7B9FAD]/40" />
                <span className="h-1.5 flex-1 rounded-full bg-[#FF6D20]/45" />
              </div>
            </div>
          </div>
          <p className="text-muted-foreground shrink-0 rounded-lg bg-black/[0.03] px-3 py-2 text-center text-xs leading-relaxed">
            Паузы уже встроены в длину блоков — пересчитывать план вручную не нужно.
          </p>
        </div>
      );
    default:
      return null;
  }
}

export function HowItWorks() {
  const panelId = useId();
  const [activeStep, setActiveStep] = useState(0);
  const [autoplayPaused, setAutoplayPaused] = useState(false);

  const pauseInteraction = useCallback(() => setAutoplayPaused(true), []);
  const resumeInteraction = useCallback((e: FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget;
    if (next instanceof Node && e.currentTarget.contains(next)) return;
    setAutoplayPaused(false);
  }, []);

  useEffect(() => {
    if (autoplayPaused) return;
    const id = window.setInterval(() => {
      setActiveStep((i) => (i + 1) % steps.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [autoplayPaused]);

  const step = steps[activeStep];

  return (
    <section
      id="how-it-works"
      className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16"
      onMouseEnter={pauseInteraction}
      onMouseLeave={() => setAutoplayPaused(false)}
      onFocusCapture={pauseInteraction}
      onBlur={resumeInteraction}
    >
      <div className="mb-8 flex flex-col items-center gap-4 text-center">
        <Badge variant="secondary" className="uppercase">
          Как работает
        </Badge>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">Как Темпо перестраивает день</h2>
        <p className="text-muted-foreground max-w-3xl text-base leading-7 tracking-tight sm:text-lg">
          Приложение не просто хранит задачи, а помогает понять, когда продолжать, когда переключиться и когда сделать
          паузу.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-stretch lg:gap-12">
        <div className="relative h-full min-h-0 w-full min-w-0 max-w-full overflow-x-hidden">
          <div
            className="pointer-events-none absolute top-8 bottom-8 left-4 z-0 w-px bg-[#7B9FAD]/28 md:top-9 md:bottom-9"
            aria-hidden
          />
          <div className="relative z-[1] flex w-full flex-col gap-2.5" role="tablist" aria-orientation="vertical" aria-label="Этапы дня">
            {steps.map((s, idx) => {
              const active = idx === activeStep;
              return (
                <div
                  key={s.time}
                  className="grid w-full min-w-0 grid-cols-[32px_minmax(0,1fr)] items-stretch gap-x-2.5 md:gap-x-3"
                >
                  <div className="flex justify-center pt-5 md:pt-6" aria-hidden>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                      <span
                        className={`rounded-full border border-white transition-[height,width,background-color,box-shadow] duration-300 ease-out ${
                          active
                            ? "h-3.5 w-3.5 bg-[#FF6D20] shadow-[0_0_0_4px_rgba(255,109,32,0.12)]"
                            : "h-2.5 w-2.5 bg-[#7B9FAD]/55"
                        }`}
                      />
                    </span>
                  </div>
                  <button
                    type="button"
                    id={`${panelId}-tab-${idx}`}
                    role="tab"
                    aria-selected={active}
                    aria-controls={`${panelId}-panel`}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => {
                      if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) {
                        setActiveStep(idx);
                      }
                    }}
                    className={`box-border flex min-h-[104px] w-full min-w-0 cursor-pointer flex-col gap-1.5 rounded-[22px] border px-6 py-5 text-left transition-[background-color,border-color,box-shadow,color] duration-300 ease-out focus-visible:ring-2 focus-visible:ring-[#FF6D20]/35 focus-visible:outline-none md:min-h-[120px] md:rounded-[26px] md:px-7 md:py-6 ${
                      active
                        ? "border-[#FF6D20]/40 bg-[rgba(255,109,32,0.09)] shadow-[0_12px_40px_rgba(255,109,32,0.08)]"
                        : "border-black/[0.04] bg-white/[0.24] hover:border-black/[0.06] hover:bg-white/35"
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold tracking-wide tabular-nums transition-colors duration-300 ease-out ${
                        active ? "text-[#FF6D20]" : "text-[#7B9FAD]"
                      }`}
                    >
                      {s.time}
                    </span>
                    <span
                      className={`text-lg leading-tight text-foreground transition-colors duration-300 ease-out ${
                        active ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span
                      className={`text-sm leading-6 transition-colors duration-300 ease-out ${
                        active ? "text-black/[0.68]" : "text-neutral-600"
                      }`}
                    >
                      {s.description}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id={`${panelId}-panel`}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${activeStep}`}
          className="flex min-h-[400px] w-full min-w-0 flex-col rounded-[2rem] border border-black/6 bg-[rgba(255,255,255,0.78)] p-8 shadow-[0_12px_40px_rgba(18,24,40,0.06)] backdrop-blur-sm md:rounded-[2.25rem] md:p-10 lg:h-full lg:min-h-0"
        >
          <div key={activeStep} className="how-it-works-visual-enter flex min-h-0 w-full flex-1 flex-col">
            <div className="shrink-0">
              <p className="text-muted-foreground mb-1 text-xs tracking-[0.1em] uppercase">Демо</p>
              <h4 className="text-xl font-semibold tracking-tight">{step.visualTitle}</h4>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{step.visualSubtitle}</p>
            </div>
            <div className="mt-6 flex min-h-0 w-full min-w-0 flex-1 flex-col">
              <StepVisual step={step} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
