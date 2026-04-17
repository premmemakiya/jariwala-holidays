import { Component, OnInit, ViewChild } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { QuillEditorComponent } from "ngx-quill";

@Component({
  selector: "app-package-edit",
  templateUrl: "./package-edit.component.html",
  styleUrls: ["./package-edit.component.scss"],
})
export class PackageEditComponent implements OnInit {
  @ViewChild("editor", { static: true }) editor: QuillEditorComponent;
  submitted = false;
  loggedUser: any;
  editPackageForm: FormGroup;
  id: any;
  packageTypeData = [
    {
      name: "Domestic",
    },
    {
      name: "International",
    },
  ];
  DestinationTypeData: any;
  uploadedFilesGujrati: string[] = [];
  uploadedFilesEnglish: string[] = [];
  is_active: any;
  terms_details: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editPackageForm = this.formBuilder.group({
      package_type: [, Validators.required],
      destination_type: [, Validators.required],
      package_code: ["", Validators.required],
      package_name: [, Validators.required],
      package_detail: [],
      image_gujrati: [],
      image_english: [],
      package_terms: [],
      page_title: [],
      meta_keyword: [],
      meta_description: [],
      included: [],
      not_included: [],
      is_active: [],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTerms();
        this.getDestinationTypes();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("package/edit/" + this.id).then(
          (result: any) => {
            this.editPackageForm.patchValue(result);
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
                this.router.navigateByUrl("/package/list");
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
    return this.editPackageForm.controls;
  }

  fileChangeGujrati(e) {
    for (var i = 0; i < e.target.files.length; i++) {
      this.uploadedFilesGujrati.push(e.target.files[i]);
    }
  }

  fileChangeEnglish(e) {
    for (var i = 0; i < e.target.files.length; i++) {
      this.uploadedFilesEnglish.push(e.target.files[i]);
    }
  }

  getTerms() {
    this.rest.getDatatable("terms", this.terms_details).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.terms_details = result;
        } else if (result && Array.isArray(result.data)) {
          this.terms_details = result.data;
        } else {
          this.terms_details = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/package/list");
            break;
          case 401:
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }

  getDestinationTypes() {
    this.rest.getDatatable("destination-type", this.DestinationTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.DestinationTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.DestinationTypeData = result.data;
        } else {
          this.DestinationTypeData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/package/list");
            break;
          case 401:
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }

  updatePackage() {
    this.submitted = true;
    if (this.editPackageForm.invalid) {
      return;
    }

    this.is_active = this.editPackageForm.get("is_active").value ? 1 : 0;

    const frmData = new FormData();
    frmData.append("package_type", this.f.package_type.value);
    frmData.append("destination_type", this.f.destination_type.value);
    frmData.append("package_code", this.f.package_code.value);
    frmData.append("package_name", this.f.package_name.value);
    frmData.append("package_detail", this.f.package_detail.value);
    frmData.append("page_title", this.f.page_title.value);
    frmData.append("meta_keyword", this.f.meta_keyword.value);
    frmData.append("meta_description", this.f.meta_description.value);
    frmData.append("included", this.f.included.value);
    frmData.append("not_included", this.f.not_included.value);
    frmData.append("package_terms", this.f.package_terms.value);
    frmData.append("is_active", this.is_active);
    for (var i = 0; i < this.uploadedFilesGujrati.length; i++) {
      frmData.append("image_gujrati", this.uploadedFilesGujrati[i]);
    }
    for (var i = 0; i < this.uploadedFilesEnglish.length; i++) {
      frmData.append("image_english", this.uploadedFilesEnglish[i]);
    }

    this.rest.dataWithFile("package/update/" + this.id, frmData).then(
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
