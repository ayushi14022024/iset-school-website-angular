
import { Component, ElementRef, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';

@Component({
  selector: 'app-iset-school',
  templateUrl: './iset-school.component.html',
  styleUrls: ['./iset-school.component.css']
})
export class ISETSchoolComponent implements OnInit {
  istable:boolean=true;
  isFormSubmit: boolean = false;
  updateForm!:FormGroup;
  addForm!:FormGroup;
  eventsList: any;
  imagesList:any;
   contactId: any;
  Id: any;
  singleContact: any;
  submitted:boolean=false;
  videosList: any;
  userList: any;
  userAuth: any;
  // Profile: any;
  formatProfile: any;
  changepasswordForm!: FormGroup;
  showPassword1: boolean =false;
  showPassword2: boolean =false;
  showPassword3: boolean =false;
  public event: boolean = true;
  public image: boolean = false;
  public video: boolean = false;
  public profile: boolean = false;
  public tabIndex: number = 0;
  userId: any;
   constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {

    }


  ngOnInit(): void {
    this.fetcheuser();
    this.UpdateForm();
    this.userAuth = JSON.parse(localStorage.getItem('crd_admin_meta')!) || false;

  }

  fetcheuser() {
      this._spinner.show()
      this.userAuth = JSON.parse(localStorage.getItem('crd_admin_meta')!) || false;
       lastValueFrom(this._info.getUserDetailsData()).then((rs)=> {
        console.log(rs.result,"user..........");
         this.userList = rs.result;
         localStorage.removeItem('DataTables_save-stage_/contact');

         this._spinner.hide()
        //  console.log("model Data",this.contactList);
      }).catch((error) => {
      //  console.log(error);
       this._spinner.hide();
      })
    };
    showPassword = false;

    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    };

    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
    setTabIndex(index: number) {
      this.tabIndex = index;
    }

    UpdateForm(){
      this.updateForm = this.fb.group({
        user_name:['',Validators.required],
        mobile_no:['',Validators.required],
        address:['',Validators.required]
      })
    };

    onEdit(val:any){
      this.userId =val?._id;
      this.updateForm.patchValue({
        user_name:val?.user_name,
        mobile_no:val?.mobile_no,
        address:val?.address
      });

    }


  updateSubmit(){
   this.isFormSubmit = true;
        this._spinner.show();
        console.log(this.updateForm.value);

      lastValueFrom(this._info.UserUpdateProfileData(this.userId,this.updateForm.value)).then((rs)=>{
        // this._toster.showSuccess(rs.message ,"Success");
        this.router.navigateByUrl('/refresh', { skipLocationChange: true }).then(() => {
          this.router.navigate(['/school']);
          });

        this._spinner.hide();
      }).catch((error)=>{
        this._toster.showError(error.error.message ,"Error");

        this._spinner.hide();
      })
    }
}
