import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-hotel-edit",
  templateUrl: "./hotel-edit.component.html",
  styleUrls: ["./hotel-edit.component.scss"],
})
export class HotelEditComponent implements OnInit {
  editHotelForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  cityData: any[];
  hotelCategoryData = [
    {
      name: "2-Star",
    },
    {
      name: "3-Star",
    },
    {
      name: "5-Star",
    },
  ];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit() {
    this.editHotelForm = this.formBuilder.group({
      hotel_category: [, Validators.required],
      hotel_name: ["", Validators.required],
      pincode: [""],
      city_id: [, Validators.required],
      phone: [""],
      email: ["", Validators.email],
      mobile_1: ["", Validators.minLength],
      contact_person_1: [""],
      address: ["", Validators.required],
      kitchen_rate: [""],
      season_rate: [""],
      off_season_rate: [""],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getCity();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("hotelmanagement/edit/" + this.id).then(
          (result: any) => {
            this.editHotelForm.patchValue(result);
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
                this.router.navigateByUrl("/hotel/list");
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
                this.router.navigateByUrl("/hotel/list");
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
                this.router.navigateByUrl("/hotel/list");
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
    return this.editHotelForm.controls;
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
            this.router.navigateByUrl("/hotel/list");
            break;
          case 401:
            this.router.navigateByUrl("/hotel/list");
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
            this.router.navigateByUrl("/hotel/list");
            break;
        }
      }
    );
  }

  updateHotel() {
    this.submitted = true;
    if (this.editHotelForm.invalid) {
      return;
    }

    this.rest
      .update("hotelmanagement/update/" + this.id, this.editHotelForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/hotel/list");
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
              this.router.navigateByUrl("/hotel/list");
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
              this.router.navigateByUrl("/hotel/list");
              break;
          }
        }
      );
  }
}
