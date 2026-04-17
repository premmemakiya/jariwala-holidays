import {
  Component,
  OnInit,
  ViewChild,
  OnDestroy,
  ElementRef,
  AfterViewInit,
  ChangeDetectorRef,
  HostListener
} from "@angular/core";
import { ROUTES } from "./vertical-menu-routes.config";
import { HROUTES } from "../horizontal-menu/navigation-routes.config";

import { Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { customAnimations } from "../animations/custom-animations";
import { DeviceDetectorService } from "ngx-device-detector";
import { ConfigService } from "../services/config.service";
import { Subscription } from "rxjs";
import { LayoutService } from "../services/layout.service";
import { RestService } from "../../services/rest.service";

@Component({
  selector: "app-sidebar",
  templateUrl: "./vertical-menu.component.html",
  styleUrls: ["./vertical-menu.component.scss"],
  animations: customAnimations
})
export class VerticalMenuComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("toggleIcon") toggleIcon: ElementRef;
  public menuItems: any[];
  level: number = 0;
  logoUrl = "assets/img/jariwala_pvt_logo.png";
  public config: any = {};
  protected innerWidth: any;
  layoutSub: Subscription;
  configSub: Subscription;
  perfectScrollbarEnable = true;
  collapseSidebar = false;
  resizeTimeout;
  loggedUser: any;
  apiUrl: any;

  constructor(
    private router: Router,
    public translate: TranslateService,
    private layoutService: LayoutService,
    private configService: ConfigService,
    private cdr: ChangeDetectorRef,
    private deviceService: DeviceDetectorService,
    private rest: RestService
  ) {
    this.config = this.configService.templateConf;
    this.innerWidth = window.innerWidth;
    this.isTouchDevice();
    this.apiUrl = rest.apiUrl;
  }
  isAgent(): boolean {
    return this.loggedUser?.roles?.some((r: any) => r.name === "Agent");
  }
  ngOnInit() {
    // this.menuItems = ROUTES;
    this.menuItems = [];

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        if (this.loggedUser && this.loggedUser.logo) {
          this.logoUrl = this.apiUrl + this.loggedUser.logo.replace(/\\/g, "/");
        }

        this.rest.logoUpdate.subscribe((newLogo) => {
          this.logoUrl = this.apiUrl + newLogo.replace(/\\/g, "/");
          this.cdr.markForCheck();
        });
        if (this.loggedUser.permission.indexOf("dashboard") != -1) {
          this.menuItems.push({
            path: "/dashboard",
            title: "Dashboard",
            class: "",
            badge: "",
            badgeClass: "",
            icon: "ft-home",
            isExternalLink: false,
            submenu: []
          });
        }

        let masterSubMenu = [];

        if (this.loggedUser.permission.indexOf("state-list") != -1) {
          masterSubMenu.push({
            path: "/state/list",
            title: "State",
            class: "",
            icon: "ft-map",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("cities-list") != -1) {
          masterSubMenu.push({
            path: "/city/list",
            title: "City",
            class: "",
            icon: "ft-map-pin",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("tourtype-list") != -1) {
          masterSubMenu.push({
            path: "/tourtype/list",
            title: "Tour Type",
            class: "",
            icon: "ft-globe",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("pricingtype-list") != -1) {
          masterSubMenu.push({
            path: "pricing-type/list",
            title: "Pricing Type",
            class: "",
            icon: "ft-dollar-sign",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("tour_manager-list") != -1) {
          masterSubMenu.push({
            path: "tour-manager/list",
            title: "Tour Manager",
            class: "",
            icon: "ft-users",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("cook-list") != -1) {
          masterSubMenu.push({
            path: "cook/list",
            title: "Cook",
            class: "",
            icon: "ft-users",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        // if (
        //   this.loggedUser.permission.indexOf("busTravelManagement-list") != -1
        // ) {
        //   masterSubMenu.push({
        //     path: "bus/list",
        //     title: "Bus Travel Master",
        //     class: "",
        //     badge: "",
        //     icon: "fa fa-bus",
        //     badgeClass: "",
        //     isExternalLink: false,
        //     submenu: [],
        //   });
        // }
        if (this.loggedUser.permission.indexOf("instruction-list") != -1) {
          masterSubMenu.push({
            path: "instruction/list",
            title: "Instruction",
            class: "",
            badge: "",
            icon: "ft-file-text",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }

        if (this.loggedUser.permission.indexOf("receipt-note") != -1) {
          masterSubMenu.push({
            path: "receipt-note/create",
            title: "Tour Receipt Note",
            class: "",
            badge: "",
            icon: "ft-file-text",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("hotelManagement-list") != -1) {
          masterSubMenu.push({
            path: "/hotel/list",
            title: "Hotel",
            class: "",
            icon: "fa fa-building",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("boardingMaster-list") != -1) {
          masterSubMenu.push({
            path: "boarding-master/list",
            title: "Boarding Master",
            class: "",
            badge: "",
            icon: "ft-map-pin",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("transactionType-list") != -1) {
          masterSubMenu.push({
            path: "transaction-type/list",
            title: "Transaction Type",
            class: "",
            icon: "ft-layers",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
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

        // this.menuItems.push({
        //   path: "",
        //   title: "Package",
        //   class: "has-sub packageMenu",
        //   badge: "",
        //   icon: "ft-package",
        //   badgeClass: "",
        //   isExternalLink: false,
        //   submenu: packageSubMenu,
        // });
        if (this.loggedUser.permission.indexOf("vehicle-list") != -1) {
          masterSubMenu.push({
            path: "/vehicle/list",
            title: "Vehicle",
            class: "",
            icon: "fa fa-car",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("meal_plan-list") != -1) {
          masterSubMenu.push({
            path: "/meal-plan/list",
            title: "Meal Plan",
            class: "",
            icon: "fa fa-clipboard",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("terms-conditions-list") != -1) {
          masterSubMenu.push({
            path: "/terms-conditions/list",
            title: "Terms and Conditions",
            class: "",
            icon: "ft-file-text",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("destination-type-list") != -1) {
          masterSubMenu.push({
            path: "destination-type/list",
            title: "Destination Type",
            class: "",
            icon: "ft-globe",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        // if (this.loggedUser.permission.indexOf("package-list") != -1) {
        //   packageSubMenu.push({
        //     path: "/package/list",
        //     title: "Package",
        //     class: "",
        //     badge: "",
        //     badgeClass: "",
        //     isExternalLink: false,
        //     submenu: [],
        //   });
        // }
        // packageSubMenu.push({
        //   path: "/package-booking/create",
        //   title: "Package Booking",
        //   class: "",
        //   badge: "",
        //   badgeClass: "",
        //   isExternalLink: false,
        //   submenu: [],
        // });

        if (masterSubMenu.length > 0) {
          this.menuItems.push({
            path: "",
            title: "Master",
            class: "has-sub",
            badge: "",
            icon: "fa fa-key",
            badgeClass: "",
            isExternalLink: false,
            submenu: masterSubMenu
          });
        }

        if (this.loggedUser.permission.indexOf("clients-list") != -1) {
          this.menuItems.push({
            path: "/clients/list",
            title: "Clients",
            icon: "ft-users",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }

        //Package Sub Menu End
        if (this.loggedUser.permission.indexOf("da_sheet-view") != -1) {
          this.menuItems.push({
            path: "/da-sheet/create",
            title: "DA Sheet",
            class: "",
            icon: "ft-file-text",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("website-content") != -1) {
          this.menuItems.push({
            path: "https://www.jariwalaholidays.in/",
            title: "WebSite Content",
            class: "",
            icon: "ft-layout",
            badge: "",
            badgeClass: "",
            isExternalLink: true,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("enquiry-list") != -1) {
          this.menuItems.push({
            path: "enquiry/list",
            title: "Enquiry",
            class: "",
            badge: "",
            icon: "ft-mail",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("utility") != -1) {
          this.menuItems.push({
            path: "utility/utility",
            title: "Utility",
            class: "",
            badge: "",
            icon: "ft-command",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        let manageTourSubMenu = [];
        if (this.loggedUser.permission.indexOf("tourManagement-list") != -1) {
          manageTourSubMenu.push({
            path: "/tour/list",
            title: "Tour List",
            icon: "ft-list",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("outstanding-view") != -1) {
          manageTourSubMenu.push({
            path: "/tour/outstanding",
            title: "Outstanding",
            icon: "ft-file-text",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        manageTourSubMenu.push({
          path: "/tour/receipt-list",
          title: "Receipt List",
          icon: "ft-file-text",
          type: "icon",
          class: "",
          badge: "",
          badgeClass: "",
          isExternalLink: false,
          submenu: []
        });
        if (this.loggedUser.permission.indexOf("tm-report") != -1) {
          manageTourSubMenu.push({
            path: "/tm-report/tm-report",
            title: "T M Report",
            icon: "ft-file",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }

        this.menuItems.push({
          path: "",
          title: "Tour",
          class: "has-sub",
          badge: "",
          icon: "fa fa-bus",
          badgeClass: "",
          isExternalLink: false,
          submenu: manageTourSubMenu
        });
        let managePackageSubMenu = [];
        if (this.loggedUser.permission.indexOf("package-list") != -1) {
          managePackageSubMenu.push({
            path: "/package/list",
            title: "Package List",
            icon: "ft-list",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("get-package-booking") != -1) {
          managePackageSubMenu.push({
            path: "/package-booking/create",
            title: "Package Booking",
            icon: "ft-book-open",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("package-report") != -1) {
          managePackageSubMenu.push({
            path: "/package/report",
            title: "Package Report",
            icon: "ft-file",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }
        if (managePackageSubMenu.length > 0) {
          this.menuItems.push({
            path: "",
            title: "Package",
            class: "has-sub",
            badge: "",
            icon: "ft-package",
            badgeClass: "",
            isExternalLink: false,
            submenu: managePackageSubMenu
          });
        }
        let manageSubMenu = [];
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
            submenu: []
          });
        }
        if (this.loggedUser.permission.indexOf("permission-list") != -1) {
          manageSubMenu.push({
            path: "/user/permissions",
            title: "Permissions",
            icon: "ft-lock",
            type: "icon",
            class: "",
            badge: "",
            badgeClass: "",
            isExternalLink: false,
            submenu: []
          });
        }

        if (manageSubMenu && manageSubMenu.length) {
          this.menuItems.push({
            path: "",
            title: "Manage",
            class: "has-sub",
            badge: "",
            icon: "ft-settings",
            badgeClass: "",
            isExternalLink: false,
            submenu: manageSubMenu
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
              submenu: []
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
    this.configSub = this.configService.templateConf$.subscribe(
      (templateConf) => {
        if (templateConf) {
          this.config = templateConf;
        }
        this.loadLayout();
        this.cdr.markForCheck();
      }
    );

    this.layoutSub = this.layoutService.overlaySidebarToggle$.subscribe(
      (collapse) => {
        if (this.config.layout.menuPosition === "Side") {
          this.collapseSidebar = collapse;
        }
      }
    );
  }

  @HostListener("window:resize", ["$event"])
  onWindowResize(event) {
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }

    this.resizeTimeout = setTimeout(
      (() => {
        this.innerWidth = event.target.innerWidth;
        this.loadLayout();
      }).bind(this),
      500
    );
  }

  loadLayout() {
    // if (this.config.layout.menuPosition === "Top") { // Horizontal Menu
    //     if (this.innerWidth < 1200) { // Screen size < 1200
    //         this.menuItems = HROUTES;
    //     }
    // } else if (this.config.layout.menuPosition === "Side") { // Vertical Menu{
    //     this.menuItems = ROUTES;
    // }

    if (this.config.layout.sidebar.backgroundColor === "white") {
      this.logoUrl = "assets/img/jariwala_pvt_logo.png";
    } else {
      this.logoUrl = "assets/img/jariwala_pvt_logo.png";
    }

    if (this.config.layout.sidebar.collapsed) {
      this.collapseSidebar = true;
    } else {
      this.collapseSidebar = false;
    }
  }

  toggleSidebar() {
    let conf = this.config;
    conf.layout.sidebar.collapsed = !this.config.layout.sidebar.collapsed;
    this.configService.applyTemplateConfigChange({ layout: conf.layout });

    setTimeout(() => {
      this.fireRefreshEventOnWindow();
    }, 300);
  }

  fireRefreshEventOnWindow = function () {
    const evt = document.createEvent("HTMLEvents");
    evt.initEvent("resize", true, false);
    window.dispatchEvent(evt);
  };

  CloseSidebar() {
    this.layoutService.toggleSidebarSmallScreen(false);
  }

  isTouchDevice() {
    const isMobile = this.deviceService.isMobile();
    const isTablet = this.deviceService.isTablet();

    if (isMobile || isTablet) {
      this.perfectScrollbarEnable = false;
    } else {
      this.perfectScrollbarEnable = true;
    }
  }

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
    if (this.configSub) {
      this.configSub.unsubscribe();
    }
  }
}
