import { Component, AfterViewInit, OnDestroy, OnInit } from "@angular/core";
import { Chart } from "chart.js";
import { Router } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import { TranslateService } from "@ngx-translate/core";
import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import * as moment from "moment";
import Swal from "sweetalert2";
import { ActivityLogsService } from "../../services/activity-logs.service";

@Component({
  selector: "app-dashboard1",
  templateUrl: "./dashboard1.component.html",
  styleUrls: ["./dashboard1.component.scss"]
})
export class Dashboard1Component implements OnInit {
  leads: any;
  pendingFollowUps: any;
  searchQuery = "";
  dashboardData: any;
  leadCount: any;
  tourBookingCount: any;
  packageBookingCount: any;
  loggedUser: any;
  convertedEnquiryCount: 0;
  pendingEnquiryCount: 0;
  recentActivities: any[] = [];
  isAdmin = false;

  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private translate: TranslateService,
    private formBuilder: FormBuilder,
    private logService: ActivityLogsService
  ) {
    // Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.checkAdminStatus();
        this.getAllDashboardData();
      },
      (err) => {
        this.router.navigateByUrl("/login");
      }
    );
  }

  get pageTitle(): string {
    const hour = new Date().getHours();
    const name = this.loggedUser?.first_name || 'Admin';
    if (hour < 12) return `Good Morning, ${name}`;
    if (hour < 17) return `Good Afternoon, ${name}`;
    return `Good Evening, ${name}`;
  }

  checkAdminStatus() {
    if (!this.loggedUser) return;

    const roles = this.loggedUser.roles || [];
    const roleValues = this.loggedUser.role || [];

    const roleArray = Array.isArray(roleValues) ? roleValues : [roleValues];
    const rolesObjectsArray = Array.isArray(roles) ? roles : [];

    // Robust check matching Navbar logic
    const isAd = (val: any) => {
      if (!val) return false;
      const s = String(val).toLowerCase();
      return s.includes("admin") || s.includes("super");
    };

    this.isAdmin =
      roleArray.some(isAd) ||
      rolesObjectsArray.some((r) => isAd(r.name) || isAd(r));
  }

  getAllDashboardData() {
    this.rest.getDatatable("dashboard-data", this.dashboardData).then(
      (result: any) => {
        this.leads = result.recentLeads;
        this.pendingFollowUps = result.pendingFollowUps;
        this.leadCount = result.pendingFollowUpsCount;
        this.tourBookingCount = result.activeSeatChartCount;
        this.packageBookingCount = result.activePackageBookingCount;
        this.pendingEnquiryCount = result.pendingEnquiryCount;
        this.convertedEnquiryCount = result.convertedEnquiryCount;
        this.loadCharts();
      },
      (err) => {
        let role = localStorage.getItem("role");

        if (err.error?.message === "Access Denied") {
          // 👇 ROLE CHECK
          if (role !== "Super Admin") {
            this.router.navigateByUrl("/tour/list");
          } else {
            this.router.navigateByUrl("/");
          }
        } else {
          this.router.navigateByUrl("/");
        }
      }
    );
  }

  getActivityLogs() {
    this.logService.getRecentLogs().subscribe(
      (res: any) => {
        if (res && res.data) {
          this.recentActivities = res.data;
        }
      },
      (err) => {}
    );
  }

  openFollowUpForm(id) {
    Swal.fire({
      title: "<h3 style='color:#de0000; font-weight:bold;'>Follow Up</h3>",
      html: `
        <style>
          .swal-form { text-align: left; margin-top: 10px; }
          .swal-row { display: flex; flex-direction: column; margin-bottom: 12px; }
          .swal-label { font-weight: 600; margin-bottom: 5px; color: #333; }
          .swal-input, .swal-textarea { 
            width: 100%; padding: 8px; border-radius: 5px; border: 1px solid #ccc;
            font-size: 14px; outline: none; transition: all 0.3s;
          }
          .swal-input:focus, .swal-textarea:focus { border-color: #de0000; }
          .swal-textarea { resize: vertical; height: 80px; }
          .swal-footer { display: flex; justify-content: flex-end; margin-top: 15px; }
          .swal-footer button { padding: 8px 16px; font-size: 14px; }
        </style>
  
        <div class="swal-form">
          <div class="swal-row">
            <label class="swal-label">Status:</label>
            <select id="swal-status" class="swal-input">
              <option value="" disabled selected>Select Status</option>
              <option value="Pending">Pending</option>
              <option value="Converted">Converted</option>
              <option value="Canceled">Canceled</option>
            </select>
          </div>
  
          <div class="swal-row">
            <label class="swal-label">Customer Remark:</label>
            <textarea id="swal-customer-remark" class="swal-textarea" placeholder="Enter remarks"></textarea>
          </div>  
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Save",
      cancelButtonText: "Cancel",
      focusConfirm: false,
      customClass: {
        popup: "swal-custom-popup",
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-secondary"
      },
      preConfirm: () => {
        const status = (
          document.getElementById("swal-status") as HTMLSelectElement
        ).value;
        const customerRemark = (
          document.getElementById("swal-customer-remark") as HTMLTextAreaElement
        ).value;
        const followUpHandleBy = this.loggedUser.username;
        const followUpDateTime = moment().format("DD-MM-YYYY hh:mm A");

        if (!status || !customerRemark) {
          Swal.showValidationMessage("All fields are required");
          return false;
        }

        return {
          status,
          customer_remark: customerRemark,
          follow_up_handle_by: followUpHandleBy,
          follow_up_handle_datetime: followUpDateTime
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.rest.update("enquiry/followup/" + id, result.value).then(
          (result: any) => {
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
            this.getAllDashboardData();
          },
          (err) => {
            switch (err["status"]) {
              case 300:
              case 401:
              case 422:
              default:
                if (err.error) {
                  for (var row in err.error) {
                    this.alertService.error(err.error[row].message, "", {
                      progressBar: true,
                      positionClass: "toast-top-center"
                    });
                  }
                }
                this.router.navigateByUrl("/enquiry/list");
                break;
            }
          }
        );
      }
    });
  }

  loadCharts(): void {
    // Leads Chart
    new Chart("leadsChart", {
      type: "doughnut",
      data: {
        labels: ["Converted", "Pending"],
        datasets: [
          {
            data: [this.convertedEnquiryCount, this.pendingEnquiryCount],
            backgroundColor: ["#28a745", "#ffc107"]
          }
        ]
      }
    });

    // Booking Analytics Chart
    new Chart("bookingChart", {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr"],
        datasets: [
          {
            label: "Bookings",
            data: [30, 50, 80, 60],
            backgroundColor: "#007bff"
          }
        ]
      }
    });
  }
}
