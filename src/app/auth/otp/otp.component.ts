import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthService } from 'src/app/services/auth.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-otp',
  templateUrl: './otp.component.html',
  styleUrls: ['./otp.component.css']
})
export class OtpComponent implements OnInit {
  otpForm!: FormGroup;
  validEmailId: any;
  errorEmailId: any;
  otpData: any = [];
  resetToken: any;
  otpAsString: any;
  Resend: any = [];
  ResendEmail: any;
  userAuthData: any;
  rsetToken: any;
  checkType: any;
  constructor(
    @Inject(PLATFORM_ID)
    private platformId: any,
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private toaster: NotifectionService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/']);
   }
    // var localStorage: any;
    if (isPlatformBrowser(this.platformId)) {
      // this.userAuthData = JSON.parse(localStorage.getItem("email"));
      this.ResendEmail = localStorage.getItem('email');
      // this.checkType = localStorage.getItem('type');
    } else {
      // server specific logic
    }

    this.VerificationCodeForm();
  }

  // resend() {
  //   this.spinner.show();
  //   // console.log('email==>',localStorage.getItem('email'));

  //   this.auth.resend_otp({ email: this.ResendEmail }).subscribe((res) => {
  //     this.Resend = res.response;
  //     // if (isPlatformBrowser(this.platformId)) {
  //     //   localStorage.setItem('resetToken', res.response.token);
  //     // } else {
  //     //   // server specific logic
  //     // }
  //     this.toaster.showSuccess(res.message, 'Success');
  //     this.router.navigate(['/otp']);
  //     this.spinner.hide();
  //   }),
  //     (err: any) => {
  //       this.toaster.showError(err.error.message, 'Error');
  //     };
  // }

  VerificationCodeForm() {
    this.otpForm = this.fb.group({
      firstOtp: ['' ,Validators.required],
      secondOtp: ['',Validators.required],
      thirdOtp: ['',Validators.required],
      forthOtp: ['',Validators.required],
    });
  }

  onSubmit() {
    if(this.otpForm.invalid){
      this.toaster.showInfo("Please Enter Valid OTP","Info");
      return this.otpForm.markAllAsTouched()
    }
    this.spinner.show();
    this.otpAsString = this.otpData.join('');

    if (this.otpAsString) {
      this.auth
        .verify({ otp: this.otpAsString.toString() ,user_name:this.ResendEmail })
        .subscribe(
          (res) => {
            if (res) {
              this.toaster.showSuccess(res.message, 'Success');
              this.spinner.hide();
              this.toaster.showSuccess(res.message, 'Success');
                localStorage.setItem('email', res.result.email);
                this.router.navigate(['/reset-password']);
            }
          },
          (err) => {
            this.toaster.showError(err.error.message, 'Error');
            this.spinner.hide();
          }
        );
    } else {
      this.toaster.showError('Please enter OTP', 'Error');
      this.spinner.hide();
    }
  }

  otpController(event: any, next: any, prev: any, index: any) {
    if (index === 4 && !next) {
      this.otpData.push(event.target.value);
      // console.log(this.otpData);
    }
    if (index === 1 && !prev) {
      this.otpData.splice(index - 1);
      // console.log(this.otpData);
      //   this.otpAsString=+this.otpData.join('');
      // console.log(this.otpAsString);
    }
    if (event.target.value.length < 1 && prev) {
      this.otpData.splice(index - 1);
      // console.log(this.otpData);
      return prev.focus();
    } else if (next && event.target.value.length > 0) {
      this.otpData.push(event.target.value);
      // console.log(this.otpData);
      return next.focus();
    } else {
      return 0;
    }
  }
}
