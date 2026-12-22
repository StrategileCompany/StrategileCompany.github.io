'use client';

import { useLanguage } from '@/lib/i18n/LanguageProvider';

/** Primeiro foco da página, no idioma da rota. */
export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-bone-50 focus:text-ink-950 focus:px-4 focus:py-2 focus:rounded"
    >
      {t.nav.skipToContent}
    </a>
  );
}
