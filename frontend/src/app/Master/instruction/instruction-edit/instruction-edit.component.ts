import { Component, OnInit, ViewChild } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { QuillEditorComponent } from "ngx-quill";

@Component({
  selector: "app-instruction-edit",
  templateUrl: "./instruction-edit.component.html",
  styleUrls: ["./instruction-edit.component.scss"],
})
export class InstructionEditComponent implements OnInit {
  @ViewChild("editor", { static: true }) editor: QuillEditorComponent;
  editInstructionForm: FormGroup;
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
    this.editInstructionForm = this.formBuilder.group({
      id: [""],
      instruction_name: ["", Validators.required],
      instruction_detail: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("instruction/edit/" + this.id).then(
          (result: any) => {
            this.editInstructionForm.patchValue(result);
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
    return this.editInstructionForm.controls;
  }

  updateInstruction() {
    this.submitted = true;

    if (this.editInstructionForm.invalid) {
      return;
    }

    this.rest
      .update("instruction/update/" + this.id, this.editInstructionForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/instruction/list");
        },
        (err) => {
          this.handleError(err);
        }
      );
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
        this.router.navigateByUrl("/instruction/list");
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
        this.router.navigateByUrl("/instruction/list");
        break;
    }
  }
}
