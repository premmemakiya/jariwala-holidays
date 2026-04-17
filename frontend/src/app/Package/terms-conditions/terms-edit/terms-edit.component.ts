import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { QuillEditorComponent } from "ngx-quill";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-terms-edit",
  templateUrl: "./terms-edit.component.html",
  styleUrls: ["./terms-edit.component.scss"],
})
export class TermsEditComponent implements OnInit {
  @ViewChild("editor", { static: true }) editor: QuillEditorComponent;
  editTermsForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editTermsForm = this.formBuilder.group({
      id: [""],
      term_name: ["", Validators.required],
      terms_details: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("terms/edit/" + this.id).then(
          (result: any) => {
            if (this.isFormattedText(result.instruction_detail)) {
              result.terms_details = this.convertToPlainText(
                result.terms_details
              );
            }
            this.editTermsForm.patchValue(result);
          },
          (err) => {
            this.handleError(err);
          }
        );
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  get f() {
    return this.editTermsForm.controls;
  }

  updateTerms() {
    this.submitted = true;

    let termName = this.editTermsForm.get("term_name")?.value;
    let termsDetail = this.editTermsForm.get("terms_details")?.value;
    if (this.isFormattedText(termsDetail)) {
      termsDetail = this.convertToPlainText(termsDetail);
    }

    // this.editTermsForm.patchValue({
    //   term_name : termName,
    //   terms_details: termsDetail,
    // });

    if (this.editTermsForm.invalid) {
      return;
    }

    this.rest.update("terms/update/" + this.id, this.editTermsForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/terms-conditions/list");
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  isFormattedText(text: string): boolean {
    const htmlRegex = /<\/?[a-z][\s\S]*>/i;
    return htmlRegex.test(text);
  }

  convertToPlainText(text: string): string {
    const div = document.createElement("div");
    div.innerHTML = text;
    return div.textContent || div.innerText || "";
  }

  handleError(err: any) {
    switch (err["status"]) {
      case 300:
      case 401:
      case 422:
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
}
