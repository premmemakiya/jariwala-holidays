import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { QuillEditorComponent } from "ngx-quill";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-create-terms",
  templateUrl: "./create-terms.component.html",
  styleUrls: ["./create-terms.component.scss"],
})
export class CreateTermsComponent implements OnInit {
  @ViewChild("editor", { static: false }) editor:
    | QuillEditorComponent
    | undefined;
  submitted = false;
  loggedUser: any;
  addTermsForm: FormGroup;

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

    this.addTermsForm = this.formBuilder.group({
      term_name: ["", Validators.required],
      terms_details: ["", Validators.required],
    });
  }

  ngAfterViewInit(): void {}

  get f() {
    return this.addTermsForm.controls;
  }

  addTerms() {
    this.submitted = true;

    const plainText = this.editor
      ? this.editor.quillEditor.getText().trim()
      : "";

    // this.addTermsForm.patchValue({
    //   terms_details: plainText,
    // });
    // const frmData = new FormData();
    // frmData.append("term_name", this.f.term_name.value);
    // frmData.append("terms_details", this.f.terms_details.value);
    // if (this.addTermsForm.invalid) {
    //   return;
    // }

    this.rest.create("terms/create", this.addTermsForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/terms-conditions/list");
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
            this.router.navigateByUrl("/terms-conditions/list");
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
            this.router.navigateByUrl("/terms-conditions/list");
            break;
        }
      }
    );
  }
}
