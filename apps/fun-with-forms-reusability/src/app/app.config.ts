import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideSignalFormsConfig } from '@angular/forms/signals';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(appRoutes),
    //  provideSignalFormsConfig({
    //   classes: {
    //     'invalid': ctrl => ctrl.state().invalid(),
    //     'touched': ctrl => ctrl.state().touched(),
    //     'marked-invalid': ctrl => ctrl.state().invalid() && ctrl.state().touched(),
    //   }
    // })
  ],
};
