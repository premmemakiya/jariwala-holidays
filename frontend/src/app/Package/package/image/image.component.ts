import { Component, OnInit } from "@angular/core";
import { RestService } from "app/services/rest.service";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

@Component({
  selector: "app-image",
  templateUrl: "./image.component.html",
  styleUrls: ["./image.component.scss"],
})
export class ImageComponent implements OnInit {
  addPackageimageForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  myFiles: string[] = [];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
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

    this.addPackageimageForm = this.formBuilder.group({
      package_id: [],
      image: [null, Validators.required],
    });
  }
  get f() {
    return this.addPackageimageForm.controls;
  }

  filechange(e) {
    //this.imagefile = event.target.files[0];
    for (var i = 0; i < e.target.files.length; i++) {
      this.myFiles.push(e.target.files[i]);
    }
  }

  addPackageimage() {
    this.submitted = true;
    if (this.addPackageimageForm.invalid) {
      return;
    }

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    const frmData = new FormData();
    frmData.append("package_id", this.id);
    for (var i = 0; i < this.myFiles.length; i++) {
      frmData.append("image", this.myFiles[i]);
    }

    this.rest.dataWithFile("package_image/create", frmData).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }
}
