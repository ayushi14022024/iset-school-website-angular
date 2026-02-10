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
import { ViewChild } from '@angular/core';
import { SliceWordsPipe } from 'src/app/services/slice-words.pipe';

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.css']
})
export class ReviewComponent implements OnInit {
  @ViewChild(NgxImageGalleryComponent)
  ngxImageGallery!: NgxImageGalleryComponent;
  currentIndex!: number;  // Track the current index of the open image
  images: GALLERY_IMAGE[] = [];
  imagesList:any;
  // images : any=[];
 imageOptions!:OwlOptions;
  reviewList: any;
  readdata:boolean=false;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {

  }

  ngOnInit(): void {
    this.imageOptions = {
      "loop": true,
      "autoplay": true,
      "margin": 30,
      "nav": false,
      "dots": false,
      "smartSpeed": 500,
      "autoplayTimeout": 3000,
      "navText": ["<span class=\"icon-left-arrow\"></span>","<span class=\"icon-right-arrow\"></span>"],
      "responsive": {
          "0": {
              "items": 1
          },
          "768": {
                  "items": 1
              },
              "992": {
                  "items": 1
              },
              "1200": {
                  "items": 1
              }
          }
      };
      this.fetchereview()
  }




  fetchereview() {
    this._spinner.show()
     lastValueFrom(this._info.getUserAllReviewsDetailsData()).then((rs)=> {
      if(rs) {
        this.reviewList = rs.result.review;
       this._spinner.hide();
      }
    }).catch((error) => {
     console.log(error);
     this._toster.showError(error.error.message,'Error');
     this._spinner.hide();
    })
    };
    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
    toggleRead() {
      this.readdata = !this.readdata;
    }

    getWordCount(text: string): number {
      // Remove leading and trailing whitespace
      text = text.trim();

      // Split the text into words by whitespace
      const words = text.split(/\s+/);

      // Return the number of words
      return words.length;
    }

}
