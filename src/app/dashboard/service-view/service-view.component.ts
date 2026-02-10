import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
@Component({
  selector: 'app-service-view',
  templateUrl: './service-view.component.html',
  styleUrls: ['./service-view.component.css']
})
export class ServiceViewComponent implements OnInit {
  id: any;
  serviceList: any;
  serviceAllListbyId: any;
  constructor(private _info: InfoService , private fb: FormBuilder ,private route:ActivatedRoute, private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {
    // this.getnavigate()
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.fetcheservices();
    this.fetcheAllservicesById();
  }


  fetcheservices() {
    this._spinner.show()
    lastValueFrom(this._info.getSingleServiceataDetails(this.id)).then((rs)=> {
      if(rs) {
        this.serviceList = rs.result;
        this._spinner.hide();

      }
    }).catch((error) => {
     console.log(error);
    })
  };
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
    fetcheAllservicesById() {
      this._spinner.show()
     lastValueFrom(this._info.getAllServiceByIddataDetails(this.id)).then((rs)=> {
      if(rs) {
        this.serviceAllListbyId = rs.result;
        this._spinner.hide();
      }
     }).catch((error) => {
      console.log(error);
      })
    };

}
