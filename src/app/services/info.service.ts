import { HttpClient ,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { api } from './api'
const token =  JSON.parse(localStorage.getItem('iset_user_meta')!) || null;
const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  UserUpdateProfileData(id:any,objData: any) { return this._http.put<any>(`${api.getUserUpdateProfileData}`, objData,{headers})};
@Injectable({
  providedIn: 'root'
})


export class InfoService {
  profileData =new BehaviorSubject<any>(null);

  constructor(private _http:HttpClient) { }

  getProfileDetails(){
    return this._http.get<any>(`${api.getProfileData}`).pipe(map((rs)=>{
      this.profileData.next(rs);
      return rs;
    }))
  };

  updateProfileDetails(objData:any){  return this._http.put<any>(`${api.updateProfileData}`,objData)};
  changePassword(objData:any){
    // delete objData.confirm_password;
    return this._http.put<any>(`${api.changePassword}`,objData)
  };


  // dashboard ////////////////////
  getDashboardDetails() { return this._http.get<any>(`${api.getDashboard}`)};






  addUserSignupDetails(objData: any) {return this._http.post<any>(`${api.addUserSignupDetailData}`, objData)};
  getUserEventsDetails() { return this._http.get<any>(`${api.getUserEventsDetail}`,{headers})};
  getUserImagesDetails() { return this._http.get<any>(`${api.getUserImagesDetail}`,{headers})};
  getUserVideosDetails() { return this._http.get<any>(`${api.getUserVideosDetail}`,{headers})};
  getUserDetailsData() { return this._http.get<any>(`${api.getUserDetailData}`,{headers})};
//  UserUpdateProfileData(objData:any) {return this._http.put<any>(`${api.getUserUpdateProfileData}`,objData,{headers})};
  userChangePassword(objData:any) {return this._http.post<any>(`${api.userChangePassword}`,objData,{headers})};
  UserUpdateProfileData(id:any,objData: any) { return this._http.put<any>(`${api.getUserUpdateProfileData}`, objData,{headers})};

  //payment
 postPaymentData(objData:any) {return this._http.post<any>(`${api.postPaymentData}`,objData,{headers})};
 

  subscribeToNewssLetter(email:string) {return this._http.post<any>(`${api.subscribeToNewssLetter}`,email,{headers})};



  getuserBookedEventDetails() {return this._http.get<any>(`${api.userBookedEvent}`,{headers})};

 //consultation
 addIsetConsultationDetails(objData: any) {return this._http.post<any>(`${api.addIsetConsultationDetail}`,objData)};
// help contact
addHelpContactDetails(objData: any) {return this._http.post<any>(`${api.addhelpContactrequestDetail}`,objData)};
// privacy && Terms condition
getUserPrivacyTermConditionDetailsData() { return this._http.get<any>(`${api.getUserPrivacyTermConditionData}`)};
//press
getUserPressDetailsData() { return this._http.get<any>(`${api.getUserPressData}`)};
//about-us
getUserAboutUsDetailsData() { return this._http.get<any>(`${api.getUserAboutUsData}`)};
// get all  blogs
getUserAllBlogsDetailsData() { return this._http.get<any>(`${api.getUserAllBlogsData}`)};
//get single blog
getSingleBlogdataDetails(id:any) {return this._http.get<any>(`${api.getUserSingleBlogsData}/${id}`)};
//recent event(home)
getUserRecentEventDetailsData() { return this._http.get<any>(`${api.getUserRecentEventData}`)};
// get all  reviews
getUserAllReviewsDetailsData() { return this._http.get<any>(`${api.getUserReviewsData}`)};
//all service
getWebsiteServiceList() { return this._http.get<any>(`${api.getWebsiteServices}`)};
//single service
getSingleServiceataDetails(id:any) {return this._http.get<any>(`${api.getUserSingleservicesData}/${id}`)};
//all service detail by id
getAllServiceByIddataDetails(id:any) {return this._http.get<any>(`${api.getUserAllservicesByIdData}/${id}`)};
//use event book now
UserBookNowEventData(objData:any) {return this._http.post<any>(`${api.postUserBooknoweventData}`,objData,{headers})};

getBookEventList() { return this._http.get<any>(`${api.getBooknoweventData}`)};
//get all payment data
getAllPaymentList() { return this._http.get<any>(`${api.getAllPaymentData}`)};

// get projects List
getprojectsDetails() { return this._http.get<any>(`${api.getprojectsLists}`)}

getProjectDetailsById(id:any){
  return this._http.get<any>(`${api.getprojectDetailsById}/${id}`)
}

accountVerification(token:any){
  return this._http.get<any>(`${api.accountVerification}/${token}`)

}
}
