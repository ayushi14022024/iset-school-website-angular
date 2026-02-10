import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormControl, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  data: any =[];
  reviewData: any =[];
  ridesData: any =[];
  recenteventList: any;
  agencyList: any;
  dataagency: any;
id: any;


  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router){ }

  ngOnInit(): void {
    this.createVideo()
this.fetchrecentevents();
 this.fetcheagency();
  }

  loadScriptFile(url:string){
    const body =<HTMLDivElement>document.body;
    const script =document.createElement('script');
    script.src =url;
    script.async =true;
    script.defer =true;
    body.appendChild(script)
  }

  createVideo() {
    var videoContainer = document.getElementById("videoContainer");
  
    if (videoContainer !== null) {
      // Clear previous content
      videoContainer.innerHTML = '';
  
      // Create a new video element
      var video = document.createElement("video");
      video.className = "main-video";
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.id = "myVideo";
  
      // Create source element and set its attributes
      var source = document.createElement("source");
      source.src = "https://fetch-delivery.s3.amazonaws.com/file/1707471730171_video-banner-1.mp4";
      source.type = "video/mp4";
  
      // Append source to video element
      video.appendChild(source);
  
      // Append video element to the container
      videoContainer.appendChild(video);
    } else {
      console.error("Video container element not found.");
    }
  }
  

  fetchrecentevents(){
    this._spinner.show();
    lastValueFrom(this._info.getUserRecentEventDetailsData()).then((rs)=> {

       this.recenteventList = rs.result.reverse();
       console.log(this.recenteventList);
       
       this._spinner.hide();



    }).catch((error) => {
    //  console.log(error);

    })
  }

  fetcheagency() {
    this._spinner.show()
    lastValueFrom(this._info.getUserPrivacyTermConditionDetailsData()).then((rs)=> {
    this.agencyList = rs.result.content;
    for (let i = 0; i < this.agencyList.length; i++) {
    const element = this.agencyList[i];
    if(element.title=="ISET Agency"){
      this.dataagency = element ;
      console.log(  this.dataagency ,"agency......");
      
    }
   }

    this._spinner.hide()

    }).catch((error) => {
    //  console.log(error);
     this._spinner.hide();
    })
    };



    scrollToTop() {
      window.scrollTo(0, 0);
  }
}
