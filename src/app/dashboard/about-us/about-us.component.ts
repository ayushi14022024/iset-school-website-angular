import { Component, ElementRef, AfterViewInit, ViewChild, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormControl, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent implements OnInit {
  // @ViewChild('elementToFocus') elementToFocus!: ElementRef;

  aboutList: any;
  agencyList: any;
  dataagency: any;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router){ }


  ngOnInit(): void {
    this.fetcheabout();
    this.fetcheagency();
  }


  // ngAfterViewInit(): void {
  //   this.elementToFocus.nativeElement.focus();
  // }

  fetcheabout() {
    this._spinner.show()

     lastValueFrom(this._info.getUserAboutUsDetailsData()).then((rs)=> {
      console.log(rs.result.IsetMembers ,"about..........");

       this.aboutList = rs.result.IsetMembers;
       console.log('\n\n\n\n 3434343434 ',this.aboutList);
       this._spinner.hide()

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
    fetcheagency() {
      this._spinner.show()

       lastValueFrom(this._info.getUserPrivacyTermConditionDetailsData()).then((rs)=> {


         this.agencyList = rs.result.content;
    for (let i = 0; i < this.agencyList.length; i++) {
      const element = this.agencyList[i];
      if(element.title=="ISET Agency"){
        this.dataagency=element
        console.log(this.dataagency,"agency.............");

      }

    }


         this._spinner.hide()

      }).catch((error) => {
      //  console.log(error);
       this._spinner.hide();
      })
      };
}
