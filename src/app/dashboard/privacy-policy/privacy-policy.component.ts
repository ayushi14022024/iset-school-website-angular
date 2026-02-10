import { Component, OnInit, ElementRef, AfterViewInit, ViewChild  } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import { MustMatch } from 'src/app/services/Validators';
import {  OwlOptions } from 'ngx-owl-carousel-o';
import { NgxImageGalleryComponent, GALLERY_IMAGE, GALLERY_CONF } from 'ngx-image-gallery';
@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.css']
})
export class PrivacyPolicyComponent implements OnInit {
  // @ViewChild('elementToFocus') elementToFocus!: ElementRef;
  public contentData: any;
  public data: any;

  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {}

  ngOnInit() {
    this.fetcheprivacy()
  }

  // ngAfterViewInit() {
  //   this.elementToFocus.nativeElement.focus();
  // }

  fetcheprivacy() {
    this._spinner.show()
     lastValueFrom(this._info.getUserPrivacyTermConditionDetailsData()).then((rs)=> {
      if(rs) {
        this._spinner.hide();
        this.contentData = rs.result.content;
        this.contentData.forEach((val :any) => {
        if(val.title == "Privacy & Policy") {
          this.data = val
        }
          return ;
        });
      }
    }).catch((error) => {
    //  console.log(error);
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
}
