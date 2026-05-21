import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { SignalComponent } from './signal/signal';
import { Notfound } from './notfound/notfound';
import { ControlFlow } from './control-flow/control-flow';
import { Users } from './users/users';
import { Reactiveforms } from './reactiveforms/reactiveforms';
import { Batchmaster } from './batchmaster/batchmaster';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'users',
    component: Users,
  },
  {
    path: 'reactive-forms',
    component: Reactiveforms,
  },

  {
    path: 'signal',
    component: SignalComponent,
  },
  {
    path: 'control-flow',
    component: ControlFlow,
  },
  {
    path: 'batch',
    component: Batchmaster,
  },
  {
    path: '**',
    component: Notfound,
  },
];
