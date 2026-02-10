
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NavigationExtras, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';
import {  OwlOptions } from 'ngx-owl-carousel-o';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-videos',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.css']
})
export class VideosComponent implements OnInit {
  vedioOptions!:OwlOptions;
  videosList: any;
  video:any;
  modal:boolean=false;
  price:any
  matdailog:boolean=false;
  videoModal:boolean=true;
  paymentList: any;
  paymentDataIdSet: any=Set<unknown>;
  PayvideoId: any;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router,private dialog: MatDialog) {

  }

  ngOnInit(): void {
    this.fetchevedios();
    this.fetchpayments();
    this.vedioOptions = {
      "items": 4,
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
      }
  }
  fetchevedios() {
    this._spinner.show()

     lastValueFrom(this._info.getUserVideosDetails()).then((rs)=> {
      console.log(rs.result.videos ,"vedios..........");

       this.videosList = rs.result.videos.reverse();
// console.log(this.videosList.isPaid);

       localStorage.removeItem('DataTables_save-stage_/contact');

       this._spinner.hide()
      //  console.log("model Data",this.contactList);
    }).catch((error) => {
    //  console.log(error);
     this._spinner.hide();
    })
  };


  fetchpayments() {
    this._spinner.show()
       lastValueFrom(this._info.getAllPaymentList()).then((rs)=> {
        if(rs) {
          this._spinner.hide()
        this.paymentList = rs.result.payment;
        console.log(this.paymentList,"payment...........");
       this.paymentDataIdSet = new Set(this.paymentList.map((item: { data_id: any; }) => item.data_id));
      // const paymentDataIds = new Set(this.paymentList.map((item: { data_id: any; }) => item.data_id));
  
      // // Filter imagesList for items with price 0 and map their _ids
      // const freeVideoIds = this.videosList.filter((item: { price: any; }) => item.price === 0)
      //   .map((item: { _id: any; }) => item._id);

      // // Concatenate paymentDataIds and freeVideoIds to populate paymentDataIdSet
      // this.paymentDataIdSet = new Set([...paymentDataIds, ...freeVideoIds]);
      

       
      
      }
      }).catch((error) => {
       console.log(error);
       this._spinner.hide()
      })
      }; 
  openVideoModal(videoUrl: string): void {
    console.log(videoUrl,"vedio............");
    // console.log(this.videosList);
    // console.log(this.paymentDataIdSet);
    
    
    this.video=videoUrl;
    this.matdailog=true;
    this.videoModal=false;
    this.modal=false;
  
  };



  model(price:any,id:any){
    this.price=price
    this.PayvideoId=id
     this.modal=true;
     this.videoModal=false;
     this.matdailog=false

   }
   close(){
     this.modal=false;
     this.videoModal=true;
     this.matdailog=false;
   }


  
  closeDialog(){
    this.matdailog=false;
    this.videoModal=true;
  }


  playVideo(videoUrl: string) {
    window.open(videoUrl, '_blank');
  }


}
