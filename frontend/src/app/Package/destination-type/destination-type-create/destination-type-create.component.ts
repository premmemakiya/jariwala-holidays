import { Component, OnInit } from "@angular/core";
import { RestService } from "app/services/rest.service";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
@Component({
  selector: "app-destination-type-create",
  templateUrl: "./destination-type-create.component.html",
  styleUrls: ["./destination-type-create.component.scss"],
})
export class DestinationTypeCreateComponent implements OnInit {
  addDestinationTypeForm: FormGroup;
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

    this.addDestinationTypeForm = this.formBuilder.group({
      name: ["", Validators.required],
    });
  }

  get f() {
    return this.addDestinationTypeForm.controls;
  }

  addDestinationType() {
    this.submitted = true;
    if (this.addDestinationTypeForm.invalid) {
      return;
    }

    this.rest
      .create("destination-type/create", this.addDestinationTypeForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/destination-type/list");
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
              this.router.navigateByUrl("/destination-type/list");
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
              this.router.navigateByUrl("/destination-type/list");
              break;
          }
        }
      );
  }
}
