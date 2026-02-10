import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
// import { MustMatch } from 'src/app/services/Validators';
import {  OwlOptions } from 'ngx-owl-carousel-o';
// import { NgxImageGalleryComponent, GALLERY_IMAGE, GALLERY_CONF } from 'ngx-image-gallery';
// import { ViewChild } from '@angular/core';
@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit {
  public prjctId : any;
  public projectData : any;
  imageOptions!:OwlOptions;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router,private activatedRoute:ActivatedRoute) { }

  ngOnInit(): void {
    this.prjctId = this.activatedRoute.snapshot.params['id'];
    this.fetchProjectByID(this.prjctId);

    this.imageOptions = { 
       "items": 4,
    "margin": 10,
    "smartSpeed": 700,
    "loop":true,
    "autoplay": true,
    "nav":false,
    "dots":true,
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
  isImage(asset: string): boolean {
    return asset.toLowerCase().endsWith('.jpg') || asset.toLowerCase().endsWith('.png') || asset.toLowerCase().endsWith('.gif');
  }
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
  // Method to check if the asset is a video
  isVideo(asset: string): boolean {
    return asset.toLowerCase().endsWith('.mp4') || asset.toLowerCase().endsWith('.avi') || asset.toLowerCase().endsWith('.mov');
  }

  fetchProjectByID(id:any){
    this._info.getProjectDetailsById(id).subscribe((res)=>{
      if (res) {
        this.projectData = res.result;
        console.log(this.projectData,"project by id..........");
        
      }

    }, (err:any)=>{
      this._toster.showError(err.error.message,'Error');
    })
  }

}
