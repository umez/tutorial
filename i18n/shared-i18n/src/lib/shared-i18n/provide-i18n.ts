import { EnvironmentProviders, LOCALE_ID, makeEnvironmentProviders } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export type SupportedLocale = 'en' | 'de' | 'fr' | 'ja';

const SUPPORTED: SupportedLocale[] = ['en', 'de', 'fr', 'ja'];
const STORAGE_KEY = 'app_locale';

function detectLocale(): SupportedLocale {
  const stored = localStorage.getItem(STORAGE_KEY) as SupportedLocale;
  if (SUPPORTED.includes(stored)) return stored;
  const browser = (navigator.language ?? 'en').split('-')[0] as SupportedLocale;
  return SUPPORTED.includes(browser) ? browser : 'en';
}

function httpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http, '/assets/i18n/', '.json');
}

export function provideI18n(): EnvironmentProviders {
  return makeEnvironmentProviders([
    // ngx-translate standalone provider
    provideTranslateService({
      defaultLanguage: 'en',
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    }),

    // LOCALE_ID drives DatePipe / CurrencyPipe / DecimalPipe
    {
      provide: LOCALE_ID,
      useFactory: detectLocale,
    },
  ]);
}
