"use client";

import { Badge } from "@/components/ui/badge";
import { ActivityIcon, ChartNoAxesColumnIcon, SlidersIcon, ZapIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
  alt: string;
};

const features = [
  {
    icon: <SlidersIcon size={20} />,
    title: "План дня",
    description: "День, неделя и месяц помогают видеть нагрузку без визуального шума.",
    image: "/tempo-app/calendar-day.png",
    alt: "Экран календаря дня в приложении Темпо",
  },
  {
    icon: <ZapIcon size={20} />,
    title: "Чек-ин состояния",
    description: "Короткий чек-ин показывает, насколько пользователь готов к фокусу, переключению или паузе.",
    image: "/tempo-app/state-checkin.png",
    alt: "Экран оценки состояния в приложении Темпо",
  },
  {
    icon: <ActivityIcon size={20} />,
    title: "Рекомендации",
    description: "Система предлагает переносы, паузы и более мягкий темп, если день перегружен.",
    image: "/tempo-app/home.png",
    alt: "Главный экран Темпо с рекомендацией на день",
  },
  {
    icon: <ChartNoAxesColumnIcon size={20} />,
    title: "Практики между задачами",
    description: "Фокусировка, гимнастика и рефлексия встроены в расписание, а не вынесены в отдельный ритуал.",
    image: "/tempo-app/practice-library.png",
    alt: "Экран практик в приложении Темпо",
  },
] satisfies Feature[];

export function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = features[activeIndex];

  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-6 py-12 md:px-10 md:py-18">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-10">
        <div>
          <Badge variant="secondary" className="mb-4 uppercase">
            Возможности
          </Badge>
          <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">Не список задач, а ритм дня</h2>
          <p className="text-muted-foreground mt-4 max-w-xl leading-7 tracking-tight sm:text-lg">
            Темпо собирает планирование, состояние и восстановление в один рабочий сценарий.
          </p>

          <div className="mt-6 divide-y divide-black/7" role="tablist" aria-label="Ключевые возможности Темпо">
            {features.map((feature, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={feature.title}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`w-full rounded-3xl px-4 py-4 text-left transition-[background-color,border-color,box-shadow] duration-200 ${
                    active ? "bg-[#FF6D20]/[0.05]" : "hover:bg-black/[0.025]"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-[#FF6D20]">{feature.icon}</span>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-6">{feature.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <div className="mx-auto max-w-[360px] rounded-[2.25rem] border border-black/7 bg-white/72 p-3 backdrop-blur-sm">
            <Image
              src={activeFeature.image}
              alt={activeFeature.alt}
              width={879}
              height={1832}
              sizes="(max-width: 1024px) 72vw, 360px"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
