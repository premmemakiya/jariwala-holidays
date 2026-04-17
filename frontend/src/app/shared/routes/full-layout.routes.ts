import { Routes, RouterModule } from "@angular/router";
//Route for content layout with sidebar, navbar and footer.

export const Full_ROUTES: Routes = [
  {
    path: "dashboard",
    loadChildren: () =>
      import("../../dashboard/dashboard.module").then((m) => m.DashboardModule)
  },
  {
    path: "user",
    loadChildren: () =>
      import("../../users/users.module").then((m) => m.UsersModule)
  },
  {
    path: "tourtype",
    loadChildren: () =>
      import("../../tour-type/tour-type-routing.module").then(
        (m) => m.TourTypeRoutingModule
      )
  },
  {
    path: "city",
    loadChildren: () =>
      import("../../Master/city/city-routing.module").then(
        (m) => m.CityRoutingModule
      )
  },
  {
    path: "state",
    loadChildren: () =>
      import("../../Master/state/state-routing.module").then(
        (m) => m.StateRoutingModule
      )
  },
  {
    path: "branch",
    loadChildren: () =>
      import("../../Master/branch/branch-routing.module").then(
        (m) => m.BranchRoutingModule
      )
  },
  {
    path: "tour",
    loadChildren: () =>
      import("../../Master/tour/tour-routing.module").then(
        (m) => m.TourRoutingModule
      )
  },
  {
    path: "tour-account",
    loadChildren: () =>
      import("../../Master/tour/tour-account/tour-account-routing.module").then(
        (m) => m.TourAccountRoutingModule
      )
  },
  {
    path: "hotel",
    loadChildren: () =>
      import("../../Master/hotel/hotel-routing.module").then(
        (m) => m.HotelRoutingModule
      )
  },
  {
    path: "boarding-master",
    loadChildren: () =>
      import("../../Master/boarding-master/boarding-master-routing.module").then(
        (m) => m.BoardingMasterRoutingModule
      )
  },
  {
    path: "bus",
    loadChildren: () =>
      import("../../Master/bus/bus-routing.module").then(
        (m) => m.BusRoutingModule
      )
  },
  {
    path: "instruction",
    loadChildren: () =>
      import("../../Master/instruction/instruction-routing.module").then(
        (m) => m.InstructionRoutingModule
      )
  },
  {
    path: "tour-route",
    loadChildren: () =>
      import("../../Master/tour-route/tour-route-routing.module").then(
        (m) => m.TourRouteRoutingModule
      )
  },
  {
    path: "transaction-type",
    loadChildren: () =>
      import("../../Master/transaction-type/transaction-type-routing.module").then(
        (m) => m.TransactionTypeRoutingModule
      )
  },
  {
    path: "tour-pricing",
    loadChildren: () =>
      import("../../Master/tour-pricing/tour-pricing-routing.module").then(
        (m) => m.TourPricingRoutingModule
      )
  },
  {
    path: "pricing-type",
    loadChildren: () =>
      import("../../Master/pricing-type/pricing-type-routing.module").then(
        (m) => m.PricingTypeRoutingModule
      )
  },
  {
    path: "cook",
    loadChildren: () =>
      import("../../Master/cook/cook-routing.module").then(
        (m) => m.CookRoutingModule
      )
  },
  {
    path: "tour-manager",
    loadChildren: () =>
      import("../../Master/tour-manager/tour-manager-routing.module").then(
        (m) => m.TourManagerRoutingModule
      )
  },
  {
    path: "route-program",
    loadChildren: () =>
      import("../../Master/tour/route-program/route-program-routing.module").then(
        (m) => m.RouteProgramRoutingModule
      )
  },
  {
    path: "vehicle",
    loadChildren: () =>
      import("../../Package/vehicle/vehicle-routing.module").then(
        (m) => m.VehicleRoutingModule
      )
  },
  {
    path: "meal-plan",
    loadChildren: () =>
      import("../../Package/meal-plan/meal-plan-routing.module").then(
        (m) => m.MealPlanRoutingModule
      )
  },
  {
    path: "package",
    loadChildren: () =>
      import("../../Package/package/package-routing.module").then(
        (m) => m.PackageRoutingModule
      )
  },
  {
    path: "package-booking",
    loadChildren: () =>
      import("../../Package/package-booking/package-booking-routing.module").then(
        (m) => m.PackageBookingRoutingModule
      )
  },
  {
    path: "enquiry",
    loadChildren: () =>
      import("../../enquiry/enquiry-routing.module").then(
        (m) => m.EnquiryRoutingModule
      )
  },
  {
    path: "tm-report",
    loadChildren: () =>
      import("../../tm-report/tm-report/tm-report-routing.module").then(
        (m) => m.TmReportRoutingModule
      )
  },
  {
    path: "da-sheet",
    loadChildren: () =>
      import("../../da-sheet/da-sheet/da-sheet-routing.module").then(
        (m) => m.DASheetRoutingModule
      )
  },
  {
    path: "terms-conditions",
    loadChildren: () =>
      import("../../Package/terms-conditions/terms-conditions-routing.module").then(
        (m) => m.TermsConditionsRoutingModule
      )
  },
  {
    path: "destination-type",
    loadChildren: () =>
      import("../../Package/destination-type/destination-type-routing.module").then(
        (m) => m.DestinationTypeRoutingModule
      )
  },
  {
    path: "clients",
    loadChildren: () =>
      import("../../clients/clients-routing.module").then(
        (m) => m.ClientsRoutingModule
      )
  },
  {
    path: "utility",
    loadChildren: () =>
      import("../../utility/utility-routing.module").then(
        (m) => m.UtilityRoutingModule
      )
  },
  {
    path: "receipt-note",
    loadChildren: () =>
      import("../../Master/receipt-note/receipt-note-routing.module").then(
        (m) => m.ReceiptNoteRoutingModule
      )
  }
];
