import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import {NavigationExtras, Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  public forgotForm!:FormGroup
  public submitted:boolean = false;
  public resetEmail: any;
  public resetype: any;
  public userLang: any;

  constructor(
    @Inject(PLATFORM_ID)
    private platformIdc: any,
    private fb:FormBuilder, private router:Router ,private auth:AuthService ,private toaster:NotifectionService) { }

  ngOnInit(): void {
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/school']);
   }
    this.getForgotEmail();
  }

  getForgotEmail(){
    this.forgotForm =this.fb.group({
      user_email:['',[Validators.required, Validators.email]],
      // type:"USER"
    })
  }

  get f(){return this.forgotForm.controls}
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
  onSubmit(){

    if(this.forgotForm.invalid){
      return this.forgotForm.markAllAsTouched();
    }
    this.submitted = true;

    this.auth.forgot_email_password(this.forgotForm.value).subscribe((res)=>{
      console.log("res",res);
      this.toaster.showSuccess(res.message , 'Success');
      // this.forgotForm.reset();
      this.router.navigate(['/forgot-password']);

    },
    (err)=>{
      this.toaster.showError(err.error.message ,'Error')
    })
  }

}
