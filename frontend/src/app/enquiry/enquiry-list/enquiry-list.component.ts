import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import { TranslateService } from "@ngx-translate/core";
import * as XLSX from "xlsx";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import * as moment from "moment";
import Swal from "sweetalert2";

@Component({
  selector: "app-enquiry-list",
  templateUrl: "./enquiry-list.component.html",
  styleUrls: ["./enquiry-list.component.scss"],
})
export class EnquiryListComponent implements OnInit {
  enquiries: any = [];
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: string = "";
  cityMap: any = {};
  showTable: boolean = true;
  addEnquiryFollowupForm: FormGroup;
  submitted = false;
  StatusData = [
    {
      name: "Converted",
    },
    {
      name: "Cancled",
    },
  ];

  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private translate: TranslateService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getAllEnquiry();
      },
      () => {
        this.router.navigateByUrl("/");
      }
    );
    this.addEnquiryFollowupForm = this.formBuilder.group({
      status: [, Validators.required],
      customer_remark: ["", Validators.required],
      follow_up_handle_by: ["", Validators.required],
      follow_up_handle_datetime: ["", Validators.required],
    });
  }

  get f() {
    return this.addEnquiryFollowupForm.controls;
  }

  getAllEnquiry() {
    this.showTable = false;
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      pagingType: "full_numbers",
      pageLength: 10,
      columnDefs: [{ orderable: false, targets: [4] }],
      serverSide: true,
      processing: true,
      ajax: (dataTablesParameters: any, callback) => {
        dataTablesParameters.search.value = this.searchItem || "";

        this.rest.getDatatable("enquiry", dataTablesParameters).then(
          (result: any) => {
            this.enquiries = result.data || [];
            callback({
              recordsTotal: result.total,
              recordsFiltered: result.total,
              data: [],
            });
          },
          () => this.router.navigateByUrl("/")
        );
      },
    };

    setTimeout(() => (this.showTable = true), 10);
  }

  changedSerchItem() {
    this.getAllEnquiry();
  }

  deleteEnquiry(enquiry_id: number) {
    swal
      .fire({
        title: this.translate.instant("Are you sure?"),
        text: this.translate.instant("You won't be able to revert this!"),
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#2f8be6",
        // cancelButtonColor: "#f7f7f8",
        confirmButtonText: this.translate.instant("Yes, delete it!"),
        cancelButtonText: this.translate.instant("No, cancel"),
        reverseButtons: true,
        customClass: {
          confirmButton:
            "btn btn-info btn-raised btn-custom-size-128 margin-left-10",
          cancelButton: "btn btn-outline-secondary btn-custom-size-128",
        },
      })
      .then((value) => {
        if (value?.value) {
          this.rest.delete("enquiry/delete/" + enquiry_id).then(
            (result: any) => {
              this.alertService.success(result.message, "", {
                progressBar: true,
                positionClass: "toast-top-center",
              });
              this.getAllEnquiry();
            },
            () => this.router.navigateByUrl("/")
          );
        }
      });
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
        cancelButton: "btn btn-secondary",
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
          follow_up_handle_datetime: followUpDateTime,
        };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        this.rest.update("enquiry/followup/" + id, result.value).then(
          (result: any) => {
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center",
            });
            this.getAllEnquiry();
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
                      positionClass: "toast-top-center",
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

  exportToExcel(): void {
    const formattedData = this.enquiries.map((enquiry: any) => ({
      Name: enquiry.person_name || "",
      "Tour Type": enquiry.tour_type || "",
      Package: enquiry.package || "",
      Mobile: enquiry.mobile || "",
      Phone: enquiry.phone || "",
      Email: enquiry.email || "",
      City: enquiry.city || "", // Use mapped city name
      Occupation: enquiry.occupation || "",
      "Enquiry Source": enquiry.enquiry_source || "",
      Description: enquiry.description || "",
      "Enquiry Handle By": enquiry.inquiry_handle_by || "",
      Address: enquiry.address || "",
      status: enquiry.status || "",
      "Customer Remark": enquiry.customer_remark || "",
      "FollowUp Handle By": enquiry.follow_up_handle_by || "",
      "FollowUp Handle Date-Time": enquiry.follow_up_handle_datetime || "",
    }));

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(formattedData);

    ws["!cols"] = [
      { wch: 20 },
      { wch: 20 },
      { wch: 20 },
      { wch: 15 },
      { wch: 15 },
      { wch: 30 },
      { wch: 15 },
      { wch: 20 },
      { wch: 25 },
      { wch: 40 },
      { wch: 25 },
      { wch: 50 },
      { wch: 15 },
      { wch: 30 },
      { wch: 25 },
      { wch: 25 },
    ];

    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Enquiry List");

    XLSX.writeFile(wb, `Enquiry_List.xlsx`);
  }
}
