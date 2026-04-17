import { Component, OnInit } from "@angular/core";
import { RestService } from "app/services/rest.service";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

@Component({
  selector: "app-tour-type-create",
  templateUrl: "./tour-type-create.component.html",
  styleUrls: ["./tour-type-create.component.scss"],
})
export class TourTypeCreateComponent implements OnInit {
  rolesData: any;
  addTourTypeForm: FormGroup;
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

    this.addTourTypeForm = this.formBuilder.group({
      name: [null, Validators.required],
    });
  }

  // getRoles() {
  // 		this.rest.get('role/list').then((result) => {
  // 			this.rolesData = result;
  // 		}, (err) => {
  // 			switch (err['status']) {
  // 				case 300 :
  // 					this.router.navigateByUrl('/tourtype/list');
  // 					break;
  // 				case 401 :
  // 					this.router.navigateByUrl('/tourtype/list');
  // 					break;
  // 				case 422:
  // 					if (err.error) {
  //                       for (var row in err.error) {
  //                           this.alertService.error(err.error[row].message, '', { "progressBar": true, positionClass: 'toast-top-center' });
  //                       }
  //                   }
  // 		            this.router.navigateByUrl('/login');
  // 		            break;
  // 				default :
  // 					this.router.navigateByUrl('/tourtype/list');
  // 					break;
  // 			}
  // 		});
  // 	}
  get f() {
    return this.addTourTypeForm.controls;
  }

  addTourType() {
    this.submitted = true;
    if (this.addTourTypeForm.invalid) {
      return;
    }

    this.rest.create("tourtypes/create", this.addTourTypeForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/tourtype/list");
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
