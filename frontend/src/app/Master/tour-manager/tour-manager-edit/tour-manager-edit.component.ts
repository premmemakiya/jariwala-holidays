import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-tour-manager-edit",
  templateUrl: "./tour-manager-edit.component.html",
  styleUrls: ["./tour-manager-edit.component.scss"],
})
export class TourManagerEditComponent implements OnInit {
  editTourmanagerForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  result: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editTourmanagerForm = this.formBuilder.group({
      id: [""],
      name: ["", Validators.required],
      contact_number: ["", Validators.required],
      is_active: [],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
          this.rest.get("tourmanager/edit/" + this.id).then((result) => {
            this.editTourmanagerForm.patchValue(result);
          });
        });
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
    return this.editTourmanagerForm.controls;
  }

  updateTourmanager() {
    this.submitted = true;
    if (this.editTourmanagerForm.invalid) {
      return;
    }

    const is_active = this.editTourmanagerForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.editTourmanagerForm.patchValue({ is_active });

    this.rest
      .update("tourmanager/update/" + this.id, this.editTourmanagerForm.value)
      .then(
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
              this.router.navigateByUrl("/tour-manager/list");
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
              this.router.navigateByUrl("/tour-manager/list");
              break;
          }
        }
      );
  }
}
