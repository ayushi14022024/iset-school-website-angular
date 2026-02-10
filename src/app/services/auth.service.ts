import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { api } from './api';
import { JwtHelperService } from '@auth0/angular-jwt';
import * as moment from 'moment';
import { NotifectionService } from './notifection.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { lastValueFrom } from 'rxjs';
import * as firebase from './firebase';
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
const jwt = new JwtHelperService();

class DecodedToken {
  exp: number = 0;
  username: string = '';
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private decodedToken;
  userAuth: any;

  constructor(
    private _httpClient: HttpClient,
    private router: Router,
    private _toster: NotifectionService,
    public _spinner: NgxSpinnerService
  ) {
    this.decodedToken =
      JSON.parse(localStorage.getItem('iset_user_meta')!) || null;
  }

  saveToken(token: any) {
    console.log('token', token);
    this.decodedToken = jwt.decodeToken(token);
    let tokensub = this.decodedToken.sub
    console.log(tokensub,"token..subb.............");

    localStorage.setItem('iset_user_auth', token);
    localStorage.setItem('iset_user_meta', JSON.stringify(this.decodedToken));

    return token;
  }

  private getExpiration() {
    console.log(this?.decodedToken);
    if (!this?.decodedToken?.exp) return null;
    return moment.unix(this.decodedToken.exp);
  }




  async login(objData: string) {
    this._spinner.show();
    this._httpClient.post<any>(`${api.adminLogin}`, objData).subscribe((res: any) => {
      this._spinner.hide();
      if (res?.message) {
        if(res?.result?.token){
          this.saveToken(res.result.token);
        }
        this._toster.showSuccess(res.message, 'Success');
        this.router.navigate(['/school']);
        this.userAuth = JSON.parse(localStorage.getItem('iset_user_meta')!);
      } else {
        this._toster.showError('Login response is invalid', 'Error');
      }
    },
    (error: any) => {
      this._spinner.hide();
      this._toster.showError(error.error.message, 'Error');
    }
  );


  }

  forgot_email_password(data:any) {
    console.log(data);

    return this._httpClient.post<any>(`${api.forgetEmailPassword}`, data)
  }

  verify(data:any) {
    return this._httpClient.post<any>(`${api.verifyOtp}`, data);
  }

  reset_password(data:any ) {
    return this._httpClient.post<any>(`${api.ResetPassword}`, data)
  }


  public logout() {
    this.decodedToken = null;
  }

  public getAuthToken(): string {
    return localStorage.getItem('iset_user_auth')!;
  }

  public isAuthenticated(): boolean {
    return moment().isBefore(this.getExpiration());
  }
}
