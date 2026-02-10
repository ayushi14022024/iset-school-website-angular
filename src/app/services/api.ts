import { environment } from "src/environments/environment";

const LOCALURL = environment.apiUrl

export const api ={
    // admin auth
    adminLogin: `${LOCALURL}/api/v1/user-auth/login`,

    forgetEmailPassword:`${LOCALURL}/api/v1/user-auth/forgot-password`,
    resendOtp:`${LOCALURL}/admin/forgot/password`,
    verifyOtp:`${LOCALURL}/admin/verifyotp`,
    ResetPassword:`${LOCALURL}/api/v1/user-auth/reset-password`,

    getProfileData: `${LOCALURL}/admin/get-admin`,
    updateProfileData: `${LOCALURL}/admin/update-admin`,
    changePassword: `${LOCALURL}/admin/changepassword-admin`,

// category
    addCategory:`${LOCALURL}/admin/admin/add/categary`,
    getCategory: `${LOCALURL}/admin/admin/getallcategory`,
    getSingleCategory: `${LOCALURL}/admin/admin/getsinglecategary`,
    updateCategory: `${LOCALURL}/admin/admin/update/catogory`,
    deleteCategory: `${LOCALURL}/admin/admin/deletecategory`,


// users /////////////////////
    getUserData: `${LOCALURL}/admin/admin/get-all-user`,
    getSingleUserData: `${LOCALURL}/admin/admin/get-user-profile`,
    updateUserData: `${LOCALURL}/admin/admin/update-user`,
    deleteUserData: `${LOCALURL}/admin/user_inactive_byAdmin`,
    inactiveUserData: `${LOCALURL}/admin/admin/delete-user`,
    getAllInactiveUserData: `${LOCALURL}/admin/admin/get-all-deleted-user`,
    restoreUserData: `${LOCALURL}/admin/admin/restore-user`,



    // Dashboard ////////////
    getDashboard: `${LOCALURL}/admin/dashboard`,

    // content /////////////////////
    getContentData: `${LOCALURL}/admin/admin/getallcontent`,
    getSingleContentData: `${LOCALURL}/admin/admin/getsinglecontent`,
    addContentData: `${LOCALURL}/admin/admin/add/content`,
    updateContentData: `${LOCALURL}/admin/admin/update/content`,
    deleteContentData: `${LOCALURL}/admin/admin/deletecontent`,



    // contact us /////////////////////
    getContactData: `${LOCALURL}/admin/admin/get-all-contact`,
    getSingleContactData: `${LOCALURL}/admin/admin/getsinglecontact`,
    deleteContactData: `${LOCALURL}/admin/admin/delete/contact`,


    // subscribeToNewssLetter
    subscribeToNewssLetter: `${LOCALURL}/api/v1/user/newsletter/subscribe`,

    // getuserBookedEventDetails
    userBookedEvent: `${LOCALURL}/api/v1/userProfile/myEventsdetails`,


// User Signup
 addUserSignupDetailData: `${LOCALURL}/api/v1/user-auth/signup`,
 getUserDetailData: `${LOCALURL}/api/v1/userProfile/getdetails`,
 getUserUpdateProfileData: `${LOCALURL}/api/v1/userProfile/updateProfile`,
 userChangePassword: `${LOCALURL}/api/v1/userProfile/changePassword`,
// Events
 getUserEventsDetail: `${LOCALURL}/api/v1/gallery/getAllEvents`,
//Images
getUserImagesDetail: `${LOCALURL}/api/v1/gallery/getAllImages`,
//videos
getUserVideosDetail: `${LOCALURL}/api/v1/gallery/getAllVideos`,
//consultation
addIsetConsultationDetail: `${LOCALURL}/api/v1/consulations/addConsultaion`,
//help contact
addhelpContactrequestDetail: `${LOCALURL}/api/v1/user/addUserRequest`,
//privacy and terms condition
getUserPrivacyTermConditionData: `${LOCALURL}/api/v1/user/getstaticContent`,
//press
getUserPressData: `${LOCALURL}/api/v1/user/getAllPressData`,
//about-us
getUserAboutUsData: `${LOCALURL}/api/v1/user/getAllIset-member`,
//All blogs
getUserAllBlogsData: `${LOCALURL}/api/v1/user/getAllBlogs`,
//single blog
getUserSingleBlogsData: `${LOCALURL}/api/v1/user/getBlogById`,
//recent event(home)
getUserRecentEventData: `${LOCALURL}/api/v1/gallery/getAllRecentEvents`,
//reviews
getUserReviewsData: `${LOCALURL}/api/v1/user/getReviewlist`,
//All services
getWebsiteServices: `${LOCALURL}/api/v1/service/getWebsiteServices`,
//single service
getUserSingleservicesData: `${LOCALURL}/api/v1/service/getWebsiteServiceById`,
//all service detail by id
getUserAllservicesByIdData: `${LOCALURL}/api/v1/service/getWebsiteServiceById`,
//event book now api
postUserBooknoweventData: `${LOCALURL}/api/v1/user/book-event`,

//get all payment
getAllPaymentData: `${LOCALURL}/api/v1/user/getallpaymentDetail`,
//post payment

postPaymentData: `${LOCALURL}/api/v1/user/create-payment-intent`,
getBooknoweventData: `${LOCALURL}/api/v1/userProfile/myEventsdetails`,
// getBooknoweventData: `${LOCALURL}/api/v1/user/getbookevent`,
// getProjects
getprojectsLists: `${LOCALURL}/api/v1/user/getProjectdetails`,

getprojectDetailsById: `${LOCALURL}/api/v1/user/getprojectDetailsById`,

accountVerification: `${LOCALURL}/api/v1/user-auth/verify-account`,

}
