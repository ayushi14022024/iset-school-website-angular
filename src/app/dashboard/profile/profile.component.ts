import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { MustMatch } from 'src/app/services/Validators';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'] ,
})
export class ProfileComponent implements OnInit {

  public profileInfo :any;
  public updateForm!:FormGroup;
  public changePasswordForm!:FormGroup;
  public userAuth: any;
  public isFormSubmit: boolean = false;
  public userId: any;
  public eventOptions!:OwlOptions;
  public eventGroups!: any[]; // Define eventGroups as an array
  public userbookedEvents: any[] = [];
  public tabIndex: number = 0;
  showPassword1: boolean =false;
  showPassword2: boolean =false;
  showPassword3: boolean =false;
  submitted:boolean=false;
  bookevent: any;
  BookeventInfo: any;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router){ }

  ngOnInit(): void {
    this.initForm();
    this.getProfile();
    this.getBookEvent();
    this.bookedeventsdetails()
    this.userAuth = JSON.parse(localStorage.getItem('crd_admin_meta')!) || false;
    this.eventOptions = {

      "mouseDrag": true,
      "touchDrag": true,
      "pullDrag": true,

      // "items": 4,
      "margin": 10,
      "smartSpeed": 700,
      "loop":true,
      "autoplay": true,
      "nav":false,
      "dots":false,
      "navText": ["<span class=\"icon-left-arrow\"></span>","<span class=\"icon-right-arrow\"></span>"],
      "responsive":{
          "0":{
              "items":1,
              "margin": 0
          },
          "600":{
              "items": 2
          },
          "992":{
              "items": 3
          },
          "1200":{
              "items": 4
          }
      }
      };

      const eventsPerPage = 4;
      this.eventGroups = [];
      for (let i = 0; i < this.userbookedEvents.length; i += eventsPerPage) {
        this.eventGroups.push(this.userbookedEvents.slice(i, i + eventsPerPage));
      }

  }




  initForm() {
    this.updateForm = this.fb.group({
     user_name:['',Validators.required],
     mobile_no:['',Validators.required],
     address: [ '', Validators.required],
    })

    this.changePasswordForm = this.fb.group({
      old_password:['',Validators.required],
      new_password:['',[Validators.required,Validators.minLength(6),Validators.maxLength(15) ,Validators.pattern("^(?=.{8,})(?=.*[a-z])(?=.*[A-Z])(?=.*[*@#$%^&+=]).*$")]],
      confirm_password:['',Validators.required],
    }, {
      validator: MustMatch('new_password', 'confirm_password')
    })
  };
  get f() { return this.changePasswordForm.controls; }

  setTabIndex(index: number) {
    this.tabIndex = index;
  }

  getProfile() {
    this._spinner.show()
    this.userAuth = JSON.parse(localStorage.getItem('crd_admin_meta')!) || false;
     lastValueFrom(this._info.getUserDetailsData()).then((rs)=> {
      console.log(rs.result,"user..........");
       this.profileInfo = rs.result;
       localStorage.removeItem('DataTables_save-stage_/contact');
       this._spinner.hide()
      //  console.log("model Data",this.contactList);
    }).catch((error) => {
    //  console.log(error);
     this._spinner.hide();
    })
  }

  getBookEvent() {
    lastValueFrom(this._info.getBookEventList()).then((rs)=> {
      console.log(rs.result, "user event..........");
      // Filter out items with null event_id
      this.BookeventInfo = rs.result.filter((item: { event_id: null; }) => item.event_id !== null);
    }).catch((error) => {
      console.log(error);
    });
  }
  
  onEdit(val:any){
    console.log('\n\n\n\n 606060606060 ',val);

    this.userId =val?._id;
    this.updateForm.patchValue({
      user_name:val?.user_name,
      mobile_no:val?.mobile_no,
      address:val?.address
    });

  }


  onSubmit(){
    if(this.updateForm.invalid){
      return this.updateForm.markAllAsTouched();
    }
    this.isFormSubmit = true;
      this._spinner.show();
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



     onSubmitPassword(){
      this.submitted=true;
      if(this.changePasswordForm.invalid){
        return  this.changePasswordForm.markAllAsTouched();
      }
      this.isFormSubmit = true;
        this._spinner.show();
         lastValueFrom(this._info.userChangePassword(this.changePasswordForm.value)).then((res:any)=>{
           this.isFormSubmit = false;
           this._spinner.hide();
           this.changePasswordForm.reset();
           this._toster.showSuccess(res.message,'Success')
           localStorage.clear();
           this.router.navigate(['/home']);
         },
         (err) => {
           this.isFormSubmit = false;
           this._toster.showError(err.error.message,'Error');
           this._spinner.hide();
         }
         )
       }

       bookedeventsdetails(){
        this._info.getuserBookedEventDetails().subscribe((res:any)=>{
          if(res){
            console.log("\n\n\n\n\n 123123123123",res.result);
            if(res.result?.eventDetails?.length > 0){
              this.userbookedEvents = res.result.eventDetails;
            } else{
              this.userbookedEvents = [];
            }
          }
        })
       }


}
