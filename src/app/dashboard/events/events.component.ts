
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})

export class EventsComponent implements OnInit {
  istable:boolean=true;
  isFormSubmit: boolean = false;
  updateForm!:FormGroup;
  addForm!:FormGroup;
  eventsList: any;
   contactId: any;
  Id: any;
  singleContact: any;
  submitted:boolean=false;
  eventOptions!:OwlOptions;
  result1: any=[];
  result2: any=[];
  result3: any=[];
   constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) { }

   ngOnInit(): void {
     this.fetchevents();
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
   }
 fetchevents() {
  this._spinner.show()
   lastValueFrom(this._info.getUserEventsDetails()).then((rs)=> {
      if(rs){
        this.eventsList = rs.result.events.reverse();
        this._spinner.hide()
      }

  }).catch((error) => {
  //  console.log(error);
   this._spinner.hide();
  })
  };

  formatDate(dateString: string): string {

    return dateString;
}

booknow(id:any){
  const iddata = {
    event_id:id
  }
  lastValueFrom(this._info.UserBookNowEventData(iddata)).then((res)=>{
    if(res){
      this._toster.showSuccess(res.message,'Thankyou, your event has been booked you will recieved mail shortly');
    }
  },(err) => {
  this._toster.showError(err.error.message,'Error');

  })
}
}
