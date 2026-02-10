import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  private url: string | undefined
  userAuth: any;

  constructor(private _auth:AuthService , private router:Router) {}

  private handleAuthstate() : boolean{
    // if(this.isLoginOrRegister()){

    //   this.router.navigate(['']);
    //   return false
    // }

    return true
  };



  private handleNotAuthstate(): boolean {

    if ( this.isLoginOrRegister() ) {
      return true;
    }


    this.router.navigate(['/login']);
    return false;
  };

  private isLoginOrRegister() :boolean {
    console.log(this.url);

    if(this.url!.includes('/login') || this.url!.includes('register') || this.url!.includes('ISET/reset-password') || this.url!.includes('ISET/otp') || this.url!.includes('/forgot-password')){
      return true
    }
    return false
  }


  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
      this.url = state.url;
      console.log(this.url );
      if(this._auth.isAuthenticated()){
        return this.handleAuthstate();
      }

    return this.handleNotAuthstate();
  }

}
