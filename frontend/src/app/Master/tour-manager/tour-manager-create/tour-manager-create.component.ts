import { Component, OnInit } from "@angular/core";
import { RestService } from "app/services/rest.service";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

@Component({
  selector: "app-tour-manager-create",
  templateUrl: "./tour-manager-create.component.html",
  styleUrls: ["./tour-manager-create.component.scss"],
})
export class TourManagerCreateComponent implements OnInit {
  addTourmanagerForm: FormGroup;
  submitted = false;
  loggedUser: any;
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

    this.addTourmanagerForm = this.formBuilder.group({
      name: ["", Validators.required],
      contact_number: ["", Validators.required],
      is_active: [],
    });
  }

  get f() {
    return this.addTourmanagerForm.controls;
  }

  addTourmanager() {
    this.submitted = true;
    if (this.addTourmanagerForm.invalid) {
      return;
    }

    const is_active = this.addTourmanagerForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.addTourmanagerForm.patchValue({ is_active });

    this.rest.create("tourmanager/create", this.addTourmanagerForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/tour-manager/list");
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
            this.router.navigateByUrl("/tourmanager/list");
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
            this.router.navigateByUrl("/tourmanager/list");
            break;
        }
      }
    );
  }
}
