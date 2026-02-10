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
@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrls: ['./images.component.css']
})
export class ImagesComponent implements OnInit {
parseFloat(arg0: number) {
throw new Error('Method not implemented.');
}
  @ViewChild(NgxImageGalleryComponent)
  ngxImageGallery!: NgxImageGalleryComponent;
  currentIndex!: number;  // Track the current index of the open image
  images: GALLERY_IMAGE[] = [];
  imagesList:any;
  PayimageId:any;
  modal:boolean=false
 imageOptions!:OwlOptions;
  price: any;
  blurImage: boolean = false;
  paymentList: any;
  paymentDataIdSet: any=Set<unknown>;
  paymentImageList:any
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {

  }

  ngOnInit(): void {
    this.imageOptions = {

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
    this.fetcheimages();
    this.fetchpayments();
  
  }
  fetcheimages() {
    this._spinner.show()
     lastValueFrom(this._info.getUserImagesDetails()).then((rs)=> {
      if(rs) {
        this._spinner.hide()
        this.imagesList = rs.result.images.reverse();
        console.log(this.imagesList);
        
      }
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
  
      //     // Filter imagesList for items with price 0 and map their _ids
      //     const freeImageIds = this.imagesList.filter((item: { price: any; }) => item.price === 0)
      //       .map((item: { _id: any; }) => item._id);
  
      //     // Concatenate paymentDataIds and freeImageIds to populate paymentDataIdSet
      //     this.paymentDataIdSet = new Set([...paymentDataIds, ...freeImageIds]);
          
     
      console.log(  this.paymentDataIdSet,"  this.paymentDataIdSet..........");
        
      }
      }).catch((error) => {
       console.log(error);
       this._spinner.hide()
      })
      };  

    // openImageGallery(imagesList: any[], imageUrl: any) {
    //   console.log(imagesList);
      
    //   const validImages = imagesList
    //     .filter((item) => item && item.image_url && Array.isArray(item.image_url) );

    //   if (validImages.length === 0) {
    //     console.log('No paid images found.');
    //     return;
    //   }

    //   this.images = validImages.map((item) => ({
    //     url: item.image_url[0],
    //     altText: item.name,
    //     title: item.name,
    //   }));

    //   this.currentIndex = this.images.findIndex((img: GALLERY_IMAGE) => img.url === imageUrl);

    //   // Manually open the gallery with the calculated index
    //   this.ngxImageGallery.open(this.currentIndex);
    // }

    openImageGallery(imagesList: any[], imageUrl: any) {
      console.log(imagesList);
      console.log( this.paymentDataIdSet);
      
      const paymentArray = Array.from(this.paymentDataIdSet);


      // const filteredImageList = imagesList.filter(item => paymentArray.includes(item._id));
   
      const filteredImageList = imagesList.filter(item =>    (item.isPaid==false && item.paymentIs_done==false)  || (item.isPaid==true && item.paymentIs_done==true)) ;

      
      console.log(filteredImageList);
     const validImages = filteredImageList.filter((item) => 
        item && item.image_url && Array.isArray(item.image_url) && item.image_url.length > 0
      );
      if (validImages.length === 0) {
        console.log('No valid images found.');
        return;
      }
    
      // Create an array of image objects for ngx-image-gallery
      this.images = validImages.map((item) => ({
        url: item.image_url[0],
        altText: item.name || '', // Provide a default alt text if name is missing
        title: item.name || '',   // Provide a default title if name is missing
      }));
    
      // Find the index of the current image within the ngx-image-gallery
      this.currentIndex = this.images.findIndex((img: GALLERY_IMAGE) => img.url === imageUrl);
    
      // Manually open the gallery with the calculated index
      this.ngxImageGallery.open(this.currentIndex);
    }
    

    onCloseGallery() {
      // Handle close gallery event if needed
    }
    model(price:any,_id:any){
     this.price=price;

     this.PayimageId=_id;
      this.modal=true;
      this.blurImage = true;
    }
    close(){
      this.modal=false;
    }

    closeModal(modalId: string) {
      const modal = document.getElementById('demo-modal-' + modalId);
      if (modal) {
        modal.style.display = 'none';
      }
    }
    paymentapi(){
      
    }
}
