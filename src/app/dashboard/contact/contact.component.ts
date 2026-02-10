import { Component, ElementRef, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormControl, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit,AfterViewInit  {
  @ViewChild('elementToFocus') elementToFocus!: ElementRef;
  istable:boolean=true;
  addForm!:FormGroup;
  submitted:boolean=false;
  isFormSubmit: boolean = false;
  private geoCoder:any;
  public latitude = 51.678418;
  public longitude = 7.809007;
  public mapType = 'roadmap'; // or 'hybrid', 'satellite', 'terrain'
  public zoom = 8;
  public searchElementRef!: ElementRef;
  address: any;


  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router){ }

  ngOnInit(): void {
    this.initForm();
  }

  ngAfterViewInit() {
    this.elementToFocus.nativeElement.focus();
  }

  initForm() {
    this.addForm = this.fb.group({
     name:['',Validators.required],
     subject:['',Validators.required],
     email:['',[Validators.required,Validators.email,Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
     help_request: [ '', Validators.required],
    })
      console.log(this.addForm.value,"form......");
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
    lastValueFrom(this._info.addHelpContactDetails(this.addForm.value)).then((res)=>{
      this.addForm.reset();
      this._toster.showSuccess(res.message,'Success');
      this.router.navigate(['/contact'])
      this._spinner.hide();
    },
    (err) => {
      this._toster.showError(err.error.message,'Error');
      this._spinner.hide();
    }
    )
  }

}
