import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonLink, Card, Container } from "@/components/ui";

const modules = [
  {
    week: "Неделя 1",
    title: "Промптинг и UX ассистента",
    bullets: [
      "Структура промпта: роль, цель, ограничения, формат ответа.",
      "Системные сообщения и защита от “галлюцинаций”.",
      "Дизайн диалога: уточняющие вопросы, тон, ошибки, ожидания.",
    ],
  },
  {
    week: "Неделя 2",
    title: "RAG: знания и источники",
    bullets: [
      "Документы → чанки → эмбеддинги → поиск.",
      "Промпт‑сборка и цитирование источников.",
      "Тест‑наборы для RAG и типовые провалы.",
    ],
  },
  {
    week: "Неделя 3",
    title: "Агенты и инструменты",
    bullets: [
      "Инструменты: API, функции, файлы, поиск, базы данных.",
      "Ограничения, лимиты, политика данных, аудирование действий.",
      "Планирование vs “реактивность”: когда агент не нужен.",
    ],
  },
  {
    week: "Неделя 4",
    title: "Качество, безопасность, релиз",
    bullets: [
      "Метрики: точность, полезность, токсичность, стоимость.",
      "Регрессии, версии промптов, эксперименты.",
      "Прод‑готовность: логирование, мониторинг, fallbacks.",
    ],
  },
] as const;

export default function ProgramPage() {
  return (
    <div className="min-h-dvh bg-[radial-gradient(900px_500px_at_50%_-150px,rgba(124,92,252,0.30),transparent_60%)]">
      <header className="sticky top-0 z-30 border-b border-neutral-200/70 bg-white/70 backdrop-blur dark:border-neutral-800/60 dark:bg-neutral-950/50">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            AI‑интенсив
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle className="hidden sm:inline-flex" />
            <ButtonLink href="/checkout">Записаться</ButtonLink>
          </div>
        </Container>
      </header>

      <main className="py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-accent">Программа</p>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Что будет внутри курса
            </h1>
            <p className="max-w-2xl text-neutral-700 dark:text-neutral-200">
              4 недели, 12 уроков, практические задания и шаблоны. Цель — собрать ассистента и довести до внятного MVP.
            </p>
          </div>

          <div className="mt-8 grid gap-5">
            {modules.map((m) => (
              <Card key={m.week} className="p-0">
                <div className="flex flex-col gap-1 border-b border-neutral-200/70 p-6 dark:border-neutral-800/60">
                  <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-300">{m.week}</div>
                  <div className="text-lg font-semibold text-neutral-950 dark:text-white">{m.title}</div>
                </div>
                <div className="p-6">
                  <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Card>
              <h2 className="text-base font-semibold text-neutral-950 dark:text-white">Формат</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                <li>Видеоуроки + практические задания.</li>
                <li>Шаблоны промптов и чек‑листы для релиза.</li>
                <li>Итоговый мини‑проект: ассистент под вашу задачу.</li>
              </ul>
            </Card>
            <Card>
              <h2 className="text-base font-semibold text-neutral-950 dark:text-white">Результат</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                <li>Понимание “как делать” и “как проверять”.</li>
                <li>База для внедрения ИИ‑фич в продукт/команду.</li>
                <li>Материалы и примеры для повторного использования.</li>
              </ul>
            </Card>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/checkout">Записаться на поток</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Вернуться на лендинг
            </ButtonLink>
          </div>
        </Container>
      </main>
    </div>
  );
}

