import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { IncludesModule } from './includes/includes.module';
import { RenderPageComponent } from './render-page/render-page.component';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { InputErrorModule } from '../input-error/input-error.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { GooglePlaceModule } from "ngx-google-places-autocomplete";
import { ISETSchoolComponent } from './iset-school/iset-school.component';
import { EventsComponent } from './events/events.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgxImageGalleryModule } from 'ngx-image-gallery';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ImagesComponent } from './images/images.component';
import { VideosComponent } from './videos/videos.component';
import { MatDialogModule } from '@angular/material/dialog';
import { IsetConsultationComponent } from './iset-consultation/iset-consultation.component';
import { PressComponent } from './press/press.component';
import { BlogComponent } from './blog/blog.component';
import { BlogViewComponent } from './blog-view/blog-view.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ReviewComponent } from './review/review.component';
import { ContactComponent } from './contact/contact.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { PaymentComponent } from './payment/payment.component';
import { TermsConditionComponent } from './terms-condition/terms-condition.component';
import { ServiceComponent } from './service/service.component';
import { ServiceViewComponent } from './service-view/service-view.component';
import { SliceWordsPipe } from '../services/slice-words.pipe';
import { ProfileComponent } from './profile/profile.component';
import { NgxStripeModule } from 'ngx-stripe';
import { environment } from '../../environments/environment';
import { ProjectComponent } from './project/project.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';



@NgModule({
  declarations: [
    DashboardComponent,
    RenderPageComponent,
    ISETSchoolComponent,
    EventsComponent,
    ImagesComponent,
    VideosComponent,
    IsetConsultationComponent,
    PressComponent,
    BlogComponent,
    BlogViewComponent,
    AboutUsComponent,
    ReviewComponent,
    ContactComponent,
    PrivacyPolicyComponent,
    PaymentComponent,
    TermsConditionComponent,
    ServiceComponent,
    ServiceViewComponent,
    SliceWordsPipe,
    ProfileComponent,
    ProjectComponent,
    ProjectDetailsComponent,

],
  imports: [
    CommonModule,
    IncludesModule,
    RouterModule,
    DashboardRoutingModule,
    BrowserAnimationsModule,
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    InputErrorModule,
    CarouselModule,
    NgxImageGalleryModule,
    MatDialogModule,
    NgxStripeModule.forRoot( 'pk_live_51OqgVsKoQlBWgxcT54MqTovew3ALedxb2PbUBB1pv75WPSMehWIoerzo9Uf5lbO1tRDGHC80AoiOJPnfys7KERrj00OqZxFPdK'),
    // pk_test_51O2YbYLYXq3BT5yB1NR93g9I41vR6p006AJ9nGSzitCMCrBGh1CrxuHjgyEIkixGqFC0pDMKhFYIHUtPwgGAmdWP00R1dSkCmW  (test public key)
    // pk_live_51OqgVsKoQlBWgxcT54MqTovew3ALedxb2PbUBB1pv75WPSMehWIoerzo9Uf5lbO1tRDGHC80AoiOJPnfys7KERrj00OqZxFPdK (client pk)
    // AngularEditorModule,
    // InputErrorComponent,
    // HttpClientModule,
    // BrowserAnimationsModule,
    ToastrModule.forRoot({positionClass:'toast-top-right'}),
    NgxSpinnerModule,
    NgSelectModule,
  ]
})
export class DashboardModule { }
