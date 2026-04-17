import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-transaction-type-create",
  templateUrl: "./transaction-type-create.component.html",
  styleUrls: ["./transaction-type-create.component.scss"],
})
export class TransactionTypeCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  cr_drData = [
    {
      name: "Cr",
    },
    {
      name: "Dr",
    },
  ];
  addTransactionForm: FormGroup;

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

    this.addTransactionForm = this.formBuilder.group({
      transaction_name: ["", Validators.required],
      cr_dr: [, Validators.required],
      is_active: [],
    });
  }

  get f() {
    return this.addTransactionForm.controls;
  }

  addTransaction() {
    this.submitted = true;
    if (this.addTransactionForm.invalid) {
      return;
    }

    const is_active = this.addTransactionForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.addTransactionForm.patchValue({ is_active });

    this.rest
      .create("transactiontype/create", this.addTransactionForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/transaction-type/list");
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
              this.router.navigateByUrl("/transaction-type/list");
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
              this.router.navigateByUrl("/transaction-type/list");
              break;
          }
        }
      );
  }
}
