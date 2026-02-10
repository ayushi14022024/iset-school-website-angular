import { Component, OnInit, ElementRef, AfterViewInit, ViewChild  } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormControl, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})




export class SignupComponent implements OnInit {
  istable:boolean=true;
  driverList: any= {}=[];
 addForm!:FormGroup;
 updateForm!:FormGroup;
  ServicedataList:any =[]
  ServicedataId: any;
  Servicedata_logo: any;
  ServicedataImage: any;
  ServicedataImageUrls: any =[];
  driverId: any;
  showPassword2:boolean=false;
  showPassword3: boolean =false;
  submitted:boolean=false;
  isFormSubmit: boolean = false;
  checkname:any;
  checkwebsite!: FormArray;
  checkform:FormGroup;
  sddcheck:any;
  privacypolicy: boolean=false;
 contentData: any;
 data: any;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {
    this.checkform = this.fb.group({ checkwebsite: this.fb.array([], [Validators.required]) });

  }

  ngOnInit(): void {
    this.initForm();
    this.fetcheprivacy()
  }
  togglePasswordVisibility(): void {
    this.showPassword2 = !this.showPassword2;
}
togglePrivacyPolicy() {
  this.privacypolicy = !this.privacypolicy;
}

  loadExternalScript(url:string) {
    const body = <HTMLDivElement>document.body;
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.defer = true;
    body.appendChild(script);
};

     initForm() {
      this.addForm = this.fb.group({
       user_name:['',Validators.required],
      //  mobile_no:['',[Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern('^[0-9]*$')]],
      mobile_no:['',Validators.required],
      user_email:['',[Validators.required, Validators.email]],
       agreedToTerms: ['', Validators.required],
       user_password:['',[Validators.required,Validators.minLength(8),Validators.maxLength(15) ,Validators.pattern("^(?=.{8,})(?=.*[a-z])(?=.*[A-Z])(?=.*[*@#$%^&+=]).*$")]],
      })
    };

    get f() { return this.addForm.controls; }
    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
    onSubmit(){
      this.submitted=true;
      if(this.addForm.invalid){
        return  this.addForm.markAllAsTouched();
      }
      this._spinner.show();
      this._info.addUserSignupDetails(this.addForm.value).subscribe((res)=>{
        if(res){
          this._toster.showSuccess(res.message,'Success');
          this.router.navigate(['/login'])
          this._spinner.hide();
        }
      },(err:any)=>{
        console.log("\n\n error",err.error.message);
        this._toster.showError(err.error.message ,"Error");
        this._spinner.hide();
      })
    }

    fetcheprivacy() {
      this._spinner.show()
       lastValueFrom(this._info.getUserPrivacyTermConditionDetailsData()).then((rs)=> {
        if(rs) {
          this._spinner.hide();
          this.contentData = rs.result.content;
          this.contentData.forEach((val :any) => {
          if(val.title == "Privacy & Policy") {
            this.data = val
          }
            return ;
          });
        }
      }).catch((error) => {
      //  console.log(error);
       this._spinner.hide();
      })
      };
}
