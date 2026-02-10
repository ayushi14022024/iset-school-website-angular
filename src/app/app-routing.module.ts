import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RefreshComponent } from './dashboard/includes/refresh/refresh.component';

const routes: Routes = [
  // {
  //   path : '',
  //   redirectTo : 'iset_web',
  //   pathMatch : 'full'
  // },
  // {
  //   path : 'iset_web',
  //   loadChildren : () => import('./dashboard/dashboard.module').then(res => res.DashboardModule)
  // },
  // {
  //   path : 'iset_web',
  //   loadChildren : () => import('./auth/auth.module').then(res => res.AuthModule)
  // },
  {path:'refresh',component:RefreshComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
