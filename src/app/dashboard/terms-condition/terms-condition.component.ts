import { Component, OnInit, ElementRef, AfterViewInit, ViewChild  } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
@Component({
  selector: 'app-terms-condition',
  templateUrl: './terms-condition.component.html',
  styleUrls: ['./terms-condition.component.css']
})
export class TermsConditionComponent implements OnInit {
  // @ViewChild('elementToFocus') elementToFocus!: ElementRef;
  public termsList: any;
  public data: any;

  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {

  }

  ngOnInit(): void {
    this.fetcheterms()
  }

  // ngAfterViewInit() {
  //   this.elementToFocus.nativeElement.focus();
  // }

  fetcheterms() {
    this._spinner.show()
    lastValueFrom(this._info.getUserPrivacyTermConditionDetailsData()).then((rs)=> {
    this.termsList = rs.result.content;
    for (let i = 0; i < this.termsList.length; i++) {
    const element = this.termsList[i];
    if(element.title=="Terms & Conditions"){
      this.data=element
    }
   }
    this._spinner.hide()
  }).catch((error) => {
     console.log(error);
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
