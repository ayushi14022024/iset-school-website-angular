import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-iset-consultation',
  templateUrl: './iset-consultation.component.html',
  styleUrls: ['./iset-consultation.component.css']
})
export class IsetConsultationComponent implements OnInit {

  selectedDate: number | null = null;
  weeks: number[][] = [];
  submitted:boolean=false;
  addForm!:FormGroup;
  year: any;
  monthName: any;
  dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  totalDaysInMonth:any
  datevalue: any;
  todaydate: any;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) { }


  ngOnInit(): void {
    this.initForm() ;
    this.generateCalendar();
  }


  generateCalendar() {
    let currentWeek: number[] = [];
    for (let i = 1; i <= this.totalDaysInMonth; i++) {
      currentWeek.push(i);
      if (currentWeek.length === 7 || i === this.totalDaysInMonth) {
        this.weeks.push(currentWeek);
        currentWeek = [];
      }
    }
  }
  initForm() {

    this.addForm = this.fb.group({
      full_name:['',Validators.required],
      mobile_no:['',Validators.required],
      email:['',[Validators.required,Validators.email,Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]],
      user_query: [ '', Validators.required],
      address:['',Validators.required],
      date: ['',Validators.required],
    })
  console.log(this.addForm.value,"form......");
  
  const todayData = new Date();
const month = todayData.getMonth(); 
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
this.monthName = monthNames[month]; // "March"
// Get the year
this.year = todayData.getFullYear(); // 2024

const nextMonth = new Date(this.year, month + 1, 0);

// Get the last day of the current month (number of days)
this.totalDaysInMonth = nextMonth.getDate();

console.log("Total days in the current month:", this.totalDaysInMonth);
const day = todayData.getDay(); // Wednesday is represented as 3
const dayName = this.dayNames[day]; // "Wednesday"


// Get the date (1-31)
 this.todaydate = todayData.getDate(); // 20
  };
  get f() { return this.addForm.controls; }

datedata(event:any){
  const num = parseInt(event.target.innerHTML, 10);
  this.selectedDate = num;


this.datevalue=event.target.innerHTML;
if(this.datevalue>=this.todaydate){
  const dateofvalue=`${this.datevalue}/${this.monthName}/${this.year}`
  this.addForm.get('date')!.setValue(dateofvalue);
}else{
  this._toster.showError('Date must be Greater Than or Equal to the Current Date.', 'Invalid Date');
}

}
navigateAndReload() {
  this.router.navigate(['/home']).then(() => {
    setTimeout(() => {
      window.location.reload();
    }, 10);
  });
}
  onSubmit(){
    this.submitted = true;
    console.log("\n\n\n\n\n\n\n",this.addForm.value);
    if(this.addForm.invalid){

      return  this.addForm.markAllAsTouched();
    }
    this._spinner.show();
    lastValueFrom(this._info.addIsetConsultationDetails(this.addForm.value)).then((res)=>{
      if (res) {
      this._toster.showSuccess(res.message,'Your Consultation Requested submitted. We will contact you soon. ');
      this._spinner.hide();
      this.addForm.reset();
      this.selectedDate=null;
      }
    },
    (err) => {
      this._toster.showError(err.error.message,'Error');
      this._spinner.hide();
    }
    )
  }

}
