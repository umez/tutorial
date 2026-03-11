
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'effects',
    pathMatch: 'full',
  },
  {
    path: 'effects',
    loadComponent: () => import('./effects/effects').then((m) => m.Effects),
  },
  {
    path: 'computed',
    loadComponent: () => import('./computed/computed').then((m) => m.Computed),
  },
  {
    path: 'linked',
    loadComponent: () => import('./linked/linked').then((m) => m.Linked),
  },
  {
    path: 'fun-with-effect',
    loadComponent: () =>
      import('./fun-with-effect/fun-with-effect').then((m) => m.FunWithEffect),
  },
  {
    path: 'injection-context',
    loadComponent: () =>
      import('./injection-context/injection-context').then((m) => m.InjectionContext)
  },
  {
    path: 'rxjs-interop',
    loadComponent: () =>
      import('./rxjs-interop/rxjs-interop').then((m) => m.RxjsInterop)
  },
  {
    path: 'immutability-in-signals',
    loadComponent: () =>
      import('./immutability-in-signals/immutability-in-signals').then((m) => m.ImmutabilityInSignals)
  },
  {
    path: 'signal-api',
    loadComponent: () =>
      import('./signal-api/signal-api').then((m) => m.SignalApi)
  },
  {
    path: 'service-signal',
    loadComponent: () =>
      import('./service-signal/service-signal').then((m) => m.ServiceSignal)
  },

  {
    path: 'router-input',
    loadChildren: () =>
      import('./router-input/router-input.routes').then((m) => m.ROUTER_INPUT_ROUTES),
  },
  {
    path: 'resource-api',
    loadComponent: () =>
      import('./resource-api/resource-api').then((m) => m.ResourceApi),
  }
  ,
  {
    path: 'fun-with-resource-api',
    loadComponent: () =>
      import('./fun-with-resource-api/fun-with-resource-api').then((m) => m.FunWithResourceApi),
  }

];
