import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';


import { ReactiveFormsModule } from '@angular/forms';
import { NgxSpinnerModule } from 'ngx-spinner';
import { InputErrorModule } from '../input-error/input-error.module';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { OtpComponent } from './otp/otp.component';
import { ToastrModule } from 'ngx-toastr';
import { SignupComponent } from './signup/signup.component';
import { DashboardModule } from '../dashboard/dashboard.module';
import { VerifyAccountComponent } from './verify-account/verify-account.component';



@NgModule({
  declarations: [
    LoginComponent,

    ForgotPasswordComponent,
    ResetPasswordComponent,
    OtpComponent,
    SignupComponent,
    VerifyAccountComponent,

  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    ReactiveFormsModule,
    DashboardModule,
    InputErrorModule,
  ]
})
export class AuthModule { }
