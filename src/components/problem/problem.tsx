import { Badge } from "@/components/ui/badge";

const problems = [
  {
    id: "01",
    title: "Задачи живут отдельно от состояния",
    text: "Календарь показывает занятость, но не показывает, насколько человек готов работать.",
  },
  {
    id: "02",
    title: "Паузы воспринимаются как срыв",
    text: "Отдых появляется стихийно, а не как нормальная часть рабочего процесса.",
  },
  {
    id: "03",
    title: "План быстро теряет реалистичность",
    text: "Когда день перегружен, пользователю приходится вручную переносить и пересобирать задачи.",
  },
];

export function Problem() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-12">
      <div className="mb-8 flex flex-col items-center gap-4 text-center">
        <Badge variant="secondary" className="uppercase">
          Проблема
        </Badge>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
          Рабочий день ломается не из-за лени
        </h2>
        <p className="text-muted-foreground max-w-3xl text-base leading-7 tracking-tight sm:text-lg">
          Чаще проблема в другом: задачи копятся, состояние игнорируется, а паузы появляются только тогда, когда
          ресурс уже закончился.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {problems.map((item) => (
          <article key={item.title} className="rounded-3xl border border-black/7 bg-white/72 p-6 backdrop-blur-sm">
            <span className="mb-3 inline-flex rounded-full bg-[#FF6D20]/10 px-2.5 py-1 text-[13px] font-semibold tracking-wide text-[#FF6D20]/90">
              {item.id}
            </span>
            <h3 className="mb-2 text-xl leading-tight font-semibold">{item.title}</h3>
            <p className="text-muted-foreground text-sm leading-6">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
