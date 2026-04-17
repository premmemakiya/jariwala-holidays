import { NgModule } from "@angular/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

// import { AngularFireModule } from "@angular/fire";
// import { AngularFireAuthModule } from "@angular/fire/auth";

import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { ToastrModule } from "ngx-toastr";
import { AgmCoreModule } from "@agm/core";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TranslateHttpLoader } from "@ngx-translate/http-loader";
import { StoreModule } from "@ngrx/store";
import { DragulaService } from "ng2-dragula";
import { NgxSpinnerModule } from "ngx-spinner";
import { NgSelectModule } from "@ng-select/ng-select";
import { DataTablesModule } from "angular-datatables";

import {
  PerfectScrollbarModule,
  PERFECT_SCROLLBAR_CONFIG,
  PerfectScrollbarConfigInterface
} from "ngx-perfect-scrollbar";

import { AppRoutingModule } from "./app-routing.module";
import { SharedModule } from "./shared/shared.module";
// import * as fromApp from './store/app.reducer';
import { AppComponent } from "./app.component";
// import { ContentLayoutComponent } from "./layouts/content/content-layout.component";
import { FullLayoutComponent } from "./layouts/full/full-layout.component";

// Rest API Service
import { RestService } from "./services/rest.service";
// Angular web storage
import { AngularWebStorageModule } from "angular-web-storage";

import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { NgHttpLoaderModule } from "ng-http-loader";
import { NgxMaskModule } from "ngx-mask";

// import { AuthService } from "./shared/auth/auth.service";
// import { AuthGuard } from "./shared/auth/auth-guard.service";
import { WINDOW_PROVIDERS } from "./shared/services/window.service";

import { ChartistModule } from "ng-chartist";
import { ChartsModule } from "ng2-charts";
import { NgxChartsModule } from "@swimlane/ngx-charts";
import { NgApexchartsModule } from "ng-apexcharts";
import { RouterModule } from "@angular/router";

// var firebaseConfig = {
//   apiKey: "YOUR_API_KEY", //YOUR_API_KEY
//   authDomain: "YOUR_AUTH_DOMAIN", //YOUR_AUTH_DOMAIN
//   databaseURL: "YOUR_DATABASE_URL", //YOUR_DATABASE_URL
//   projectId: "YOUR_PROJECT_ID", //YOUR_PROJECT_ID
//   storageBucket: "YOUR_STORAGE_BUCKET", //YOUR_STORAGE_BUCKET
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID", //YOUR_MESSAGING_SENDER_ID
//   appId: "YOUR_APP_ID", //YOUR_APP_ID
//   measurementId: "YOUR_MEASUREMENT_ID" //YOUR_MEASUREMENT_ID
// };

import { LoginComponent } from "./login/login.component";
import { ForgotPasswordComponent } from "./forgot-password/forgot-password.component";
import { TourTypeModule } from "./tour-type/tour-type.module";
import { CityModule } from "./Master/city/city.module";
import { BranchModule } from "./Master/branch/branch.module";
import { TourModule } from "./Master/tour/tour.module";
import { HotelModule } from "./Master/hotel/hotel.module";
import { BoardingMasterModule } from "./Master/boarding-master/boarding-master.module";
import { BusModule } from "./Master/bus/bus.module";
import { InstructionModule } from "./Master/instruction/instruction.module";
import { TourRouteModule } from "./Master/tour-route/tour-route.module";
import { TransactionTypeModule } from "./Master/transaction-type/transaction-type.module";
import { QuillModule } from "ngx-quill";
import { TourAccountModule } from "./Master/tour/tour-account/tour-account.module";
import { TourPricingModule } from "./Master/tour-pricing/tour-pricing.module";
import { PricingTypeModule } from "./Master/pricing-type/pricing-type.module";
import { CookModule } from "./Master/cook/cook.module";
import { TourManagerModule } from "./Master/tour-manager/tour-manager.module";
import { StateModule } from "./Master/state/state.module";
import { RouteProgramModule } from "./Master/tour/route-program/route-program.module";
import { VehicleModule } from "./Package/vehicle/vehicle.module";
import { MealPlanModule } from "./Package/meal-plan/meal-plan.module";
import { PackageModule } from "./Package/package/package.module";
import { PackageBookingModule } from "./Package/package-booking/package-booking.module";
import { EnquiryModule } from "./enquiry/enquiry.module";
import { TmReportModule } from "./tm-report/tm-report/tm-report.module";
import { DASheetModule } from "./da-sheet/da-sheet/da-sheet.module";
import { TermsConditionsModule } from "./Package/terms-conditions/terms-conditions.module";
import { DestinationTypeModule } from "./Package/destination-type/destination-type.module";
import { ClientsModule } from "./clients/clients.module";
import { UtilityModule } from "./utility/utility.module";
import { ReceiptNoteModule } from "./Master/receipt-note/receipt-note.module";

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
  wheelPropagation: false
};

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, "./assets/i18n/", ".json");
}

@NgModule({
  declarations: [
    AppComponent,
    FullLayoutComponent,
    LoginComponent,
    ForgotPasswordComponent
  ],
  // declarations: [AppComponent, FullLayoutComponent, ContentLayoutComponent],
  imports: [
    BrowserAnimationsModule,
    // StoreModule.forRoot(fromApp.appReducer),
    AppRoutingModule,
    QuillModule.forRoot(),
    SharedModule,
    HttpClientModule,
    // AngularFireModule.initializeApp(firebaseConfig),
    // AngularFireAuthModule,
    ToastrModule
      .forRoot
      // {
      //     timeOut: 1000000,
      // },
      (),
    NgbModule,
    NgxSpinnerModule,
    ReactiveFormsModule,
    NgSelectModule,
    DataTablesModule,
    RouterModule,
    CityModule,
    BranchModule,
    HotelModule,
    BoardingMasterModule,
    BusModule,
    InstructionModule,
    RouteProgramModule,
    TourPricingModule,
    TourRouteModule,
    TourManagerModule,
    TransactionTypeModule,
    PricingTypeModule,
    TourModule,
    CookModule,
    StateModule,
    TourAccountModule,
    VehicleModule,
    PackageModule,
    PackageBookingModule,
    EnquiryModule,
    MealPlanModule,
    TmReportModule,
    DASheetModule,
    UtilityModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient]
      }
    }),
    AgmCoreModule.forRoot({
      apiKey: "YOUR_GOOGLE_MAP_API_KEY"
    }),
    PerfectScrollbarModule,
    FormsModule,
    ReactiveFormsModule,
    NgHttpLoaderModule.forRoot(),
    NgxMaskModule.forRoot({}),
    ChartistModule,
    ChartsModule,
    NgxChartsModule,
    NgApexchartsModule,
    TourTypeModule,
    TermsConditionsModule,
    DestinationTypeModule,
    ClientsModule,
    ReceiptNoteModule
  ],
  providers: [
    // AuthService,
    // AuthGuard,
    RestService,
    DragulaService,
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
    },
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
    },
    WINDOW_PROVIDERS
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
