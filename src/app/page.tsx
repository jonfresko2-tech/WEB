import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonLink, Card, Container } from "@/components/ui";

const highlights = [
  {
    title: "Меньше теории — больше практики",
    description: "Каждую тему закрепляем мини‑проектом и шаблонами, которые можно забрать в работу.",
  },
  {
    title: "От промптов до продакшна",
    description: "Промптинг, RAG, агенты, инструменты, оценка качества и деплой.",
  },
  {
    title: "Подходит для разработки и бизнеса",
    description: "Разберём кейсы: саппорт, продажи, аналитика, контент, автоматизация процессов.",
  },
] as const;

const outcomes = [
  "Соберёте ассистента под свою задачу и подключите источники данных (RAG).",
  "Сделаете простого агента с инструментами (API/файлы/поиск) и понятными ограничениями.",
  "Научитесь измерять качество: тест‑наборы, метрики, регрессии, A/B‑подход.",
  "Подготовите безопасный релиз: политика данных, логирование, лимиты, мониторинг.",
] as const;

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-[radial-gradient(1000px_600px_at_50%_-200px,rgba(124,92,252,0.35),transparent_60%)]">
      <header className="sticky top-0 z-30 border-b border-neutral-200/70 bg-white/70 backdrop-blur dark:border-neutral-800/60 dark:bg-neutral-950/50">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            <span className="text-neutral-900 dark:text-neutral-50">AI‑интенсив</span>
            <span className="ml-2 rounded-full bg-accent/10 px-2 py-1 text-xs font-semibold text-accent dark:bg-accent/20">
              2026
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-neutral-600 dark:text-neutral-300 md:flex">
            <a className="hover:text-neutral-900 dark:hover:text-white" href="#program">
              Программа
            </a>
            <a className="hover:text-neutral-900 dark:hover:text-white" href="#format">
              Формат
            </a>
            <a className="hover:text-neutral-900 dark:hover:text-white" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle className="hidden sm:inline-flex" />
            <ButtonLink href="/checkout">Записаться</ButtonLink>
          </div>
        </Container>
      </header>

      <main>
        <section className="py-14 sm:py-20">
          <Container className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-accent">Курс по ИИ для реальных задач</p>
              <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 dark:text-white sm:text-5xl">
                Постройте AI‑ассистента и запустите MVP за 4 недели
              </h1>
              <p className="mt-4 text-lg text-neutral-700 dark:text-neutral-200">
                Без магии и “воды”: промптинг, RAG, агенты, инструменты, безопасность и измерение качества.
                Итог — работающий проект, который не стыдно показать команде.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="/checkout">Хочу на поток</ButtonLink>
                <ButtonLink href="/cart" variant="secondary">
                  Посмотреть программу
                </ButtonLink>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-xs text-neutral-600 dark:text-neutral-300">
                <span className="rounded-full border border-neutral-200 bg-white/70 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950/40">
                  Уровень: базовый → уверенный
                </span>
                <span className="rounded-full border border-neutral-200 bg-white/70 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950/40">
                  Практика: 70%
                </span>
                <span className="rounded-full border border-neutral-200 bg-white/70 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950/40">
                  Доступ к материалам: 6 мес.
                </span>
              </div>
            </div>

            <Card className="relative overflow-hidden">
              <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-2xl" />
              <div className="relative">
                <h2 className="text-lg font-semibold text-neutral-950 dark:text-white">
                  Что вы соберёте на курсе
                </h2>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                  Мини‑платформа ассистента: чат + источники данных + инструменты + контроль качества.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-neutral-700 dark:text-neutral-200">
                  {outcomes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-neutral-200/70 bg-white/60 p-3 text-center dark:border-neutral-800/60 dark:bg-neutral-950/30">
                    <div className="text-2xl font-semibold text-neutral-950 dark:text-white">4</div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-300">недели</div>
                  </div>
                  <div className="rounded-xl border border-neutral-200/70 bg-white/60 p-3 text-center dark:border-neutral-800/60 dark:bg-neutral-950/30">
                    <div className="text-2xl font-semibold text-neutral-950 dark:text-white">12</div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-300">уроков</div>
                  </div>
                  <div className="rounded-xl border border-neutral-200/70 bg-white/60 p-3 text-center dark:border-neutral-800/60 dark:bg-neutral-950/30">
                    <div className="text-2xl font-semibold text-neutral-950 dark:text-white">∞</div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-300">шаблонов</div>
                  </div>
                </div>
              </div>
            </Card>
          </Container>
        </section>

        <section id="format" className="py-14 sm:py-20">
          <Container>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              Формат обучения
            </h2>
            <p className="mt-3 max-w-2xl text-neutral-700 dark:text-neutral-200">
              Видеоуроки + домашние задания + разборы. Можно учиться в своём темпе, но поток помогает не “слиться”.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {highlights.map((h) => (
                <Card key={h.title}>
                  <h3 className="text-base font-semibold text-neutral-950 dark:text-white">{h.title}</h3>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">{h.description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section id="program" className="py-14 sm:py-20">
          <Container className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
                Программа курса
              </h2>
              <p className="mt-3 text-neutral-700 dark:text-neutral-200">
                Подробная программа — на отдельной странице, чтобы было удобно сохранять и делиться.
              </p>
              <div className="mt-6">
                <ButtonLink href="/cart" variant="secondary">
                  Открыть программу
                </ButtonLink>
              </div>
            </div>

            <Card>
              <h3 className="text-base font-semibold text-neutral-950 dark:text-white">Кому подойдёт</h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                <li>Разработчикам, которые хотят быстро внедрять ИИ‑фичи.</li>
                <li>Продактам и аналитикам, которым нужен рабочий прототип.</li>
                <li>Маркетингу/контенту — чтобы автоматизировать рутину и повысить качество.</li>
              </ul>
            </Card>
          </Container>
        </section>

        <section id="faq" className="py-14 sm:py-20">
          <Container>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              Частые вопросы
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Card>
                <h3 className="font-semibold text-neutral-950 dark:text-white">Нужен ли опыт в ML?</h3>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                  Нет. Мы концентрируемся на прикладной стороне: LLM‑интеграции, качество, безопасность, UX и деплой.
                </p>
              </Card>
              <Card>
                <h3 className="font-semibold text-neutral-950 dark:text-white">Какие технологии будут?</h3>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                  Практика на веб‑стеке (TypeScript) и API‑интеграциях. Концепции применимы к любому языку.
                </p>
              </Card>
              <Card>
                <h3 className="font-semibold text-neutral-950 dark:text-white">Будет ли сертификат?</h3>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                  Можно добавить позже. Сейчас фокус — портфолио‑проект и проверяемый результат.
                </p>
              </Card>
              <Card>
                <h3 className="font-semibold text-neutral-950 dark:text-white">Как записаться?</h3>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                  Нажмите “Записаться” — заполните заявку. После этого покажем способы оплаты и пришлём письмо.
                </p>
              </Card>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-neutral-200/70 py-10 text-sm text-neutral-600 dark:border-neutral-800/60 dark:text-neutral-300">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} AI‑интенсив</div>
          <div className="flex items-center gap-4">
            <Link className="hover:text-neutral-900 dark:hover:text-white" href="/cart">
              Программа
            </Link>
            <Link className="hover:text-neutral-900 dark:hover:text-white" href="/checkout">
              Запись
            </Link>
          </div>
        </Container>
      </footer>
    </div>
  );
}

