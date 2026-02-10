import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projectData = new BehaviorSubject<any[]>([]);            // Initialize with empty array
  constructor() { }

  // Method to set project data
  setProjectData(data: any[]) {
    this.projectData.next(data);
  }

 // Getter to expose project data as an observable
 getProjectData$(): Observable<any[]> {
  return this.projectData.asObservable();
}

}
