import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-enquiry-create",
  templateUrl: "./enquiry-create.component.html",
  styleUrls: ["./enquiry-create.component.scss"],
})
export class EnquiryCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  cityData: any[];
  useData: any[];
  tourTypeData: any[];
  usersData: any[];
  addEnquiryForm: FormGroup;
  occupationData = [
    {
      name: "Salaried",
    },
    {
      name: "Business",
    },
  ];
  enquirySourceData = [
    {
      name: "From Just Dial",
    },
    {
      name: "Walkin",
    },
    {
      name: "Telephonic",
    },
    {
      name: "Email",
    },
    {
      name: "Website",
    },
    {
      name: "Data Collection",
    },
    {
      name: "Other",
    },
    {
      name: "Online Chating",
    },
    {
      name: "Call",
    },
  ];
  packageData: any[];

  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getCity();
        this.getTourType();
        this.getUsers();
        this.getPackages();
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/");
            break;
          case 401:
            this.router.navigateByUrl("/");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/");
            break;
        }
      }
    );

    this.addEnquiryForm = this.formBuilder.group({
      person_name: [, Validators.required],
      tour_type: [null],
      package: [],
      address: [""],
      mobile: ["", Validators.minLength],
      phone: [""],
      email: ["", Validators.email],
      city: [, Validators.required],
      occupation: [null],
      enquiry_source: [null],
      description: [""],
      inquiry_handle_by: [null],
    });
  }

  get f() {
    return this.addEnquiryForm.controls;
  }

  getTourType() {
    this.rest.getDatatable("tourtypes", this.tourTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.tourTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.tourTypeData = result.data;
        } else {
          this.tourTypeData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 401:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/enquiry/list");
            break;
        }
      }
    );
  }

  getCity() {
    this.rest.getDatatable("city", this.cityData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.cityData = result;
        } else if (result && Array.isArray(result.data)) {
          this.cityData = result.data;
        } else {
          this.cityData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 401:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/enquiry/list");
            break;
        }
      }
    );
  }
  getPackages() {
    this.rest.getDatatable("package", this.cityData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.packageData = result;
        } else if (result && Array.isArray(result.data)) {
          this.packageData = result.data;
        } else {
          this.packageData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 401:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/enquiry/list");
            break;
        }
      }
    );
  }

  getUsers() {
    this.rest.getDatatable("users", this.usersData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.usersData = result;
        } else if (result && Array.isArray(result.data)) {
          this.usersData = result.data;
        } else {
          this.usersData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 401:
            this.router.navigateByUrl("/enquiry/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            this.router.navigateByUrl("/enquiry/list");
            break;
        }
      }
    );
  }

  addEnquiry() {
    this.submitted = true;
    if (this.addEnquiryForm.invalid) {
      return;
    }

    this.rest.create("enquiry/create", this.addEnquiryForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/enquiry/list");
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            break;
          case 401:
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
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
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
}
