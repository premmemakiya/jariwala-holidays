import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-enquiry-edit",
  templateUrl: "./enquiry-edit.component.html",
  styleUrls: ["./enquiry-edit.component.scss"],
})
export class EnquiryEditComponent implements OnInit {
  editEnquiryForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  cityData: any[];
  tourTypeData: any[];
  usersData: any[];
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
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editEnquiryForm = this.formBuilder.group({
      person_name: ["", Validators.required],
      tour_type: [""],
      package: [],
      address: [""],
      mobile: ["", Validators.minLength],
      phone: [""],
      email: ["", Validators.email],
      city: [""],
      occupation: [""],
      enquiry_source: [""],
      description: [""],
      inquiry_handle_by: [""],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getCity();
        this.getTourType();
        this.getUsers();
        this.getPackages();
        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("enquiry/edit/" + this.id).then(
          (result: any) => {
            this.editEnquiryForm.patchValue(result);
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
                this.router.navigateByUrl("/enquiry/list");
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
  }

  get f() {
    return this.editEnquiryForm.controls;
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

  updateEnquiry() {
    this.submitted = true;
    if (this.editEnquiryForm.invalid) {
      return;
    }

    this.rest
      .update("enquiry/update/" + this.id, this.editEnquiryForm.value)
      .then(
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
