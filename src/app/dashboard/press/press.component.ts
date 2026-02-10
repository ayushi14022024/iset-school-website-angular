import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';
import {  OwlOptions } from 'ngx-owl-carousel-o';
import { NgxImageGalleryComponent, GALLERY_IMAGE, GALLERY_CONF } from 'ngx-image-gallery';
import { ViewChild } from '@angular/core'


@Component({
  selector: 'app-press',
  templateUrl: './press.component.html',
  styleUrls: ['./press.component.css']
})
export class PressComponent implements OnInit {
  pressList: any;


  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {
   
  }

  ngOnInit(): void {
    this.fetchepress()
  }
  fetchepress() {
    this._spinner.show()
    lastValueFrom(this._info.getUserPressDetailsData()).then((rs)=> {
   this.pressList = rs.result.press;
console.log( this.pressList );

     
    }).catch((error) => {
    //  console.log(error);
    
    })
    };
    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
    isImage(asset: string): boolean {
      // Implement logic to check if the asset is an image
      // For example, you can check if the file extension is an image format
      return asset.endsWith('.png') || asset.endsWith('.jpg') || asset.endsWith('.jpeg');
  }
  
  isVideo(asset: string): boolean {
      // Implement logic to check if the asset is a video
      // For example, you can check if the file extension is a video format
      return asset.endsWith('.mp4') || asset.endsWith('.webm') || asset.endsWith('.ogg');
  }
  
}
