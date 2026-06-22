import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import Link from "next/link";

function AccordionItemFAQs(props: React.ComponentProps<typeof AccordionItem>) {
  return (
    <AccordionItem
      {...props}
      className={cn(
        "bg-secondary/30 data-[state=open]:bg-card data-[state=open]:border-border rounded-lg border border-transparent px-5 py-2 transition-colors data-[state=open]:shadow-sm lg:px-7",
        props.className,
      )}
    />
  );
}

function AccordionTriggerFAQs(props: React.ComponentProps<typeof AccordionTrigger>) {
  return (
    <AccordionTrigger
      {...props}
      className={cn("[&[data-state=open]>svg]:text-foreground text-base lg:text-lg", props.className)}
    />
  );
}

function AccordionContentFAQs(props: React.ComponentProps<typeof AccordionContent>) {
  return <AccordionContent {...props} className={cn("text-muted-foreground lg:text-base", props.className)} />;
}

export function FAQs() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2 md:gap-14 md:px-10 md:py-25">
      <div className="flex w-full flex-col gap-6">
        <Badge variant="secondary" className="mb-2 uppercase">
          Вопросы и ответы
        </Badge>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
          Часто
          <br />
          задаваемые <span className="text-muted-foreground">вопросы</span>
        </h2>
        <p className="max-w-lg text-xs leading-6 tracking-tight sm:text-base">
          Коротко объясняем, как устроен Темпо и где он помогает в реальном дне.
        </p>
        <Button className="w-fit" size="lg" asChild>
          <Link href="/#features">Изучить возможности</Link>
        </Button>
      </div>
      <Accordion type="single" collapsible defaultValue="tasks" className="grid w-full gap-4">
        <AccordionItemFAQs value="tasks">
          <AccordionTriggerFAQs>Темпо — это таск-менеджер?</AccordionTriggerFAQs>
          <AccordionContentFAQs>
            <p>
              Не совсем. В Темпо есть задачи и календарь, но главный фокус — не хранение дел, а управление рабочим
              ритмом: нагрузкой, паузами и состоянием.
            </p>
          </AccordionContentFAQs>
        </AccordionItemFAQs>
        <AccordionItemFAQs value="habits">
          <AccordionTriggerFAQs>Чем Темпо отличается от трекера привычек?</AccordionTriggerFAQs>
          <AccordionContentFAQs>
            <p>
              Трекеры привычек обычно требуют регулярного повторения действий. Темпо работает с конкретным днем:
              задачами, усталостью, фокусом и восстановлением.
            </p>
          </AccordionContentFAQs>
        </AccordionItemFAQs>
        <AccordionItemFAQs value="meditation">
          <AccordionTriggerFAQs>Это приложение для медитации?</AccordionTriggerFAQs>
          <AccordionContentFAQs>
            <p>
              Нет. Практики в Темпо короткие и прикладные: фокусировка, разминка, рефлексия. Они встроены в
              расписание как часть работы.
            </p>
          </AccordionContentFAQs>
        </AccordionItemFAQs>
        <AccordionItemFAQs value="study">
          <AccordionTriggerFAQs>Можно ли использовать Темпо для учебы?</AccordionTriggerFAQs>
          <AccordionContentFAQs>
            <p>
              Да. Сценарий подходит для студентов: пары, проекты, подготовка к экзаменам и отдых можно собрать в один
              управляемый ритм.
            </p>
          </AccordionContentFAQs>
        </AccordionItemFAQs>
        <AccordionItemFAQs value="overload">
          <AccordionTriggerFAQs>Что происходит, если день перегружен?</AccordionTriggerFAQs>
          <AccordionContentFAQs>
            <p>
              Темпо предлагает снизить плотность расписания: перенести часть задач, добавить паузу или выбрать более
              мягкий режим работы.
            </p>
          </AccordionContentFAQs>
        </AccordionItemFAQs>
      </Accordion>
    </div>
  );
}
