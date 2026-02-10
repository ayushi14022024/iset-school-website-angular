import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormControl, FormArray } from '@angular/forms';
import { NavigationExtras, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';


@Component({
  selector: 'app-service',
  templateUrl: './service.component.html',
  styleUrls: ['./service.component.css']
})
export class ServiceComponent implements OnInit {
  serviceList: any;
  viewall:boolean=false
  equal2list: boolean=false;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router){ }



  ngOnInit(): void {
    this.fetchWebsiteServices();
  }

  fetchWebsiteServices() {
    this._spinner.show()
    this._info.getWebsiteServiceList().subscribe((res: any) => {
      if (res) {
        this.serviceList = res.result;
        console.log('\n\n\n\n\n\n  1111111111111111 ',this.serviceList);
        this._spinner.hide();
        if (this.serviceList.length>2) {
          this.equal2list = true
        }
      }


      },(err : any) => {
        this._spinner.hide();
        console.log("error occured",err);

      })
    };

    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
  viewalldata(){
    this.viewall=true
  }
  lessalldata(){
    this.viewall=false
  }
  view(id:any){
    window.scrollTo(0, 0);
    this.router.navigateByUrl("/service-view/"+id);

  }
}
