import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class NotifectionService {
  success(arg0: string) {
    throw new Error('Method not implemented.');
  }


  constructor(private toastr: ToastrService) { }

  showSuccess(message:string, title:string){
    this.toastr.success(message, title)
  }

  showError(message:string, title:string){
      this.toastr.error(message, title)
  }

  showInfo(message:string, title:string){
      this.toastr.info(message, title)
  }

  showWarning(message:string, title:string){
      this.toastr.warning(message, title)
  }
}
