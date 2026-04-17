import { Router } from "@angular/router";
import {
  Component,
  OnInit,
  ChangeDetectorRef,
  AfterViewInit,
  OnDestroy,
} from "@angular/core";
import { HROUTES } from "./navigation-routes.config";
import { LayoutService } from "../services/layout.service";
import { ConfigService } from "../services/config.service";
import { Subscription } from "rxjs";
import { RestService } from "../../services/rest.service";

@Component({
  selector: "app-horizontal-menu",
  templateUrl: "./horizontal-menu.component.html",
  styleUrls: ["./horizontal-menu.component.scss"],
})
export class HorizontalMenuComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  public menuItems: any[];
  public config: any = {};
  level: number = 0;
  transparentBGClass = "";
  menuPosition = "Side";
  loggedUser: any;
  apiUrl: any;

  layoutSub: Subscription;

  constructor(
    private layoutService: LayoutService,
    private configService: ConfigService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private rest: RestService
  ) {
    this.config = this.configService.templateConf;
    this.apiUrl = rest.apiUrl;
  }

  ngOnInit() {
    // this.menuItems = HROUTES;
    this.menuItems = [];

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.menuItems.push({
          path: "/dashboard",
          title: "Dashboard",
          class: "",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: [],
        });
        let masterSubMenu = [];

        this.menuItems.push({
          path: "",
          title: "Master",
          class: "has-sub",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: masterSubMenu,
        });
        if (this.loggedUser.permission.indexOf("state-list") != -1) {
          masterSubMenu.push({
            path: "/state/list",
            title: "State",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("cities-list") != -1) {
          masterSubMenu.push({
            path: "/city/list",
            title: "City",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("tourtype-list") != -1) {
          masterSubMenu.push({
            path: "/tourtype/list",
            title: "Tour Type",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("pricingtype-list") != -1) {
          masterSubMenu.push({
            path: "pricing-type/list",
            title: "Pricing Type",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("tour_manager-list") != -1) {
          masterSubMenu.push({
            path: "tour-manager/list",
            title: "Tour Manager",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("cook-list") != -1) {
          masterSubMenu.push({
            path: "cook/list",
            title: "Cook",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (
          this.loggedUser.permission.indexOf("busTravelManagement-list") != -1
        ) {
          masterSubMenu.push({
            path: "bus/list",
            title: "Bus Travel Master",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("instruction-list") != -1) {
          masterSubMenu.push({
            path: "instruction/list",
            title: "Instruction",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("hotelManagement-list") != -1) {
          masterSubMenu.push({
            path: "/hotel/list",
            title: "Hotel",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("boardingMaster-list") != -1) {
          masterSubMenu.push({
            path: "boarding-master/list",
            title: "Boarding Master",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("transactionType-list") != -1) {
          masterSubMenu.push({
            path: "transaction-type/list",
            title: "Transaction Type",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        // masterSubMenu.push({
        //   path: "/tour/list",
        //   title: "Tour",
        //   class: "",
        //   badge: "",
        //   badgeClass: "",
        //   isExternalLink: false,
        //   submenu: [],
        // });
        // masterSubMenu.push({
        //   path: "/branch/list",
        //   title: "Branch",
        //   class: "",
        //   badge: "",
        //   badgeClass: "",
        //   isExternalLink: false,
        //   submenu: [],
        // });

        //Master Sub Menu End

        //Package Sub Menu
        let packageSubMenu = [];

        this.menuItems.push({
          path: "",
          title: "Package",
          class: "has-sub packageMenu",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: packageSubMenu,
        });
        if (this.loggedUser.permission.indexOf("vehicle-list") != -1) {
          packageSubMenu.push({
            path: "/vehicle/list",
            title: "Vehicle",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("meal_plan-list") != -1) {
          packageSubMenu.push({
            path: "/meal-plan/list",
            title: "Meal Plan",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("terms-conditions-list") != -1) {
          packageSubMenu.push({
            path: "/terms-conditions/list",
            title: "Terms and Conditions",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("destination-type-list") != -1) {
          packageSubMenu.push({
            path: "destination-type/list",
            title: "Destination Type",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("package-list") != -1) {
          packageSubMenu.push({
            path: "/package/list",
            title: "Package",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        // packageSubMenu.push({
        //   path: "/package-booking/create",
        //   title: "Package Booking",
        //   class: "",
        //   badge: "",
        //   badgeClass: "",
        //   isExternalLink: false,
        //   submenu: [],
        // });

        //Package Sub Menu End
        if (this.loggedUser.permission.indexOf("da_sheet-view") != -1) {
          this.menuItems.push({
            path: "/da-sheet/create",
            title: "DA Sheet",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        this.menuItems.push({
          path: "",
          title: "Jariwala",
          class: "",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: [],
        });
        if (this.loggedUser.permission.indexOf("enquiry-list") != -1) {
          this.menuItems.push({
            path: "enquiry/list",
            title: "Enquiry",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        this.menuItems.push({
          path: "",
          title: "Utility",
          class: "",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: [],
        });

        let manageSubMenu = [];
        if (this.loggedUser.permission.indexOf("user-list") != -1) {
          manageSubMenu.push({
            path: "/user/list",
            title: "Users",
            icon: "",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }
        if (this.loggedUser.permission.indexOf("permission-list") != -1) {
          manageSubMenu.push({
            path: "/user/permissions",
            title: "Permissions",
            icon: "",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: [],
          });
        }

        if (manageSubMenu && manageSubMenu.length) {
          this.menuItems.push({
            path: "",
            title: "Manage",
            class: "has-sub",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: manageSubMenu,
          });
        } else {
          if (this.loggedUser.permission.indexOf("user-list") != -1) {
            manageSubMenu.push({
              path: "/user/list",
              title: "Users",
              icon: "ft-users",
              type: "icon",
              class: "",
              badge: "",
              badgeClass: "",
              isExternalLink: false,
              submenu: [],
            });
          }
        }
      },
      (err) => {
        this.router.navigateByUrl("/");
      }
    );
  }

  ngAfterViewInit() {
    this.layoutSub = this.configService.templateConf$.subscribe(
      (templateConf) => {
        if (templateConf) {
          this.config = templateConf;
        }
        this.loadLayout();
        this.cdr.markForCheck();
      }
    );
  }

  loadLayout() {
    if (
      this.config.layout.menuPosition &&
      this.config.layout.menuPosition.toString().trim() != ""
    ) {
      this.menuPosition = this.config.layout.menuPosition;
    }

    if (this.config.layout.variant === "Transparent") {
      this.transparentBGClass = this.config.layout.sidebar.backgroundColor;
    } else {
      this.transparentBGClass = "";
    }
  }

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
  }
}
