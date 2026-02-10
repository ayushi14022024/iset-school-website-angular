import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { NotifectionService } from 'src/app/services/notifection.service';
import { ProjectService } from 'src/app/services/project.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent implements OnInit {

  public projectList: any;

  constructor( private _toster:NotifectionService ,public _spinner: NgxSpinnerService ,private router:Router ,private projectService:ProjectService) { }

  ngOnInit(): void {
    this.projectService.getProjectData$().subscribe(res=>{
      if(res){
        console.log("\n\n\n\n resssss 21212121212",res)
        this.projectList = res;
        
      }

    })
  }
  navigateAndReload() {
    this.router.navigate(['/home']).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 10);
    });
  }
}
