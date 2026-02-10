import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router,ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  value:any
  resetForm!:FormGroup;
  submitted:boolean=false;
  messageObj: any;
  rstToken: any;
  getuser: any;
  public userId!: string;
  public token!: string;
   showPassword1:boolean = false;
   showPassword2:boolean = false;
  constructor(
    private fb:FormBuilder , private router:Router ,private route:ActivatedRoute,private auth:AuthService ,private toaster:NotifectionService) {
      this.getnavigate()
     }

     ngOnInit(): void {
      if (this.auth.isAuthenticated()) {
        this.router.navigate(['/school']);
      }

      this.route.queryParams.subscribe(params => {
        console.log(params,"params.........");
        
        this.userId = params['id'];
        this.token = params['user'];
        console.log( this.token );
        
        // Use userId and token for password reset functionality
      });


      this.getuser = localStorage.getItem('email');
      this.resetpassword();
    }

      async getnavigate() {
        this.value = this.router.getCurrentNavigation()?.extras.state;
      }
      navigateAndReload() {
        this.router.navigate(['/home']).then(() => {
          setTimeout(() => {
            window.location.reload();
          }, 10);
        });
      }
      resetpassword() {
        this.getnavigate();
        console.log(this.value?.data);
        this.resetForm = this.fb.group({
          token: [this.token, Validators.required],
          new_password: [
            "",
            [
              Validators.required,
              Validators.minLength(8),
              Validators.maxLength(15),
              Validators.pattern("^(?=.{8,})(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=]).*$")
            ]
          ],
          confirm_password: ["", Validators.required]
        }, {
          validator: MustMatch('new_password', 'confirm_password')
        }
        );
      }


      get f() { return this.resetForm.controls; }
      onSubmit() {
        this.submitted = true;
        if (this.resetForm.invalid) {
          console.log("\n\n\n\n 626262626262626262",this.resetForm.value);

          return this.resetForm.markAllAsTouched();
        }

        this.auth.reset_password(this.resetForm.value)
          .subscribe(
            (res: any) => {
              this.toaster.showSuccess(res.message, "Success");
              localStorage.clear();
              localStorage.removeItem('email');
              this.router.navigate(["/login"]);
            },
            (err: any) => {
              this.toaster.showError(err.error.message, "Error");
            }
          );
      }



      togglePasswordVisibility(): void {
        this.showPassword2 = !this.showPassword2;
    }

    togglePasswordconformVisibility(): void {
      this.showPassword1 = !this.showPassword1;
  }

      // togglePasswordVisibility(inputNumber: number): void {
      //   if (inputNumber === 1) {
      //     this.showPassword1 = !this.showPassword1;
      //   } else if (inputNumber === 2) {
      //     this.showPassword2 = !this.showPassword2;
      //   }
      // }
    }
