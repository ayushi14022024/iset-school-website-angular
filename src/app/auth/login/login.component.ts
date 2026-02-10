
import { Component, OnInit, ElementRef, AfterViewInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormControl, FormArray } from '@angular/forms';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {
  // @ViewChild('elementToFocus') elementToFocus!: ElementRef;
addLogin!: FormGroup;
showPassword2:boolean=false;
checkname:any;
checkwebsite!: FormArray;
checkform:FormGroup;
sddcheck:any;
  constructor(private authService:AuthService, public _spinner: NgxSpinnerService, private fb:FormBuilder ,private router:Router) {
    this.checkform = this.fb.group({ checkwebsite: this.fb.array([], [Validators.required]) });

   }

  ngOnInit(): void {
  //   if (this.authService.isAuthenticated()) {

  //     this.router.navigate(['/school']);
  //  }
    this.addForm();
  }

  // ngAfterViewInit() {
  //   setTimeout(() => {
  //     this.elementToFocus.nativeElement.focus();
  //   }, 100)
  // }

  addForm(){
   this.addLogin = this.fb.group({
    user_email:['',[Validators.required, Validators.email, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$")]],
    user_password:['',Validators.required],
    })
  }
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
  forget(){
    // routerLink="/forgot-password"
    this.router.navigate(['/forgot-password']);
  }
  togglePasswordVisibility() {
    this.showPassword2 = !this.showPassword2;
}
  onSubmit(){
    if(this.addLogin.invalid){
      return this.addLogin.markAllAsTouched();
    }
    this.authService.login(this.addLogin.value);
  }

}
