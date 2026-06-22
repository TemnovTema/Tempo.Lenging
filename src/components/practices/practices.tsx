import { Badge } from "@/components/ui/badge";
import { ActivityIcon, Flower2Icon, FocusIcon, SparklesIcon } from "lucide-react";
import Image from "next/image";

const practices = [
  {
    title: "Фокусировка",
    time: "5 мин",
    icon: <FocusIcon className="h-4 w-4" />,
    color: "bg-[#FF6D20]/14 text-[#FF6D20] border-[#FF6D20]/30",
  },
  {
    title: "Гимнастика",
    time: "3 мин",
    icon: <ActivityIcon className="h-4 w-4" />,
    color: "bg-[#7B9FAD]/16 text-[#7B9FAD] border-[#7B9FAD]/26",
  },
  {
    title: "Дыхание",
    time: "2 мин",
    icon: <Flower2Icon className="h-4 w-4" />,
    color: "bg-slate-300/35 text-slate-600 border-slate-400/30",
  },
  {
    title: "Рефлексия",
    time: "4 мин",
    icon: <SparklesIcon className="h-4 w-4" />,
    color: "bg-[#7B9FAD]/12 text-[#4f7380] border-[#7B9FAD]/24",
  },
];

export function Practices() {
  return (
    <section id="practices" className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-16">
      <div className="mb-7 flex flex-col items-center gap-4 text-center">
        <Badge variant="secondary" className="uppercase">
          Практики
        </Badge>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
          Паузы, которые встроены в рабочий день
        </h2>
        <p className="text-muted-foreground max-w-3xl text-base leading-7 tracking-tight sm:text-lg">
          Короткие практики помогают переключиться, снять напряжение и вернуться к задачам без отдельного ритуала.
        </p>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-3xl border border-black/7 bg-white/55 p-4 backdrop-blur-sm md:p-5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {practices.map((item) => (
              <article
                key={item.title}
                className={`inline-flex min-w-[10.5rem] items-center gap-2.5 rounded-full border px-3 py-2 ${item.color}`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/60">{item.icon}</div>
                <span className="text-sm font-medium">{item.title}</span>
                <span className="text-xs opacity-85">{item.time}</span>
              </article>
            ))}
          </div>
          <p className="text-muted-foreground mt-4 text-center text-sm leading-6">
            Практика появляется в расписании тогда, когда день становится плотным.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[340px]">
          <div className="rounded-[2.25rem] border border-black/7 bg-white/72 p-3 backdrop-blur-sm">
            <Image
              src="/tempo-app/practice-session.png"
              alt="Экран практики в приложении Темпо"
              width={879}
              height={1832}
              sizes="(max-width: 1024px) 70vw, 340px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
