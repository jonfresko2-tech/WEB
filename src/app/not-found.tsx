import Link from "next/link";

import { ButtonLink, Card, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-neutral-50 dark:bg-neutral-950">
      <Container className="flex min-h-dvh items-center justify-center py-16">
        <Card className="max-w-lg">
          <h1 className="text-xl font-semibold text-neutral-950 dark:text-white">
            Страница не найдена
          </h1>
          <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-200">
            Возможно, ссылка устарела. Вернитесь на главную или откройте программу курса.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/">На главную</ButtonLink>
            <ButtonLink href="/cart" variant="secondary">
              Программа
            </ButtonLink>
            <Link
              className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900"
              href="/checkout"
            >
              Записаться
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
}

