import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
@Component({
  selector: 'app-blog-view',
  templateUrl: './blog-view.component.html',
  styleUrls: ['./blog-view.component.css']
})
export class BlogViewComponent implements OnInit {
  id: any;
  blogList: any;
  constructor(private _info: InfoService , private fb: FormBuilder ,private route:ActivatedRoute, private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {
   
  }

  ngOnInit(): void {
    this.route.params.subscribe((res)=>{
      this.id =res['id']
    });
    this.fetcheblogs();
  }
  fetcheblogs() {
    this._spinner.show()
    lastValueFrom(this._info.getSingleBlogdataDetails(this.id)).then((rs)=> {
   this.blogList = rs.result;
console.log( this.blogList );

     
    }).catch((error) => {
    //  console.log(error);
    
    })
    };
    back(){
      this.router.navigate(['/blog'])
    }
    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
}
