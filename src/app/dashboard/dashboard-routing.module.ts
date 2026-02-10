import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RenderPageComponent } from './render-page/render-page.component';
import { AuthGuard } from '../services/auth.guard';
import { ISETSchoolComponent } from './iset-school/iset-school.component';
import { RefreshComponent } from './includes/refresh/refresh.component';
import { EventsComponent } from './events/events.component';
import { ImagesComponent } from './images/images.component';
import { VideosComponent } from './videos/videos.component';
import { IsetConsultationComponent } from './iset-consultation/iset-consultation.component';
import { PressComponent } from './press/press.component';
import { BlogComponent } from './blog/blog.component';
import { BlogViewComponent } from './blog-view/blog-view.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { ReviewComponent } from './review/review.component';
import { ContactComponent } from './contact/contact.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsConditionComponent } from './terms-condition/terms-condition.component';
import { PaymentComponent } from './payment/payment.component';
import { ServiceComponent } from './service/service.component';
import { ServiceViewComponent } from './service-view/service-view.component';
import { ProjectComponent } from './project/project.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';

const routes: Routes = [
  {
    path: '',
    component: RenderPageComponent,
    children: [
      { path: '', component: DashboardComponent }, // Set DashboardComponent to root path
      { path: 'consultation', component: IsetConsultationComponent },
      { path: 'press', component: PressComponent },
      { path: 'blog', component: BlogComponent },
      { path: 'blog-view/:id', component: BlogViewComponent },
      { path: 'about-us', component: AboutUsComponent },
      { path: 'review', component: ReviewComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'privacy-policy', component: PrivacyPolicyComponent },
      { path: 'terms-condition', component: TermsConditionComponent },
      { path: 'service', component: ServiceComponent },
      { path: 'service-view/:id', component: ServiceViewComponent },
      { path: 'payment/:id/:amount', component: PaymentComponent },
      { path: 'refresh', component: RefreshComponent },
      { path: 'project', component: ProjectComponent },
      { path : 'project-details/:id', component: ProjectDetailsComponent }
    ]
  },
  {
    path: '',
    canActivate: [AuthGuard],
    component: RenderPageComponent,
    children: [
      { path: 'school', component: ISETSchoolComponent },
      { path: 'events', component: EventsComponent },
      { path: 'images', component: ImagesComponent },
      { path: 'videos', component: VideosComponent }
    ]
  },
  { path: '**', redirectTo: '' } // Wildcard route to redirect unknown paths to the root path
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
