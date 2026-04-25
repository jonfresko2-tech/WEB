"use client";

import * as React from "react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button, Card, Container } from "@/components/ui";

type LeadFormState = {
  fullName: string;
  email: string;
  phone: string;
  goal: string;
};

const initialState: LeadFormState = {
  fullName: "",
  email: "",
  phone: "",
  goal: "",
};

/**
 * Demo "checkout" page: collects a lead and shows a success screen.
 * Real payments (Stripe/ЮKassa) can be connected later via Route Handlers.
 */
export default function CheckoutPage() {
  const [state, setState] = React.useState<LeadFormState>(initialState);
  const [submitted, setSubmitted] = React.useState(false);
  const [ticket, setTicket] = React.useState<string>("");

  function onChange<K extends keyof LeadFormState>(key: K, value: LeadFormState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const nextTicket = `AI-${Date.now().toString().slice(-6)}`;
    setTicket(nextTicket);
    setSubmitted(true);

    // Stub: in real project we would POST to /api/lead and start payment session.
    // Keep console log for dev verification only.
    // eslint-disable-next-line no-console
    console.log("Lead submitted:", { ...state, ticket: nextTicket });
  }

  return (
    <div className="min-h-dvh bg-[radial-gradient(900px_500px_at_50%_-150px,rgba(124,92,252,0.30),transparent_60%)]">
      <header className="sticky top-0 z-30 border-b border-neutral-200/70 bg-white/70 backdrop-blur dark:border-neutral-800/60 dark:bg-neutral-950/50">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            AI‑интенсив
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle className="hidden sm:inline-flex" />
            <Link
              className="text-sm font-semibold text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
              href="/cart"
            >
              Программа
            </Link>
          </div>
        </Container>
      </header>

      <main className="py-12 sm:py-16">
        <Container className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-start">
          <div>
            <p className="text-sm font-semibold text-accent">Запись на поток</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Оставьте заявку — пришлём детали и способы оплаты
            </h1>
            <p className="mt-3 max-w-2xl text-neutral-700 dark:text-neutral-200">
              Это демо‑страница. Позже подключим Stripe/ЮKassa и автоматическую выдачу доступа.
            </p>

            <Card className="mt-8">
              {!submitted ? (
                <form className="space-y-4" onSubmit={onSubmit}>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                      Имя и фамилия *
                    </label>
                    <input
                      required
                      value={state.fullName}
                      onChange={(e) => onChange("fullName", e.target.value)}
                      className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none ring-accent/40 focus:ring-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50"
                      placeholder="Иван Иванов"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={state.email}
                        onChange={(e) => onChange("email", e.target.value)}
                        className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none ring-accent/40 focus:ring-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50"
                        placeholder="example@domain.ru"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                        Телефон
                      </label>
                      <input
                        value={state.phone}
                        onChange={(e) => onChange("phone", e.target.value)}
                        className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none ring-accent/40 focus:ring-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50"
                        placeholder="+7 (999) 123‑45‑67"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                      Зачем вам ИИ? (1–2 предложения)
                    </label>
                    <textarea
                      rows={4}
                      value={state.goal}
                      onChange={(e) => onChange("goal", e.target.value)}
                      className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none ring-accent/40 focus:ring-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50"
                      placeholder="Хочу автоматизировать поддержку и сократить время ответа..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button type="submit">Отправить заявку</Button>
                    <Link
                      className="text-sm font-semibold text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
                      href="/"
                    >
                      Вернуться на лендинг
                    </Link>
                  </div>
                </form>
              ) : (
                <div>
                  <h2 className="text-lg font-semibold text-neutral-950 dark:text-white">
                    Заявка принята
                  </h2>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                    Номер заявки: <span className="font-semibold text-neutral-950 dark:text-white">{ticket}</span>
                  </p>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
                    Мы отправим письмо с деталями потока и ссылкой на оплату.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setState(initialState);
                        setSubmitted(false);
                        setTicket("");
                      }}
                    >
                      Отправить ещё одну заявку
                    </Button>
                    <Link
                      className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
                      href="/"
                    >
                      На главную
                    </Link>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <aside className="md:sticky md:top-24">
            <Card>
              <h2 className="text-base font-semibold text-neutral-950 dark:text-white">Что входит</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
                <li>12 уроков и практика</li>
                <li>Шаблоны промптов и чек‑листы</li>
                <li>Итоговый MVP‑проект</li>
                <li>Доступ к материалам 6 месяцев</li>
              </ul>

              <div className="mt-6 rounded-xl border border-neutral-200/70 bg-white/60 p-4 text-sm dark:border-neutral-800/60 dark:bg-neutral-950/30">
                <div className="font-semibold text-neutral-950 dark:text-white">Цена</div>
                <div className="mt-1 text-neutral-700 dark:text-neutral-200">
                  Укажем после подтверждения набора (демо).
                </div>
              </div>
            </Card>
          </aside>
        </Container>
      </main>
    </div>
  );
}

