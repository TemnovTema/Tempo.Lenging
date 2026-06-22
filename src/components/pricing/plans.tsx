import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";
import Link from "next/link";

const practices = [
  {
    title: "Практика фокуса",
    description: "Короткий вход в работу перед сложной задачей, чтобы снизить инерцию старта.",
  },
  {
    title: "Практика переключения",
    description: "Мягкий переход между контекстами, когда день дробится на созвоны и быстрые задачи.",
  },
  {
    title: "Практика восстановления",
    description: "Небольшая пауза для тела и внимания, чтобы держать темп без выгорания.",
  },
];

export function Plans() {
  return (
    <section className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
      <h1 className="mt-8 mb-4 text-center text-3xl font-bold md:text-4xl">Прототип Темпо</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl text-center text-base leading-7">
        Здесь собраны базовые сценарии, которые показывают, как Темпо помогает выстроить устойчивый рабочий день.
      </p>
      <ul className="mb-8 grid w-full gap-4 md:grid-cols-3">
        {practices.map((practice) => (
          <li key={practice.title} className="bg-card rounded-2xl border p-5">
            <div className="text-foreground mb-2 flex items-center gap-2 text-base font-semibold">
              <div className="bg-success grid place-items-center rounded-full p-0.5">
                <CheckIcon className="size-4 p-0.5 text-white" />
              </div>
              {practice.title}
            </div>
            <p className="text-muted-foreground text-sm leading-6">{practice.description}</p>
          </li>
        ))}
      </ul>
      <Button className="mb-8 w-fit" size="lg" asChild>
        <Link href="/#how-it-works">Посмотреть сценарий</Link>
      </Button>
      <div className="text-muted-foreground flex justify-center gap-8 text-sm underline">
        <Link href="/#features">Изучить возможности</Link>
        <Link href="/#practices">Собрать свой ритм</Link>
      </div>
    </section>
  );
}
