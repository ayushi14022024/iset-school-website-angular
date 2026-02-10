import { Component, OnInit ,HostListener } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { InfoService } from 'src/app/services/info.service';
import { NotifectionService } from 'src/app/services/notifection.service';
import * as firebase from '../../../services/firebase';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  Timestamp,
  orderBy,
  setDoc,
  doc,
  getDoc,
  updateDoc,
  getDocs,
} from 'firebase/firestore';
import { AuthService } from 'src/app/services/auth.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { error } from 'jquery';
import { ProjectService } from 'src/app/services/project.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  profileData: any;
  userAuth: any;
  chatUserId: any;
  public projectList: any;
  serviceList: any;
  togglebar: boolean=false;
  dropdwonexpenderprojectdata: boolean=false;
  dropdwonexpenderservicedata: boolean=false;
  dropdwonexpenderaboutusdata: boolean=false;
  dropdwonexpenderpressdata: boolean=false;
  dropdwonexpenderisetschooldata: boolean=false;
  constructor(
    private router: Router,
    private _info: InfoService,
    private _toster: NotifectionService,
    private authService: AuthService,
    private spinner:NgxSpinnerService,
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {
    this.fetcheservice();
    this.getAllProjects();
    this.func();
    this.checkWindowSize(); 
  }
  @HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.checkWindowSize(); // Check window size when window is resized
  }

  checkWindowSize() {
    // Check if the window width is greater than 1020 pixels
    
    if (window.innerWidth <= 1020 && this.togglebar){
      this.togglebar =false
    }
  }


  onClick(){
    this.togglebar=true;
    // var element = document.getElementsByTagName("body")[0];
    // element?.classList.toggle("main-menu__toggler");
  }
  closetoggle(){
    this.togglebar=false;
  }
  refresh(){
    window.location.reload();
  }
  dropdwonexpenderproject(){
this.dropdwonexpenderprojectdata=!this.dropdwonexpenderprojectdata
  }
  dropdwonexpenderprojectclosed(){
  this.dropdwonexpenderprojectdata=false
  }
  dropdwonexpenderservice(){
    this.dropdwonexpenderservicedata=!this.dropdwonexpenderservicedata
      }
  dropdwonexpenderserviceclosed(){
      this.dropdwonexpenderservicedata=false
      }
 dropdwonexpenderaboutus(){
        this.dropdwonexpenderaboutusdata=!this.dropdwonexpenderaboutusdata
          }
 dropdwonexpenderaboutusclosed(){
          this.dropdwonexpenderaboutusdata=false
          }
  dropdwonexpenderpress(){
    
            this.dropdwonexpenderpressdata=!this.dropdwonexpenderpressdata
              }
  dropdwonexpenderpressclosed(){
              this.dropdwonexpenderpressdata=false
              }
  dropdwonexpenderisetschool(){
                this.dropdwonexpenderisetschooldata=!this.dropdwonexpenderisetschooldata
                  }
  dropdwonexpenderisetschoolclosed(){
                  this.dropdwonexpenderisetschooldata=false
                  }

  async func() {
    lastValueFrom(this._info.getUserDetailsData()).then((rs)=> {
      this.profileData=rs.result
      this.userAuth = JSON.parse(localStorage.getItem('iset_user_meta')!) || false;
      console.log(this.userAuth);
    }).catch((error) => {
    //  console.log(error);
     localStorage.clear();
     this.userAuth = JSON.parse(localStorage.getItem('iset_user_meta')!) || false;
    })
  }



  logOut() {
    this.spinner.show();
    this.togglebar=false;
    this.authService.logout();
    localStorage.clear();
    this.router.navigate(['/login'])
      .then(() => {
        this.spinner.hide();
      })
      .catch((err) => {
        this.spinner.hide(); // Hide spinner in case of an error
        this._toster.showError(err.error.message, 'Error');
      });
  }


// async  getProfile() {
//   lastValueFrom(this._info.getUserDetailsData()).then((rs)=> {
//     this.profileData=rs.result
//  console.log( this.profileData.error.status);


//   }).catch((error) => {
//    console.log(error);

//   })

//   }




getAllProjects() {
  this._info.getprojectsDetails().subscribe((res) => {
    if (res) {
      this.projectList = res?.result?.data;
      console.log('\n\n\n\n\n\n\n 115115115115115115115',this.projectList);

      this.projectService.setProjectData(this.projectList);
    }
  },(error) => {
    console.log(error);

  });
}

fetcheservice() {
  this._info.getWebsiteServiceList().subscribe((res) => {
    if (res) {
      this.serviceList = res?.result;
    }
  },(error) => {
    console.log(error);
  })
  };

  gotoproject(id:any){
    this.togglebar=false;
    this.router.navigate(["/project"])
    setTimeout(() => {
      this.router.navigateByUrl("/project-details/"+id);
    }, 500);
  }
  view(id:any){
    this.togglebar=false;
    this.router.navigate(['/service'])
    setTimeout(() => {
      this.router.navigateByUrl("/service-view/"+id);
    }, 500);

  }

    navigateAndReload() {
     
    this.router.navigate(['/home']).then(() => {
     
      setTimeout(() => {

        window.location.reload();
      }, -10);
    
    });
  }



}
