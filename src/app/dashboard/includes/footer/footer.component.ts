import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  public form!:FormGroup;

  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router,){

   }

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required ,Validators.email]],
    });

    
  }
scrollToTop() {
    window.scrollTo(0, 0);
}
  subscribe(){
    if(this.form.invalid){
      return this.form.markAllAsTouched();
    }
    this._info.subscribeToNewssLetter(this.form.value).subscribe((res:any)=>{
      if(res){
        this.form.reset();
        this._toster.showSuccess(res.message,'Success');
      }
    },(err)=>{
      this._toster.showError(err.error.message,'Error');
    })
  }

}
