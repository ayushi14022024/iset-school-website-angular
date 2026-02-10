import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';

@Component({
  selector: 'app-verify-account',
  templateUrl: './verify-account.component.html',
  styleUrls: ['./verify-account.component.css']
})
export class VerifyAccountComponent implements OnInit {
  private token: any;

  constructor(private _info: InfoService,private _toster:NotifectionService ,private router:Router,private route:ActivatedRoute) { }

  ngOnInit(): void {
    this.token = this.route.snapshot.params['token'];
    this._info.accountVerification(this.token).subscribe((res:any)=>{
      if(res){
        this._toster.showSuccess('Your account verified successfully','Success')
      }
    },(err)=>{
      console.log(err.error.message,"error");
      this._toster.showError(err.error.message,'Error')
    });
  }
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
  login(){
    this.router.navigate(['/login']);
  }

}
