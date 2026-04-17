import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-tour-type-edit",
  templateUrl: "./tour-type-edit.component.html",
  styleUrls: ["./tour-type-edit.component.scss"],
})
export class TourTypeEditComponent implements OnInit {
  rolesData: any;
  editTourTypeForm: FormGroup;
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
    this.editTourTypeForm = this.formBuilder.group({
      id: [""],
      name: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
          this.rest.get("tourtypes/edit/" + this.id).then((result) => {
            this.editTourTypeForm.patchValue(result);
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
    return this.editTourTypeForm.controls;
  }

  updateTourType() {
    this.submitted = true;
    if (this.editTourTypeForm.invalid) {
      return;
    }

    this.rest
      .update("tourtypes/update/" + this.id, this.editTourTypeForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/tourtype/list");
          this.editTourTypeForm.get("name").setValue(result["name"]);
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
              this.router.navigateByUrl("/tourtype/list");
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
              this.router.navigateByUrl("/tourtype/list");
              break;
          }
        }
      );
  }
}
