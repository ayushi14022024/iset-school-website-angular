import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {
  blogList: any;
viewAllBlogs: boolean=false;
  result1: any=[];
  result2: any=[];
  result3: any=[];
  equal6list: boolean=false;
  constructor(private _info: InfoService , private fb: FormBuilder , private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router) {
   
  }

  ngOnInit(): void {
    this.fetcheblogs();
  }
  fetcheblogs() {
    this._spinner.show()
    lastValueFrom(this._info.getUserAllBlogsDetailsData()).then((rs)=> {
   this.blogList = rs.result.blog;
console.log( this.blogList );
if (this.blogList.length>6) {
  this.equal6list=true
} 
const indexValues = Array.from({ length: this.blogList.length }, (_, i) => i);

// Get elements at indexes 0, 3, 6, 9, ...
this.result1 = indexValues.filter(index => index % 3 === 0).map(index => this.blogList[index]);

// Get elements at indexes 1, 4, 7, 10, ...
this.result2 = indexValues.filter(index => index % 3 === 1).map(index => this.blogList[index]);

// Get elements at indexes 2, 5, 8, 11, ...
this.result3 = indexValues.filter(index => index % 3 === 2).map(index => this.blogList[index]);

console.log(this.result1);
console.log(this.result2);
console.log(this.result3);
     
    }).catch((error) => {
    //  console.log(error);
    
    })
    };

    navigateAndReload() {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          window.location.reload();
        }, 10);
      });
    }
    scrollToTop() {
      window.scrollTo(0, 0);
  }
  viewall(){
      this.viewAllBlogs=true
    }
    lessall(){
      this.viewAllBlogs=false
    }
}
