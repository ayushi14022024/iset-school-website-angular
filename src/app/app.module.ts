import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthModule } from './auth/auth.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { HttpClientModule, HTTP_INTERCEPTORS} from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { ToastrModule } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { InputErrorModule } from './input-error/input-error.module';
import { RefreshComponent } from './dashboard/includes/refresh/refresh.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgxImageGalleryModule } from 'ngx-image-gallery';
import { MatDialogModule } from '@angular/material/dialog';
import { DialogBoxComponent } from './dialog-box/dialog-box.component';
import { NgxStripeModule } from 'ngx-stripe';
import { environment } from '../environments/environment';
@NgModule({
  declarations: [
    AppComponent,
    RefreshComponent,
    DialogBoxComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AuthModule,
    DashboardModule,
    AppRoutingModule,
    HttpClientModule,
    CarouselModule,
    NgxImageGalleryModule,
    MatDialogModule,
    NgxSpinnerModule,
    InputErrorModule,
    NgxStripeModule
    // NgxStripeModule.forRoot('pk_live_51OqgVsKoQlBWgxcT54MqTovew3ALedxb2PbUBB1pv75WPSMehWIoerzo9Uf5lbO1tRDGHC80AoiOJPnfys7KERrj00OqZxFPdK')
  ],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true
    }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
