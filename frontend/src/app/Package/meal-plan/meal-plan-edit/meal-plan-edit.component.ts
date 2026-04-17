import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-meal-plan-edit",
  templateUrl: "./meal-plan-edit.component.html",
  styleUrls: ["./meal-plan-edit.component.scss"],
})
export class MealPlanEditComponent implements OnInit {
  editMealPlanForm: FormGroup;
  submitted = false;
  loggedUser: any;
  meal_plan_id: any;
  result: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editMealPlanForm = this.formBuilder.group({
      meal_plan_id: [""],
      meal_plan: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.meal_plan_id = +params["id"];
          this.rest
            .get("meal_plan/edit/" + this.meal_plan_id)
            .then((result) => {
              this.editMealPlanForm.patchValue(result);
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
    return this.editMealPlanForm.controls;
  }

  updateMealPlan() {
    this.submitted = true;
    if (this.editMealPlanForm.invalid) {
      return;
    }

    this.rest
      .update(
        "meal_plan/update/" + this.meal_plan_id,
        this.editMealPlanForm.value
      )
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/meal-plan/list");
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
              this.router.navigateByUrl("/meal-plan/list");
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
              this.router.navigateByUrl("/meal-plan/list");
              break;
          }
        }
      );
  }
}
