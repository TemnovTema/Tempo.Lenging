import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Совместимость с TestimonialCard / marquee (если понадобятся на других страницах). */
export type Testimonial = {
  id: string;
  title: string;
  content: string;
  helps?: string[];
};

type Accent = "orange" | "blue" | "slate" | "neutral";

type AudienceBlock = {
  id: string;
  title: string;
  tension: string;
  rhythm: string;
  chips: string[];
  accent: Accent;
  /** Размещение в md+ grid 12 колонок */
  gridClass: string;
  /** Визуальный акцент (широкая нижняя карточка) */
  emphasis?: boolean;
};

const audiences: AudienceBlock[] = [
  {
    id: "students",
    title: "Студенты",
    tension: "Пары, дедлайны, проекты и личные дела собираются в один перегруженный день.",
    rhythm: "Понятный план, короткие паузы и вечер без ручной пересборки задач.",
    chips: ["План дня", "Чек-ин", "Практики"],
    accent: "orange",
    gridClass: "md:col-span-5 md:col-start-1 md:row-start-1",
  },
  {
    id: "designers",
    title: "Дизайнеры и креаторы",
    tension: "Глубокая работа, правки, созвоны и поиск идей требуют разного уровня ресурса.",
    rhythm: "Чередование фокуса, переключения и восстановления без потери творческого темпа.",
    chips: ["Фокус-блоки", "Рефлексия", "Мягкие переносы"],
    accent: "blue",
    gridClass: "md:col-span-7 md:col-start-6 md:row-span-2 md:row-start-1",
  },
  {
    id: "remote",
    title: "Удалённые специалисты",
    tension: "Когда работа и дом смешиваются, день легко теряет границы.",
    rhythm: "Чёткий старт, паузы между блоками и понятное завершение нагрузки.",
    chips: ["Календарь дня", "Паузы", "Завершение дня"],
    accent: "slate",
    gridClass: "md:col-span-5 md:col-start-1 md:row-start-2",
  },
  {
    id: "teams",
    title: "Команды",
    tension: "Созвоны, задачи и личная нагрузка часто остаются невидимыми для процесса.",
    rhythm: "Паузы и состояние становятся частью рабочего ритма, а не личной проблемой сотрудника.",
    chips: ["Видимость нагрузки", "Общий ритм", "Прозрачные паузы"],
    accent: "neutral",
    gridClass: "md:col-span-12 md:col-start-1 md:row-start-3",
    emphasis: true,
  },
];

const markerClass: Record<Accent, string> = {
  orange: "bg-[#FF6D20]/90",
  blue: "bg-[#7B9FAD]/90",
  slate: "bg-[#7B9FAD]/55",
  neutral: "bg-gradient-to-r from-[#FF6D20]/75 to-[#7B9FAD]/65",
};

const cardSurface: Record<Accent, string> = {
  orange:
    "bg-gradient-to-br from-[#FF6D20]/[0.07] via-white/[0.72] to-white/[0.65]",
  blue: "bg-gradient-to-br from-[#7B9FAD]/[0.09] via-white/[0.72] to-white/[0.62]",
  slate: "bg-gradient-to-b from-slate-200/35 via-white/[0.7] to-white/[0.62]",
  neutral:
    "bg-gradient-to-br from-[#FF6D20]/[0.05] via-white/[0.74] to-[#7B9FAD]/[0.06]",
};

function RhythmCard({ block }: { block: AudienceBlock }) {
  const { title, tension, rhythm, chips, accent, gridClass, emphasis } = block;

  return (
    <article
      className={cn(
        "relative flex min-h-0 min-w-0 flex-col rounded-[26px] border border-black/[0.07] p-6 shadow-[0_10px_34px_rgba(18,24,40,0.05)] backdrop-blur-sm md:h-full md:p-7",
        cardSurface[accent],
        emphasis &&
          "border-[#FF6D20]/18 shadow-[0_16px_48px_rgba(255,109,32,0.07)] ring-1 ring-[#FF6D20]/10",
        gridClass,
      )}
    >
      <div className={cn("mb-5 flex items-center gap-3", emphasis && "md:flex-row md:items-end md:justify-between")}>
        <span className={cn("h-1.5 w-11 shrink-0 rounded-full", markerClass[accent])} aria-hidden />
        {emphasis && (
          <span className="text-muted-foreground hidden text-xs font-medium tracking-wide uppercase md:inline">
            Командный ритм
          </span>
        )}
      </div>
      <h3 className={cn("mb-4 font-semibold tracking-tight text-foreground", emphasis ? "text-2xl md:text-3xl" : "text-xl md:text-2xl")}>
        {title}
      </h3>
      <div className="space-y-5">
        <div>
          <p className="text-muted-foreground mb-1.5 text-xs font-semibold tracking-wide uppercase">Напряжение</p>
          <p className="text-[15px] leading-7 text-foreground/90 md:text-base">{tension}</p>
        </div>
        <div>
          <p className="text-muted-foreground mb-1.5 text-xs font-semibold tracking-wide uppercase">Нужный ритм</p>
          <p className="text-[15px] leading-7 text-foreground/90 md:text-base">{rhythm}</p>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-black/[0.06] bg-white/55 px-3 py-1.5 text-xs font-medium text-[#4a5d66] md:text-[13px]"
          >
            {chip}
          </span>
        ))}
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section className="mx-auto w-full max-w-6xl overflow-x-hidden px-6 py-12 md:px-10 md:py-18">
      <div className="mb-10 flex flex-col items-center gap-4 text-center">
        <Badge variant="secondary" className="uppercase tracking-wide">
          Сценарии использования
        </Badge>
        <h2 className="max-w-[22ch] text-center text-3xl leading-[1.1] font-medium tracking-tight sm:max-w-none sm:text-5xl">
          Один продукт — разные ритмы дня
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base leading-7 tracking-tight sm:text-lg">
          Темпо подстраивается не под идеальный график, а под реальные сценарии: учебу, проектную работу, удалёнку и
          командную нагрузку. Для тех, у кого день перегружен задачами, состоянием и переключениями — не «ещё один
          список дел», а опора в ритме работы и восстановления.
        </p>
      </div>

      <div className="mx-auto max-w-[1180px]">
        <div className="grid grid-cols-1 gap-4 md:auto-rows-min md:grid-cols-12 md:gap-5">
          {audiences.map((block) => (
            <RhythmCard key={block.id} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}
