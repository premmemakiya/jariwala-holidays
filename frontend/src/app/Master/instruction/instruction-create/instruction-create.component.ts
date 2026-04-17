import { Component, OnInit, ViewChild, AfterViewInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";
import { QuillEditorComponent } from "ngx-quill";

@Component({
  selector: "app-instruction-create",
  templateUrl: "./instruction-create.component.html",
  styleUrls: ["./instruction-create.component.scss"],
})
export class InstructionCreateComponent implements OnInit, AfterViewInit {
  @ViewChild("editor", { static: false }) editor:
    | QuillEditorComponent
    | undefined;
  submitted = false;
  loggedUser: any;
  addInstructionForm: FormGroup;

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

    this.addInstructionForm = this.formBuilder.group({
      instruction_name: ["", Validators.required],
      instruction_detail: ["", Validators.required],
    });
  }

  ngAfterViewInit(): void {}

  get f() {
    return this.addInstructionForm.controls;
  }

  addInstruction() {
    this.submitted = true;

    if (this.addInstructionForm.invalid) {
      return;
    }

    this.rest.create("instruction/create", this.addInstructionForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/instruction/list");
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
            this.router.navigateByUrl("/instruction/list");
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
            this.router.navigateByUrl("/instruction/list");
            break;
        }
      }
    );
  }
}
