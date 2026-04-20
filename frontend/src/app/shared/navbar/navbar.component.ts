import {
  Component,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
  AfterViewInit,
  ChangeDetectorRef,
  Inject,
  Renderer2,
  ViewChild,
  ElementRef,
  ViewChildren,
  QueryList,
  HostListener,
  NgZone
} from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { LayoutService } from "../services/layout.service";
import { Subscription } from "rxjs";
import { ConfigService } from "../services/config.service";
import { DOCUMENT } from "@angular/common";
import { CustomizerService } from "../services/customizer.service";
import { FormControl } from "@angular/forms";
import { LISTITEMS } from "../data/template-search";
import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";
import { Router, ActivatedRoute, NavigationEnd } from "@angular/router";
import { filter, map } from "rxjs/operators";
import { NotificationService } from "../../services/notification.service";
import { SocketService } from "../../services/socket.service";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"]
})
export class NavbarComponent implements OnInit, AfterViewInit, OnDestroy {
  currentLang = "en";
  selectedLanguageText = "English";
  selectedLanguageFlag = "./assets/img/flags/us.png";
  toggleClass = "ft-maximize";
  placement = "bottom-right";
  logoUrl = "assets/img/jariwala_pvt_logo.png";
  menuPosition = "Side";
  isSmallScreen = false;
  protected innerWidth: any;
  searchOpenClass = "";
  transparentBGClass = "";
  hideSidebar: boolean = true;
  public isCollapsed = true;
  layoutSub: Subscription;
  configSub: Subscription;
  subscription: Subscription;

  @ViewChild("search") searchElement: ElementRef;
  @ViewChildren("searchResults") searchResults: QueryList<any>;

  @Output()
  toggleHideSidebar = new EventEmitter<Object>();

  @Output()
  seachTextEmpty = new EventEmitter<boolean>();

  listItems = [];
  control = new FormControl();

  public config: any = {};
  notifications: any[] = [];
  unreadCount: number = 0;
  loggedUser: any;

  constructor(
    public translate: TranslateService,
    private layoutService: LayoutService,
    private configService: ConfigService,
    private cdr: ChangeDetectorRef,
    private rest: RestService,
    private alertService: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private socketService: SocketService,
    private zone: NgZone
  ) {
    const browserLang: string = translate.getBrowserLang();
    translate.use(browserLang.match(/en|hi/) ? browserLang : "en");
    this.config = this.configService.templateConf;
    this.innerWidth = window.innerWidth;

    this.layoutSub = layoutService.toggleSidebar$.subscribe((isShow) => {
      this.hideSidebar = !isShow;
    });
  }

  private isFirstLoad = true;

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res: any) => {
        this.loggedUser = res;
        if (this.loggedUser && this.loggedUser.logo) {
          this.logoUrl =
            this.rest.apiUrl + this.loggedUser.logo.replace(/\\/g, "/");
        }
        this.rest.logoUpdate.subscribe((newLogo) => {
          this.logoUrl = this.rest.apiUrl + newLogo.replace(/\\/g, "/");
        });
        console.log(
          "Logged in user roles (ngOnInit):",
          this.loggedUser ? this.loggedUser.role : "none"
        );
        if (this.isAdmin()) {
          this.loadNotifications();
          this.setupRealTimeNotifications();
          // Add a small delay to ensure SW is ready and initial load is clean
          setTimeout(() => {
            this.requestNotificationPermissionAndSubscribe();
          }, 2000);
        }
      },
      (err) => {
        if (err.error) {
          for (var row in err.error) {
            this.alertService.error(err.error[row].message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          }
        }
        this.router.navigateByUrl("/login");
      }
    );

    this.listItems = LISTITEMS;

    if (this.innerWidth < 1200) {
      this.isSmallScreen = true;
    } else {
      this.isSmallScreen = false;
    }
  }

  setupRealTimeNotifications() {
    if (!this.subscription) {
      this.subscription = new Subscription();
    }

    this.subscription.add(
      this.socketService.onNewNotification().subscribe((noti) => {
        if (this.isAdmin()) {
          this.notifications.unshift(noti);
          this.unreadCount++;

          this.zone.run(() => {
            this.alertService
              .success(noti.message, noti.title || "New Activity", {
                positionClass: "toast-top-center",
                timeOut: 8000,
                progressBar: true,
                closeButton: true
              })
              .onTap.subscribe(() => {
                this.router.navigate(["/dashboard"]).then((success) => {
                  if (!success) window.location.reload();
                });
              });
          });

          this.cdr.detectChanges();
        }
      })
    );
  }

  requestNotificationPermissionAndSubscribe() {
    console.log("Requesting notification permission...");
    if ("serviceWorker" in navigator && "PushManager" in window) {
      navigator.serviceWorker
        .register("/sw.js?v=4.0")
        .then((registration) => {
          console.log("Service Worker registered successfully");
          navigator.serviceWorker.ready.then((readyRegistration) => {
            console.log("Service Worker ready");
            Notification.requestPermission().then((permission) => {
              console.log("Notification permission result:", permission);
              if (permission === "granted") {
                this.subscribeToPush(readyRegistration);
              }
            });
          });
        })
        .catch((err) => {
          console.error("Service Worker registration failed:", err);
        });
    } else {
      console.warn(
        "Service Worker or Push Manager not supported in this browser"
      );
    }
  }

  subscribeToPush(registration: ServiceWorkerRegistration) {
    console.log("Starting push subscription process...");
    const VAPID_PUBLIC_KEY =
      "BMO4si1hHYtvmKJupRNQAlg3lkZLMMZDBPYgNCBVk3CBe2tdq3MWUDSO8v9KnthT63RHWqLKrJF137Lu6RAb32A";

    registration.pushManager
      .subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      })
      .then((subscription) => {
        console.log("Successfully subscribed to push. Sending to backend...");
        const subJson = subscription.toJSON();
        this.rest
          .createPublic("notifications/subscribe", subJson)
          .then((res) => {
            console.log("Subscription saved in backend:", res);
          })
          .catch((err) => {
            console.error("Failed to save subscription in backend:", err);
          });
      })
      .catch((err) => {
        console.error("Push subscription failed:", err);
      });
  }

  urlBase64ToUint8Array(base64String: string) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, "+")
      .replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  isAdmin(): boolean {
    if (!this.loggedUser || !this.loggedUser.role) return false;
    const roles = Array.isArray(this.loggedUser.role)
      ? this.loggedUser.role
      : [this.loggedUser.role];

    return roles.some((r) => {
      if (!r) return false;
      const s = String(r).toLowerCase();
      return s.includes("admin") || s.includes("super");
    });
  }

  loadNotifications() {
    if (!this.isAdmin()) return;

    this.notificationService.getUnreadNotifications().subscribe(
      (res: any) => {
        if (res && res.data) {
          const newCount = res.data.length;

          if (!this.isFirstLoad && newCount > this.unreadCount) {
            const diff = newCount - this.unreadCount;
            const newItems = res.data.slice(0, diff);

            newItems.forEach((item) => {
              this.alertService
                .success(item.message, item.title || "New Activity", {
                  positionClass: "toast-top-center",
                  timeOut: 8000,
                  progressBar: true,
                  closeButton: true
                })
                .onTap.subscribe(() => {
                  this.zone.run(() => {
                    this.router.navigate(["/dashboard"]);
                  });
                });
            });
          }

          this.notifications = res.data;
          this.unreadCount = newCount;
          this.isFirstLoad = false;
          this.cdr.detectChanges();
        }
      },
      (err) => {
        console.error("Notification load error:", err);
      }
    );
  }

  viewNotification(event: any, id: number) {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    // Mark as read then go to dashboard
    this.notificationService.markAsRead(id).subscribe(() => {
      this.loadNotifications();
      this.zone.run(() => {
        const target = "/dashboard";
        if (this.router.url === target) {
          window.location.reload();
        } else {
          this.router.navigate([target]).then((success) => {
            if (!success) window.location.href = target;
          });
        }
      });
    });
  }

  markAsRead(event: any, id: number) {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    this.notificationService.markAsRead(id).subscribe(() => {
      this.loadNotifications();
    });
  }

  markAllAsRead() {
    this.notificationService.markAllAsRead().subscribe(() => {
      this.loadNotifications();
    });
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
  }

  ngOnDestroy() {
    if (this.layoutSub) {
      this.layoutSub.unsubscribe();
    }
    if (this.configSub) {
      this.configSub.unsubscribe();
    }
  }

  @HostListener("window:resize", ["$event"])
  onResize(event) {
    this.innerWidth = event.target.innerWidth;
    if (this.innerWidth < 1200) {
      this.isSmallScreen = true;
    } else {
      this.isSmallScreen = false;
    }
  }

  loadLayout() {
    if (
      this.config.layout.menuPosition &&
      this.config.layout.menuPosition.toString().trim() != ""
    ) {
      this.menuPosition = this.config.layout.menuPosition;
    }

    if (!this.loggedUser || !this.loggedUser.logo) {
      this.logoUrl = "assets/img/jariwala_pvt_logo.png";
    } else {
      this.logoUrl =
        this.rest.apiUrl + this.loggedUser.logo.replace(/\\/g, "/");
    }

    if (this.config.layout.variant === "Transparent") {
      this.transparentBGClass = this.config.layout.sidebar.backgroundColor;
    } else {
      this.transparentBGClass = "";
    }
  }

  onSearchKey(event: any) {
    if (this.searchResults && this.searchResults.length > 0) {
      this.searchResults.first.host.nativeElement.classList.add(
        "first-active-item"
      );
    }

    if (event.target.value === "") {
      this.seachTextEmpty.emit(true);
    } else {
      this.seachTextEmpty.emit(false);
    }
  }

  removeActiveClass() {
    if (this.searchResults && this.searchResults.length > 0) {
      this.searchResults.first.host.nativeElement.classList.remove(
        "first-active-item"
      );
    }
  }

  onEscEvent() {
    this.control.setValue("");
    this.searchOpenClass = "";
    this.seachTextEmpty.emit(true);
  }

  onEnter() {
    if (this.searchResults && this.searchResults.length > 0) {
      let url = this.searchResults.first.url;
      if (url && url != "") {
        this.control.setValue("");
        this.searchOpenClass = "";
        this.router.navigate([url]);
        this.seachTextEmpty.emit(true);
      }
    }
  }

  redirectTo(value) {
    this.router.navigate([value]);
    this.seachTextEmpty.emit(true);
  }

  navigateSearch() {
    const query = (this.control.value || '').trim();
    if (!query) return;
    this.router.navigate(['/enquiry/list'], { queryParams: { search: query } });
    this.control.setValue('');
    this.seachTextEmpty.emit(true);
  }

  ToggleClass() {
    if (this.toggleClass === "ft-maximize") {
      this.toggleClass = "ft-minimize";
    } else {
      this.toggleClass = "ft-maximize";
    }
  }

  toggleSearchOpenClass(display) {
    this.control.setValue("");
    if (display) {
      this.searchOpenClass = "open";
      setTimeout(() => {
        this.searchElement.nativeElement.focus();
      }, 0);
    } else {
      this.searchOpenClass = "";
    }
    this.seachTextEmpty.emit(true);
  }

  toggleNotificationSidebar() {
    this.layoutService.toggleNotificationSidebar(true);
  }

  toggleSidebar() {
    this.layoutService.toggleSidebarSmallScreen(this.hideSidebar);
  }

  logout() {
    this.rest.logout().then(
      (resp: any) => {
        if (resp.impersonator) {
          this.router.navigateByUrl("/");
          setTimeout(() => {
            window.location.reload();
          }, 100);
        } else {
          this.router.navigateByUrl("/login");
          setTimeout(() => {
            window.location.reload();
          }, 10);
        }
      },
      (err) => {
        this.router.navigateByUrl("/login");
        setTimeout(() => {
          window.location.reload();
        }, 10);
      }
    );
  }
}
