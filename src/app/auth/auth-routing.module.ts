import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { OtpComponent } from './otp/otp.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { RenderPageComponent } from '../dashboard/render-page/render-page.component';
import { SignupComponent } from './signup/signup.component';
import { DashboardComponent } from '../dashboard/dashboard/dashboard.component';
import { PrivacyPolicyComponent } from '../dashboard/privacy-policy/privacy-policy.component';
import { VerifyAccountComponent } from './verify-account/verify-account.component';



const routes: Routes = [
{
  path: '',
  component: RenderPageComponent,
  children: [
    // { path: '',redirectTo:'/',pathMatch:'full' },
    { path: '', component: DashboardComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    { path:'forgot-password' ,component : ForgotPasswordComponent},
    { path:'otp' ,component : OtpComponent},
    { path:'reset-password' ,component : ResetPasswordComponent},
    { path:'signup/privacy-policy' ,component : PrivacyPolicyComponent},
    { path: 'account-verificaion/:token', component: VerifyAccountComponent },
    // { path: 'iset_web/home', redirectTo: 'home', pathMatch: 'full' },
  ]
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
